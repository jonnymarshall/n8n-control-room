# Pod21: Stranded Lock Watch

**ID:** `j5UsLEpbY2xYLLK5` (the name is the stable identifier).
**Purpose:** report any Airtable row left with a non-empty `Workflow Lock`, so a stage that failed after claiming its row cannot sit silent forever.
**SDK source:** `scripts/deploy/workflows/stranded-lock-watch.sdk.js`.

---

## TL;DR

Every 30 minutes this workflow reads every row in **Episodes**, **Thumbnails** and **Publications** whose `Workflow Lock` is not empty. For any lock older than its stage threshold it posts **one** Telegram message to the team group naming the episode code, the current status, the exact lock value, how long it has been held, and the recovery for that stage. A lock is reported once and remembered; clearing it or a new lock value starts fresh. **It never clears a lock.**

## Quick facts

| Item | Value |
|---|---|
| **Trigger** | Schedule every 30 minutes (`Every 30 Minutes`) |
| **Reads** | `Episodes` (`tbl3uYLIvtB9APZp6`), `Thumbnails` (`tblkcASzE4DXlxokO`), `Publications` (`tbllWUvhNolvdk3uw`), base `app8Xw9Tq0XLjhmp9`, `filterByFormula: {Workflow Lock}!=''` |
| **Writes** | Nothing in Airtable. Telegram only |
| **Telegram destination** | Team group `-5254203539`, `parse_mode: HTML`, attribution off |
| **Active?** | Yes |

## Required credentials

| n8n credential name | Type | Used by |
|---|---|---|
| `Airtable [n8n] (PAT)` | `airtableTokenApi` | `Locked Episodes`, `Locked Thumbnails`, `Locked Publications` |
| `Telegram [pod21_n8n_agent_bot]` | `telegramApi` | `Send Lock Alert` |

---

## Flow

```
Every 30 Minutes -> Locked Episodes -> Locked Thumbnails -> Locked Publications
  -> Find Stale Locks (Code) -> Send Lock Alert (Telegram)
```

- `Locked Thumbnails` and `Locked Publications` have `executeOnce: true`; without it each would run once per incoming item. All three Airtable searches have `alwaysOutputData: true` so an empty table still reaches the Code node.
- `Find Stale Locks` (Code, run once for all items):
  - parses the timestamp out of the lock value (ISO timestamp, or 13-digit milliseconds for `artwork-retry N <ms>`);
  - ignores rows with no lock or an unparseable lock;
  - ignores locks younger than the stage threshold;
  - keeps a `reportedLocks` map in workflow static data keyed on `tableId:recordId:lockValue`, forgetting entries after 7 days, so the same lock is reported once. Removing the lock or writing a new one produces a new key, so a retry that fails again is reported again;
  - emits one item per new stale lock: `message`, `table`, `recordId`, `code`, `stage`, `ageMinutes`, `lock`.
- `Send Lock Alert` posts one Telegram message per item.

### Thresholds

| Stage prefix | Threshold | Why |
|---|---|---|
| `metadata`, `artwork`, `artwork-resuming`, `artwork-retry`, `thumbnail-pick`, `thumbnail-revision`, `captions`, `x-social`, `audionauts-post` | 30 minutes | normal runs finish in seconds to a few minutes |
| `publishing`, `content-sync` | 150 minutes | a Fountain upload can run for about 80 minutes, and sync can run long; a false alarm there is worse than a late one |
| anything else | 30 minutes | unknown stage prefixes are still reported with a generic recovery line |

### Recovery lines

The message names the stage's recovery. Exactly what to clear/put back:

- `metadata` -> clear `Workflow Lock`, set Status back to `Ready for Metadata`.
- `artwork` / `artwork-resuming` / `artwork-retry` -> clear the lock, check `Thumbnails` and Status; if the four options were not created, set Status back to `Approved` to regenerate.
- `thumbnail-pick` -> clear the lock on the Thumbnails row; Status is still `Selected`, so the pick queue runs again.
- `thumbnail-revision` -> clear the lock on the Thumbnails row; Status is still `Revising`, so the revision queue runs again.
- `captions` -> clear the lock on the Thumbnails row; Status is still `Captions Done`, so the finalise step runs again.
- `publishing` -> clear the lock on the episode, set Status back to `Ready to Publish`.
- `content-sync` -> clear the lock on the Publications row; with `Sync Approved` still ticked the next run retries the apply.
- `x-social` -> clear the lock on the episode; if Status is still `Approved` the draft runs again.
- `audionauts-post` -> clear the lock on the episode; if Status is still `Audionauts Post Ready` the draft runs again.

## Message shape

```
⚠️ Row still locked
──────────────
BA-8fz61W · Read_952 - NSA Urging Rapid Transition to Post-Quantum Cryptography

Status: Ready for Metadata · Lock: metadata 2026-12-12T23:42:19.620-05:00 (held 2h 10m)
🟡 Clear Workflow Lock on the episode, then set Status back to Ready for Metadata.
```

For a Thumbnails row the code is the BA code taken from `Name` and the title has the leading `BA-xxxx ·` removed. For a Publications row the code comes from `Publication` (`BA-xxxx - X`).

## Gotchas

- **It never clears a lock.** `CONVENTIONS.md`: a non-empty lock always means a run owns the row or died. A long-running publishing job can legitimately hold one for over an hour; that is why its threshold is 150 minutes. The human decides.
- **Reported once per lock value**, kept in workflow static data for 7 days. If a row is cleared and re-locked with the same timestamp string (won't happen; timestamps are new) it would be remembered. A cleared lock is simply not returned by the query.
- **Rows on all three tables count.** A Thumbnails lock from a failed pick or captioning step, or a Publications lock from content sync, is reported with the same message shape.
- **Unparseable lock values are skipped**, not guessed. The raw value is visible in Airtable and via `scripts/query/workflow-locks.sh`.
- **No Ops Log row.** The watchdog only talks to Telegram; it does not write to Airtable.

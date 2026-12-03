# BA - Schedule Every 15m > Publication Content Synced

> **2026-12-03 - a pending proposal now records what it contains, and a superseded one clears its approval (LIVE).** Jonny swapped the `1x1` artwork of a published Read (`BA-pcwkwD`) at 09:46:35 ET and asked two minutes later whether it would re-sync. The 09:45:47 tick had run 48 seconds before the upload, so nothing had looked at the row yet; the 10:00:56 tick proposed `title and description · 1x1 artwork` (execution `152142`, group message 4663), exactly as designed. The bot could not say any of that: a proposal stored only `Approved Fingerprint`, a hash, so it could not name the pending items, and it had no rule for "is this change newer than the last proposal". **Two changes.** (1) `Mark Awaiting Approval` now also writes the changed items to a new `Publications.Sync Changes` field (`fldfsJSl5aoUuu39G`); `Finish Sync` and `Adopt Baselines` clear it. (2) `Mark Awaiting Approval` now clears `Sync Approved`, so a proposal superseded by a newer change can no longer be applied by an approval given for the old one. The System Map had promised that since 2026-10-30, but the code did not enforce it: an approval left ticked would have applied the newer change on the following tick. Both workflows `versionId == activeVersionId`, active, `availableInMCP: true`, validation clean, snapshots refreshed, `sdk-drift.sh` clean. The flow diagram below, which still showed text and artwork pushed automatically, is corrected. **Not yet exercised by a real proposal** - the next change to a live item fills `Sync Changes` and clears `Sync Approved`.

> **2026-11-24 - the apply path claims with `Publications.Workflow Lock` (LIVE, published, Stage 6 of the migration).** When an approved change is applied, `Approved?` -> `Claim Sync` writes `content-sync <timestamp>` on the Publication row and leaves `Sync Status` alone. `Expand Live Publications` carries the lock, and `Compute Changes` skips a row whose lock is set (`runningFresh`), so the 15-minute tick cannot start a second apply during an 80-minute upload. The shared `Apply Fountain Sync` clears the lock in `Finish Sync` when it writes `Sync Status = Synced`. A failure leaves the lock, sets `Sync Status = Failed` and tells you to clear it. `Syncing` is no longer written and can be deleted after one clean sync. `versionId == activeVersionId` on both workflows, active, validation clean.

> **2026-11-12 - Telegram messages restyled to `TELEGRAM-STYLE.md` (LIVE, published).** Status emoji first, blank-line blocks, BA- codes only, no `rec...` ids, machine payloads behind a spoiler. Wording and structure only: no trigger, logic, credential or output change. Audit with `scripts/query/telegram-style-audit.sh`.

> **Find this workflow in n8n by name.** Workflow IDs can change when a workflow is rebuilt. ID at time of writing: `WMZ0Zpin1Stn9uF1`.

Local SDK source: `scripts/deploy/workflows/guys-take-fountain-content-sync.sdk.js` (generated from the live workflow 2026-09-30).

---

## Purpose

Keeps already-live platform items in sync with **Airtable, which is the source of truth**. When an episode's `Title`, `Summary`/`Chapters` (the description) or its `1x1` thumbnail change **after** the item has been scheduled or published, this workflow pushes just that content onto the platform's existing item and leaves the item's state alone: a draft stays a draft, a scheduled item stays scheduled, a published item stays published.

It exists because the publisher (`BA - Ready for Publishing View Entered > Fountain Scheduled`) is a one-shot create-and-schedule machine: it only runs while an episode is in the `Ready for Publishing` view, and its guard blocks `Scheduled`/`Published`. So without this workflow, edits made after publishing never reach the platform.

It is deliberately **platform-neutral**: the core finds stale Publications and routes each to a per-platform adapter. Fountain is the first adapter; YouTube (and others) plug in as additional Switch outputs plus an adapter, without rewriting the core.

---

## Quick facts

| Item | Value |
|---|---|
| Workflow ID | `WMZ0Zpin1Stn9uF1` |
| Trigger | Schedule Trigger, every 15 minutes; `misfirePolicy: skip` |
| Airtable base | Guy's Take, `app8Xw9Tq0XLjhmp9` |
| Publications table | `tbllWUvhNolvdk3uw` |
| Episodes table | `tbl3uYLIvtB9APZp6` |
| Thumbnails table | `tblkcASzE4DXlxokO` |
| Publishing Links table | `tbl1xX0XpGeTfHMYc` |
| Publishing Settings table | `tblHj2gQ9qYhoQVuX` |
| Publication query | `Platform Item ID != ""` AND `Status` in `Draft`/`Scheduled`/`Published` |
| Drift signal | `Publications.Content Fingerprint` (`textHash.artHash`) |
| Pending proposal | `Sync Status = Awaiting Approval`, `Sync Changes` (`fldfsJSl5aoUuu39G`), `Approved Fingerprint` |
| Notification | Telegram team group `-5254203539` |
| Workflow timezone | `America/New_York` |
| Execution timeout | 900 seconds |
| Error workflow | `Pod21: Workflow Failed > Telegram Alert`, `9PMI1kuBjLW2YHwb` |
| Active? | **Yes** — activated 2026-09-30. First real sync verified: a title change pushed onto the scheduled Fountain item; the artwork also re-uploaded once as a catch-up (that Publication had no stored fingerprint yet), after which runs are no-ops. |

---

## How it works

```text
Every 15 Minutes
  -> Fetch Publishing Links
  -> Fetch Fountain Settings
  -> Fetch Live Publications
  -> Expand Live Publications          (one item per live Publication)
  -> Load Episode
  -> Load Thumbnail Row
  -> Prepare Update Job                (episode + 1x1 artwork joined per publication)
  -> Route by Platform (Switch)
       Fountain -> Build Fountain Content
                 -> Compute Changes          (text / 1x1 artwork / video / release date)
                 -> Adopt Requested?
                      yes -> Adopt Baselines -> Notify Adopted      (Fountain is accepted as correct)
                      no  -> Content Changed?
                               false -> stop (no-op)
                               true  -> Approved?   (Sync Approved AND the hash still matches)
                                          no  -> Already Proposed?
                                                   true  -> stop (one message per proposal)
                                                   false -> Mark Awaiting Approval
                                                              (Sync Status, Approved Fingerprint,
                                                               Sync Changes, Sync Approved = false)
                                                         -> Notify Proposal
                                          yes -> Claim Sync                     (Workflow Lock)
                                              -> Read Fountain Item
                                              -> Text Edited By Hand?
                                                   yes -> Artwork Changed?      (text left alone)
                                                   no  -> Update Fountain Item  (PATCH title + description)
                                                        -> Artwork Changed?
                                              -> Artwork Changed?
                                                   false -> Build Apply Request
                                                   true  -> Start Fountain Artwork Upload
                                                         -> Download Artwork
                                                         -> Upload Artwork Part
                                                         -> Finalize Fountain Artwork
                                                         -> Wait for Fountain Artwork (loop until READY/ERROR)
                                                         -> Update Fountain Item Image  (PATCH image_id)
                                                         -> Build Apply Request
                                              -> Apply Fountain Sync   (video swap / re-schedule)
                                              -> Finish Sync          (baselines, Sync Approved false,
                                                                       Sync Changes blank, Synced)
                                              -> Notify Synced
       Every failure output -> Build Failure -> Mark Sync Failed -> Notify Failure
```

1. **Fetch** the publishing links (used by the description), the Fountain settings row (feed id + upload poll seconds), and every live Publication (has a `Platform Item ID` and is `Draft`/`Scheduled`/`Published`).
2. **Expand** each Publication into a job, then **Load Episode** and **Load Thumbnail Row** per job.
3. **Prepare Update Job** joins them and lifts the `1x1` artwork `{ url, type, size, filename }`.
4. **Route by Platform** sends each job to its adapter (Switch; a non-matching platform is dropped).
5. **Fountain adapter:** calls the shared `Build Fountain Content` sub-workflow (`BA - Subworkflow - Build Fountain Content`) to build the Markdown description, then `Compute Changes` works out which of the four things differ and what applying them would produce. **It writes nothing to Fountain at this point.**
6. **Proposal:** if something differs, `Mark Awaiting Approval` writes `Sync Status = Awaiting Approval`, the list of changed items to `Sync Changes`, a hash of that exact proposal to `Approved Fingerprint`, and clears `Sync Approved`; `Notify Proposal` posts the "Fountain needs updating" message. `Already Proposed?` stops a repeat message when the same proposal is still waiting.
6a. **Approved apply:** when `Sync Approved` is ticked and `Approved Fingerprint` still matches, `Claim Sync` writes `Workflow Lock = "content-sync <now>"` on the Publication, then the text PATCH, artwork upload and `Apply Fountain Sync` (video swap and/or re-schedule) run. `Finish Sync` writes the new baselines, clears `Sync Approved` and `Sync Changes`, clears the lock and sets `Synced`; a failure leaves the lock and sets `Failed`. The lock is the guard that stops the next 15-minute tick starting a second apply during a long upload.
7. **Telegram** on a proposal, a success or a failure. A no-op run sends nothing.

---

## The content fingerprint

`Content Fingerprint` on the Publication is `textHash.artHash`:

- `textHash` = FNV-1a of `title + "\u0000" + description`
- `artHash` = FNV-1a of the platform's artwork **attachment id** (stable). Do **not** hash the artwork URL: Airtable serves a signed URL that it rotates every couple of hours, so a URL hash would look "changed" on every rotation and re-upload the image for nothing.

The publisher writes it when it first schedules an item, and this workflow rewrites it after each sync. Comparing the two is how the workflow knows whether anything actually changed. A run where nothing changed is a no-op (no API writes, no Telegram).

`Sync Changes` is the readable list of what the waiting proposal contains (`title and description · 1x1 artwork`), written by `Mark Awaiting Approval` alongside `Approved Fingerprint` and cleared by `Finish Sync` or `Adopt Baselines`. It exists because the fingerprint is a hash: without it neither a person nor the assistant can say what a waiting proposal is for. Rows proposed before 2026-12-03 have it blank.

The approval is tied to the hash, not to the checkbox: `Approved?` only proceeds when `Sync Approved` is ticked **and** `Approved Fingerprint` equals the hash of what is currently different. A change that arrives after a proposal replaces it, clears `Sync Approved` and posts a new message, so an approval can never be applied to something that changed after it was given.

---

## State preservation

The adapter only ever PATCHes `title`, `description` (and `image_id` when artwork changed). It never touches `status`, the schedule time, or the video. That is what lets a published item stay published and a scheduled item stay scheduled. Per the Fountain API, editing `title`/`description` on a published item is allowed; only the monetization variant and required media are locked once published.

---

## Multi-platform

The core (`Fetch Live Publications` → `Expand` → `Load Episode` → `Route by Platform`) is platform-neutral. Airtable's Publications table already models **one row per platform** (`Publication` = `<BA-…> - <Platform>`), so each platform's item carries its own status, ids, schedule and fingerprint.

To add YouTube later: add a Switch output (`Platform = "YouTube"`) plus a YouTube adapter that maps the episode's fields onto the YouTube Data API (title, description, thumbnail), reusing the same fingerprint + `Content Changed?` gate and the same state-preservation rule. No core changes needed.

---

## Credentials

| Credential | Type | Used by |
|---|---|---|
| `Airtable [n8n] (PAT)` | `airtableTokenApi` | every Airtable HTTP node |
| `FOUNTAIN_API_KEY` | `httpBearerAuth` | `Update Fountain Item`, `Start Fountain Artwork Upload`, `Finalize Fountain Artwork`, `Get Fountain Artwork Status`, `Update Fountain Item Image` |
| `Telegram [pod21_n8n_agent_bot]` | `telegramApi` | both Telegram nodes |

HTTP Request nodes are skipped by credential auto-assignment on every push, so **rebind all of them by hand after any push**. `Download Artwork` and `Upload Artwork Part` take no credential (the attachment URL is already signed and the upload URL is presigned).

---

## Limitations / known concerns

- **Video changes are out of scope.** A new `Frame.io URL` (a re-cut) is not swapped; that needs a re-publish. Only title/description/artwork sync.
- The description is built by the shared sub-workflow `BA - Subworkflow - Build Fountain Content` (`scripts/deploy/workflows/guys-take-fountain-build-content.sdk.js`), which the publisher also calls, so the two can't drift.
- **Every live Publication is checked each run** (up to 100). Unchanged ones are no-ops, but it is a full read each time.
- **Artwork is re-uploaded only when the `1x1` attachment changes** (its stable attachment id changes). A text-only change reuses the existing `image_id`. A Publication with no stored fingerprint (e.g. scheduled before the field existed) does a one-time catch-up PATCH + artwork upload.
- **Assumes the Fountain settings row exists** (`Platform = Fountain`, `Enabled`, `Feed ID`). The sync does not run its own preflight.
- The `1x1` attachment `type` and `size` are taken from the Airtable attachment metadata, so no HEAD probe is needed for artwork.

---

## Setup checklist

1. Confirm the `Content Fingerprint` field exists on Publications (`flduU7XOPRsXVMi6d`).
2. Confirm Airtable, `FOUNTAIN_API_KEY` and Telegram credentials are bound to every node above.
3. Confirm the two binary HTTP nodes: `Download Artwork` (Response Format = File, output field `data`) and `Upload Artwork Part` (binary body, input field `data`).
4. Run the publisher once on a test episode so a `Scheduled` Publication with a `Content Fingerprint` exists.
5. Change the episode's `Title`, run this workflow manually, and confirm: the Fountain item's title updates, the Publication `Content Fingerprint` and `Formatted Description` change, the item stays `Scheduled`, and a Telegram "updated" message arrives.
6. Change the `1x1` thumbnail and repeat; confirm the item's image updates.
7. Only then activate.

---

## Related

- Publisher (creates + schedules the item): `n8n_workflow_readmes/BA - Ready for Publishing View Entered > Fountain Scheduled.md`
- Reconciler (reads Fountain status back): `n8n_workflow_readmes/BA - Schedule Every 15m > Fountain Publication Reconciled.md`
- Shared description builder: `n8n_workflow_readmes/BA - Subworkflow - Build Fountain Content.md`
- Shared rules: `n8n_workflow_readmes/CONVENTIONS.md`
- Canonical pipeline map: `workflow_planning/System Map.md`

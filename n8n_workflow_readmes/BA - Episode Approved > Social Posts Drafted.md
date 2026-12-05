# BA - Episode Approved > Social Posts Drafted

> **2026-12-04 - a banned phrase now costs one option, not the whole run (LIVE, code only).** At 08:13 on 2026-12-04 `Parse Options` threw `Option 1 for BA-QRxB5q uses banned wording: i sit down with` and the episode got nothing: no rows, no message, no partial set. The guard is right to reject the phrasing, but killing four otherwise usable options over one phrase turns a style problem into a dead stage, and the model is not told what it did wrong so a retry would repeat it. `Parse Options` now skips only the offending option, keeps the rest, and throws only if fewer than two survive (with the phrase named in the error). `Build Social Message` adds one line when anything was skipped, quoting which options and offering `revise:` for a fresh four. Two details: the message now takes each option's number from the stored `Option` field rather than its position, so a gap does not renumber the rest, and the `Option` value in Airtable still matches what the reply has to name. Note the guard's word list contains phrases the metadata voice rules prescribe for `Chat` episodes ("I sit down with {GUEST}"), so a Chat post that echoes its own summary can trip this; that contradiction is worth settling separately. 21 nodes, no structural change; `versionId` = `activeVersionId`, active, `availableInMCP: true`, snapshot refreshed. **Not yet exercised by a real style trip.**

> **2026-12-04 - `Generating Artwork` removed from the status allow-list (LIVE, code only).** Airtable deleted that status from `Episodes.Status` on 2026-12-03 (Stage 7 of the Workflow Lock migration), so `Pick Episodes` could never match it again. It is gone from the `ALLOWED` set, leaving `Approved`, `Awaiting Thumbnail Pick`, `Awaiting Manual Artwork` and `Artwork Ready`. The view already stopped listing it when the option was deleted. Behaviour is unchanged: no episode could hold that status. `versionId` = `activeVersionId`, active, `availableInMCP: true`, no credential bindings touched, snapshot refreshed, `sdk-drift.sh` clean.

> **2026-12-01 - every social post is now first person as Guy (LIVE, Airtable prompt change only).** Execution 135799 produced "Julian Figueroa talks with Guy" for `BA-kUPrJz` because `Social Post` told Clip posts to be **third person** and `Social Post Humanizer` said "first person unless the post is about a guest". All four prompt rows now say the speaker is always Guy: "I talk with Julian Figueroa", "Julian and I...", never "X talks with Guy". The editor checks for the third-person forms, and `Audionauts Post` has the same guest rule. No n8n change; prompts are read at runtime. The next draft or revision uses the new wording.

> **2026-11-24 - the draft now claims the episode with `Workflow Lock` (LIVE, published, Stage 1 of the migration).** `Pick Episodes` skips any row whose `Workflow Lock` is not empty. `Claim Post` writes `x-social <timestamp>` before the prompt fetches and the model calls. `Clear Lock` clears it after `Create Social Posts`. Error outputs from the draft, the editor, the X-row create, the post create and the clear route to `Build X Failure` -> `Send X Failure`, which names the episode and tells you to clear the lock. The X group of `Ready for Social Posts` now requires `Workflow Lock is empty` (added 2026-11-24). No status changes. `versionId == activeVersionId`, active, credentials intact.

> **2026-11-23 - the view is shared with the Audionauts draft (LIVE, published).** `Ready for Social Posts` now also carries Audionauts clips at `AI Analysis Complete`, so the search fetches up to 20 rows and `Pick Episodes` keeps the oldest eligible episode, skipping `Type = Audionauts`. That keeps one episode per run and stops an Audionauts row from blocking the X queue. The view is two AND groups joined by OR, so `Summary is not empty` applies only to the X group (group 1). The Audionauts group does not require a summary, because those clips reach `AI Analysis Complete` with only a transcript.

> **2026-11-23 - the shared humanizer is now a separate prompt row (LIVE, published).** The voice, rhythm, accuracy and banned-word rules moved out of `Social Post` and `Social Post Editor` and into `Social Post Humanizer` (`reciUfBMWFqmBMDd6`). A new `Fetch Humanizer Prompt` node runs after `Fetch Social Prompt`, and `Build Social Request` and `Build Edit Request` substitute `{{HUMANIZER}}` before the model call. The same row feeds the Audionauts writer, so one edit changes every social automation. Verified on a scratch copy against a temporary `Approved` episode: the assembled request contained the humanizer, no placeholder survived, and the four options passed `Parse Options`.

Writes four platform-neutral social post options after an episode's AI metadata is signed off, writes them to the `Social Posts` table as `Proposed`, and posts them to the team group. The message also explains how to submit exact custom copy through the Telegram assistant.

- **Workflow ID:** `ntXHSW3AbNntnaj0` (stable identifier: the name)
- **Trigger:** Schedule every minute + Airtable search on the `Episodes` view `Ready for Social Posts` (`viw7OScgqnRQdCLJz`), up to 20 rows sorted by `Last Modified Time` ascending, then `Pick Episodes` keeps the oldest eligible one
- **Status change:** none. This is a side stage; artwork and publishing own the Episode `Status`.
- **Shared feature readme:** `Social Posts.md`

---

## Flow

```text
Every Minute
  -> Ready for Social Posts View   Airtable search, view viw7OScgqnRQdCLJz, up to 20 rows
  -> Pick Episodes                 oldest eligible X episode (skips Audionauts and locked rows; status, summary and title guards)
  -> Claim Post                    Workflow Lock = "x-social <now>"
  -> Fetch Social Prompt           Airtable Prompts row "Social Post"
  -> Fetch Humanizer Prompt        Airtable Prompts row "Social Post Humanizer"
  -> Build Social Request          fill title, type, guest, summary, thumbnail caption, chapters, house rules
  -> Draft with OpenRouter         google/gemini-3.7-flash, 4 bodies + 4 CTAs
  -> Fetch Editor Prompt           Airtable Prompts row "Social Post Editor"
  -> Build Edit Request            hand the four drafts and the episode spine to the editor
  -> Edit with OpenRouter          de-slop + breadth + accuracy pass, same model
  -> Parse Options                 validate 4, enforce 280 body / 120 CTA, ban "matters" and Not X. Not Y.
  -> Find X Publication            Publications where Publication = "BA-xxxx - X"
  -> X Row Exists?
       yes -> Create Social Posts
       no  -> Create X Publication   Platform X, Status Pending, no copy
            -> Create Social Posts    one Airtable POST, four records (Copy + CTA)
  -> Clear Lock                    Workflow Lock = ""
  -> Build Social Message          numbered options, body and CTA counts, reply instructions
  -> Send Social Posts             team group, HTML
```

Failures from `Draft with OpenRouter`, `Edit with OpenRouter`, `Create X Publication`, `Create Social Posts` or `Clear Lock` route to `Build X Failure` -> `Send X Failure`. The lock stays on the episode, the message names the `BA-` code and the reason, and clearing `Workflow Lock` is the retry.

## Why it takes one episode per run

The earlier version used an Airtable Trigger and processed every row a single poll returned, while the X-row creation and `Create Social Posts` read `.first()`. A live test with three queued episodes produced 12 social post rows and only one X row. The current pattern is the same one the metadata and artwork stages adopted on 2026-11-17: a schedule trigger plus an Airtable search on the view, oldest first. Since 2026-11-23 the view is shared with the Audionauts draft, so the search fetches up to 20 rows and `Pick Episodes` keeps the oldest eligible X episode. One run, one episode.

The X row is created **before** the social post rows, so a failure after the X row does not leave an episode with posts but no X row. If `Create Social Posts` fails, the episode stays in the view and the next minute retries; the X row is already there, so `X Row Exists?` skips the create.

## Why the guard is wide

`Approved` is transient. The artwork workflow also fires on `Approved` and moves the episode to `Awaiting Thumbnail Pick` or `Awaiting Manual Artwork` (it holds the row with `Workflow Lock`; the old `Generating Artwork` status was deleted from Airtable on 2026-12-03). The `Ready for Social Posts` view therefore accepts the pre-artwork and artwork statuses and uses the real gate: `Social Posts` must be empty.

The view (`viw7OScgqnRQdCLJz`, created 2026-11-16) carries the full condition set:

- `Status` is any of `Approved`, `Awaiting Thumbnail Pick`, `Awaiting Manual Artwork`, `Artwork Ready`
- `Social Posts` is empty
- `Title` is not empty
- `Summary` is not empty

`Pick Episodes` repeats the checks as a backstop. The first run creates the four rows, the reverse link fills, and every later edit leaves the view.

## What it skips

- Any status outside `Approved`, `Awaiting Thumbnail Pick`, `Awaiting Manual Artwork`, `Artwork Ready`
- An episode that already has linked `Social Posts`
- A missing title, or a placeholder `[Clip]` title
- An episode with no `Summary`

It does not skip a type. Take, Chat, Roundtable, 2 Sats, Read, Clip and Audionauts all get options; the prompt changes the angle per type.

## Grounding: no transcript

The writer and editor get **title, type, summary, thumbnail caption, chapters and guest name**. They do not get the transcript.

The first version passed the opening 12,000 characters of the transcript. That caused two failures on `BA-HRwIMb`:

1. A revision brief about the wine maker story made all four posts about Gary North's book, because the opening block contained the listener's one-line attribution.
2. A "punchier" revision produced four posts each about one small part of the episode, one of which invented a position the host never took.

The summary is the episode's through-line, the chapters are the arc, and the thumbnail caption is the hook the episode was packaged around. Those are enough for a 280-character post. The prompt forbids naming a book, author, article, show, company or person unless those fields name them, and forbids inventing the host's opinions or actions.

## Output

Four rows in `Social Posts`:

- `Platform = Default`
- `Status = Proposed`
- `Round = 1`
- `Option = 1..4`
- `Copy` = the body (P1, P2, P3), max 280, no URL
- `CTA` = the separate call to action, max 120
- `Angle` = the approach label
- `Characters` = the body count only

One Telegram message with the episode `BA-` code, title, the four numbered options, each option's `Body N / 280 · CTA M`, and `Reply option 2` / `revise: ...`.

## Validation

`Parse Options` enforces:

- exactly four options
- 280 characters maximum for the body
- 120 characters maximum for the CTA
- the word "matters" (and "mattering") in the body or CTA
- the `Not X. Not Y.` staccato pattern
- the combined banned-word list from the house prompt, `humanizer` and `no-ai-slop`
- no em or en dashes, hashtags, emoji, @mentions or URLs

A body over 280 is trimmed at the last sentence boundary at or below 280. If no boundary is usable, the run fails rather than cutting mid-thought. A failure writes nothing; the episode stays in an allowed status, so the next edit retries it.

## Credentials

| Node | Credential |
|---|---|
| `Episodes Changed` | `Airtable [n8n] (PAT)` |
| `Fetch Social Prompt`, `Fetch Humanizer Prompt`, `Fetch Editor Prompt`, `Claim Post`, `Create Social Posts`, `Clear Lock` | `Airtable PAT` (Bearer) |
| `Draft with OpenRouter`, `Edit with OpenRouter` | `OpenRouter [n8n]` |
| `Send Social Posts`, `Send X Failure` | `Telegram [pod21_n8n_agent_bot]` |

All verified bound on 2026-11-16. HTTP nodes are the ones to re-check after any push.

## Model comparison

Both calls default to `google/gemini-3.7-flash`. On the same `BA-HRwIMb` input:

- Gemini produced four distinct, broad posts with concrete details and different openings. Body counts 250 / 248 / 256 / 237.
- `openai/gpt-6-astra` was more polished but repetitive: three of four reused "separate free markets from fiat monopolies". Body counts 237 / 232 / 272 / 251. It is roughly 20x the cost.

The model string is in `Build Social Request` and `Build Edit Request`.

## Verified

- Pinned draft on `BA-HRwIMb`: four broad options with separate CTAs and no transcript.
- A revision with "Make these broader and about the whole episode, not one small part. No narrow examples. No 'matters'. No 'Not X. Not Y.'" produced four broad options at body counts 278 / 263 / 234 / 275.
- Live view-trigger test on a temporary `Approved` episode in `Ready for Social Posts` (`viw7OScgqnRQdCLJz`): execution `25365` created four rows and sent to Jonny's DM. The test transcript on the row was ignored.
- **2026-11-17 one-per-run test:** the old Airtable-trigger version processed three queued episodes in one run, created 12 social post rows and only one X row. The schedule + `limit: 1` rebuild now takes one episode per minute and creates its X row first. The real episodes (`BA-KXqegO`, `BA-nxzPcz`) were backfilled with X rows; the temporary test episode was deleted.
- **Not yet exercised live:** a real approved episode through the group message and a real assistant pick.

## Gotchas

- Every edit to an episode in the view runs this workflow; the guard is cheap and exits on the first line.
- The AI runs twice (writer, then editor). Expect roughly 15 to 20 seconds and two OpenRouter calls per episode.
- The link and the CTA are not stored in `Copy`. `Copy` is the body only; `CTA` is its own field.
- `versionId == activeVersionId`, active, `availableInMCP: true`, error workflow `9PMI1kuBjLW2YHwb` as of 2026-11-16.

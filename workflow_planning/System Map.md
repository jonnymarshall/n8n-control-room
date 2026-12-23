<!-- ═══════════════════════════════════════════════════════════════════════════════
     REPO-ONLY META — do NOT paste this block into Airtable.
     This blockquote just explains how the repo file and the live Airtable row relate.
     ═══════════════════════════════════════════════════════════════════════════════ -->

> **This document is the Telegram assistant's "brain."** The **live copy lives in
> Airtable**: base Guy's Take (`app8Xw9Tq0XLjhmp9`), table **`Prompts`**
> (`tblhG1nw2P1k3CBVU`), the row where `Name = "System Map"` (text in the `Prompt`
> field). The assistant reads it **on demand** via its Airtable read tool whenever
> a question is about how the pipeline works or what an episode needs next, so
> **editing the Airtable row updates the assistant instantly, no n8n change and no
> credential rebind.** This repo file is the authoring source and a backup; when
> you change the Map, edit the Airtable row (and paste the change back here to keep
> them in sync).
>
> **They had drifted by 2026-08-20** — the Airtable row had gained a whole "Known
> problems and recent fixes" section, a full `Type` option list and a corrected
> "three paths" count that this file never received, while this file carried two
> blockquotes and two conventions bullets Airtable did not have. Both copies were
> reconciled that day and are byte-identical below the paste line. **Always read the
> live Airtable row before pasting over it** — pasting this file blind would have
> destroyed the Known-problems section.
>
> **Drift is now checkable: run `./scripts/query/system-map-drift.sh`** after editing
> either copy. It verifies, against live Airtable and live n8n, every `app`/`tbl`/`fld`
> id the Map names, every n8n workflow id, every choice value it claims (Statuses,
> Episode Types) and the critical field names the pipeline depends on. It exits
> non-zero, so it can gate a commit. It cannot check view filter conditions (the
> Airtable API exposes view names but not filters), so anything the Map says about a
> view's conditions is still a transcription and should carry the date it was read.
>
> **2026-11-13: the Map being correct is not enough.** The assistant answered an
> artwork question from memory without reading this Map, and invented behaviour that
> was never written here. Correct prose does not help if it is not read, which is why
> the workflow now requires a fresh read on every pipeline turn and bans explaining
> mechanics that were not read.

<!-- ═══════════════════════════════════════════════════════════════════════════════
     ▼▼▼  PASTE EVERYTHING BELOW THIS LINE into the Airtable "System Map" row (Prompt field)  ▼▼▼
     (Start at the "# System Map" heading; it is the agent-facing content.)
     ═══════════════════════════════════════════════════════════════════════════════ -->

# System Map — Guy's Take Production Pipeline

*Last updated 2026-12-23 (artwork: a pick moves the episode to `Artwork in Progress`; a new `Captions Done` step sets the row `Final` and the episode `Artwork Ready` only after every entitled ratio is present; the artwork view excludes five statuses; the assistant has a `Captions done` rule). Previously 2026-12-08 (assistant: it no longer claims an episode has no artwork because a filter on a linked field matched nothing; it reads the episode's Thumbnails link instead. Previously 2026-12-08 (artwork: the top-up retry now finds the options that already exist, because filtering a link field by record id silently matches nothing; it reads the episode's Thumbnails link and asks for those record ids. Previously 2026-12-08 (assistant: showing artwork now uses the full-size attachment URL, so an expired Airtable preview link can no longer break the send, and one unfetchable image warns instead of failing the run. Previously 2026-12-08 (artwork: a run that comes back with fewer than two options now keeps them, writes a retry marker and tops up only the missing options after five minutes, three tries, instead of dying and wiping. A 1-of-4 failure reads as a yellow note rather than a red workflow failure. Previously 2026-12-07 (readiness: the "Ready to publish?" checklist sends once per real change, instead of repeating whenever anything else edits the row. Previously 2026-12-07 (assistant: reading a single Airtable record works again, so "show me option 1 for BA-xxxx" returns the image instead of running out of tool steps. Previously 2026-12-07 (artwork: the 2-3 option path, and the album's fallback, now really send a photo; their single-photo Telegram step had used a parameter name the node does not have, so Telegram received no image and rejected the message. Previously 2026-12-03 (assistant: a photo whose caption names the episode in words now resolves it, so a book cover no longer needs a `BA-` code; content sync: `Sync Changes` records exactly what a pending proposal contains, a superseded proposal clears `Sync Approved`, and this Map no longer calls text/artwork edits automatic or a date change manual; later that day the five retired claim statuses were deleted from the Airtable selects.) Previously 2026-12-01 (assistant: issue-log JSON repaired, one automatic retry, a no-model `/log` fallback, and a chat-id regression fixed; it no longer promises a view-triggered run and sorts the Ops Log. Alerting: AI provider failures read in plain English and the Ops Log keeps the upstream response body. Artwork: 4 options use the album, 2-3 or an album failure use single photos. Stages: metadata re-reads before its final status write and the Frame.io upload guard also requires an empty lock; a duplicate social pick and a duplicate scheduling poll stay quiet, and the social selection accepts an empty CTA.) Previously 2026-11-27 (the failure alert now throttles an upstream 5xx burst to one message per 15 minutes and writes the failed node, HTTP code and error into the Ops Log `Detail` field; the Audionauts draft no longer pages for a transient lookup failure before the claim.) Previously 2026-11-24 (Stage 6: the content sync now claims an approved apply with `Publications.Workflow Lock` and clears it at `Finish Sync`; `Syncing` is no longer written. Stage 5: the thumbnail queues claim with `Thumbnails.Workflow Lock`. Stage 4: the Fountain publisher claims with the lock. Stage 3: artwork Path 1 claims with the lock. Stage 2: the metadata run claims with the lock. Stage 1: the X social draft claims with the lock. Also on 2026-11-23: stage 4e added, an Audionauts clip now gets one rundown when its transcript is saved, and picking it writes the same copy to the episode's Keet and Telegram publication rows. The voice and anti-slop rules live in one shared `Social Post Humanizer` prompt row used by the X writer, the X editor and the Audionauts writer. The shared `Ready for Social Posts` view is two OR-joined groups and requires `Workflow Lock is empty`; the Audionauts draft claims with that lock and ends at `Audionauts Post Ready`. Previously 2026-11-23 (the failure alert now explains n8n's harmless pre-flight regex timeout and says no action is needed). Previously 2026-11-17 (stage 4d added: X has its own readiness nudge on `Publications`. The draft stage now takes one episode per run from `Ready for Social Posts` and creates the `BA-xxxx - X` row before the social posts. `BA - Schedule Every 2h > X Post Readiness` reminds the team to pick the X post before publish and to store the X link after publish. Also on 2026-11-17, two stages now take **one row per run** from their views: the metadata stage (`Ready for Metadata`) and artwork Path 1 (`Ready for 16X9 Thumbnail`). Both used to accept every row a single Airtable poll returned, while every node reads `.first()`, so a second row was silently dropped and then unreachable because the poll cursor had already moved past it: `BA-KXqegO` sat unnoticed for 3 days 17 hours. Each now asks for the oldest single row every minute and claims it before anything else can fail. Do not describe either as running per upload. Artwork Paths 2 and 3 followed the same day: one pick or revision per run, claimed as `Thumbnails.Status = Processing` before the work starts. Previously 2026-11-16 (stage 4c added and then rebuilt the same day: after approval, `BA - Episode Approved > Social Posts Drafted` writes four platform-neutral social post options from the `Ready for Social Posts` view (`viw7OScgqnRQdCLJz`), posts them to Telegram, and `BA - Social Post Selected > X Publication Linked` puts the chosen copy on the episode's `BA-xxxx - X` row in `Publications`; `BA - Social Post Revising > Four Redrafted` handles a written revision brief. The rebuild uses the house P1/P2/P3 + CTA shape, caps the body at 280 characters, puts the CTA outside that count, and removes the transcript. `X` is in `Publications.Platform` and the X selection path was tested live. It does not change the Episode `Status`. Previously 2026-11-13 (stage 1, Weekly Research & Shortlisting, is **switched off andbroken**: Jonny unpublished it. If someone asks where the Friday digest went, say it is off
on purpose and why; see its entry below. Also fixed the same day: the Fountain publisher was
scheduling items with no description; see stage 5).
Previously 2026-11-12 (stage 4b is now documented: `BA - Publish Readiness View Entered >
Telegram Checklist` (`RATBwwfOlRDPDHeN`) posts the "Ready to publish?" checklist from the
`Publish Readiness Nudge` view. Its 2026-11-12 fix makes it go quiet once an episode is at or
past `Ready to Publish`: the view now excludes those statuses and the Code node repeats the
same list. Before that, every scheduler and publisher status write re-sent the checklist,
including one 36 seconds after the "Fountain episode published" message).
Previously 2026-11-06 (stage 9 now emails the host a short AI-written guest brief built
from the intake answers: the new `BA - Guest Intake Submitted > Host Brief Emailed` workflow
runs every five minutes, sends each new submission to Guy through AgentMail with a Gemini
2.5 Flash summary via **OpenRouter**, and stamps `Host Brief Sent At` / `Host Brief Message
ID` so nothing sends twice. The intake itself is still Airtable-native).
Previously 2026-10-29 (the episode status `Scheduled` is now **`Recording Scheduled`**, so it can
no longer be confused with `Scheduled to Publish`; a successful publisher run marks the
episode `Scheduled to Publish`, and the reconciler that flips it to `Published` is active.
Also stage 3 is live as two workflows: `Ready for Metadata` and
`Generating Metadata` are real `Status` options, the upload workflow stamps the row, and the
metadata workflow is triggered by the `Ready for Metadata` view. Also fixed the Airtable
`fields` read that had silently disabled the same-length check, the Audionauts exit and the
type-aware summary; visual ideas removed from the packaging message). Previously 2026-10-29 (publishing, part 2: the publisher now schedules a **same-day**
release one hour from the run instead of failing on a 06:00 publish time that has already
passed, and records the date it actually scheduled to in the new
`Publications.Scheduled Release Date` field; future dates still use `Default Publish Time`.
Also flagged that stage 3, the Frame.io → metadata trigger, is being split and re-triggered
live, see the note there). Previously: 2026-10-29 (publishing is now documented as what it actually is: a human
status flip to `Ready to Publish`, not something anyone does on Fountain — stage 5 gained an
"If someone asks you to publish" recipe saying the bot never uploads and must never answer
"I can't access Fountain", that there is no draft-only mode, that the item is scheduled at
`Publishing Settings` time rather than immediately, and that nothing sets `Published`
because the reconciler is still inactive; the ladder's `Artwork Ready` → `Ready to Publish`
arrow was wrongly shown as automatic and is now `[human]`). Previously: 2026-10-28 (Read artwork now defaults to a neutral expression but accepts a
chosen one: the packaging message asks for a facial expression, and `Thumbnail Moods` drives
`{{VIBE}}` in the Read prompt). Previously: 2026-10-22 (the Frame.io metadata workflow now stops any upload over 2 GB before
downloading it, with one Telegram alert naming the episode, after a 3.61 GB master pulled in full
and then failed Gemini's per-file cap; Reads also became a fully auto-generated artwork type, with
a book-cover ask in the packaging message and a 1:1 on pick).
Previously: 2026-10-21 (the scheduling workflow now looks the episode up by `ID` alone and
checks the status separately, so its alerts distinguish "no episode with that ID" from
"found but the status guard blocked it"; a poll email revives a `Suspended` episode to
`Scheduling`, a booking confirmation revives it straight to `Recording Scheduled`, and every route back
to `Scheduling` clears `Record Date` so a cancelled slot's time can't linger on the episode).
Previously: 2026-10-07 (the ready-for-publishing view now excludes `Clip`/`Audionauts` episodes and any episode with no 1x1 thumbnail, after a Clip wrongly reached the Fountain publisher; artwork per-option variation is now a required, front-loaded instruction, so one-mood runs stop returning identical options). The Frame.io metadata workflow now transcribes long video in
20-minute Gemini windows (chunked, then stitched), after a 2h20m roundtable degenerated
into a repetition loop in a single whole-file call. Previously: 2026-10-01 (guest intake
became an Airtable-only flow: a Chat episode's `Guest Form URL` sends the guest a
pre-filled form, and their submission creates or links a `Guests` record automatically,
stage 9; publishing to Fountain went LIVE, with the ready view `viwDfPHHKrgggdw20`
(`Status = Ready to Publish`, plus `Title`, `Frame.io URL`, `Summary`, `Chapters` and
`Thumbnails` not empty, plus `Release Date` on or after `today`, America/New_York)
driving the publisher / reconciler / content-sync trio, see stage 5); 2026-09-29
(scheduling moved from Calendly to EMAIL, `Airtable - View to Published` archived, Public
API added); 2026-09-14 (`_skip` makes a Frame.io upload fully invisible, artwork gained
per-slot composition directions).*

> **How the agent should use it:** the pipeline is a state machine keyed on the
> Episode `Status` field. To answer "what does this episode need before X runs?",
> find the workflow for stage X below, read its **Preconditions checklist**, then
> read the actual episode row from Airtable and report which checklist items are
> not yet satisfied. You can read any episode field; you cannot see Airtable view
> filters, so the checklists here ARE the view filters, spelled out.
>
> **When the request is an action rather than a question** ("publish this", "redo the
> 9x16", "send him the form"), do not stop at the checklist: find that stage's recipe —
> publishing has one at the end of stage 5, artwork revisions in stage 4 Path 3 — and
> propose the write it describes. Every stage is driven from Airtable; none of them is
> driven by you having access to the outside platform.
>
> **Because view filters are invisible to the API, these checklists cannot be
> verified programmatically — they are hand-transcribed and have been WRONG before.**
> On 2026-08-11 the artwork checklist below was missing half of its `Status`
> condition, and a re-run silently never fired as a result. If a workflow refuses
> to trigger while every item here appears satisfied, suspect this document before
> you suspect the workflow, and ask Jonny to screenshot the view's filter panel.

---

## `Workflow Lock` (added 2026-11-23)

`Episodes.Workflow Lock` is a text field that means "a workflow has claimed this row". A workflow writes `<stage> <ISO timestamp>` before it starts work and clears it on success. A non-empty lock means a run owns the row, or a run died holding it.

- Every trigger view should require `Workflow Lock is empty`.
- If an episode is not moving and nothing looks wrong, read the lock. A stuck lock is a dead run, not a missing trigger.
- To retry, clear `Workflow Lock` and make sure the episode is back at the status the stage expects.
- The Audionauts draft (`jDEHmj4d0R4PPsiN`), the X social draft (`ntXHSW3AbNntnaj0`, Stage 1), the metadata run (`jroXHciDvy0sWlRM`, Stage 2), artwork Path 1 (`mLAn4ya2AmZoHDUk`, Stage 3), the Fountain publisher (`LTmRVKn9TWJd6Gtk`, Stage 4), the thumbnail pick/revision queues (`mLAn4ya2AmZoHDUk`, Stage 5, on `Thumbnails.Workflow Lock`) and the content sync (`WMZ0Zpin1Stn9uF1`, Stage 6, on `Publications.Workflow Lock`) claim with it. Every stage uses the lock, and the retired claim statuses were deleted from Airtable on 2026-12-03, so the rollout is finished.
- **Retired claim statuses: gone (2026-12-03).** `Generating Metadata`, `Generating Artwork` and `Publishing` no longer exist on `Episodes.Status`; `Processing` is gone from `Thumbnails.Status`; `Syncing` is gone from `Publications.Sync Status`. Never tell anyone to set one of them: a stage now holds the row with `Workflow Lock` and leaves `Status` where it was. `Scheduled`, `Transcript Ready` and the `Audionauts Post Tried` field were already deleted on 2026-11-24. Full tracker: `workflow_planning/Workflow Lock Migration.md`.

---

## The episode lifecycle (state machine)

From 2026-11-23 the transient claim statuses were replaced by the generic `Workflow Lock`, one stage at a time. All five are no longer written **and no longer exist**: `Generating Metadata`, `Generating Artwork` and `Publishing` were deleted from `Episodes.Status`, `Processing` from `Thumbnails.Status` and `Syncing` from `Publications.Sync Status` on 2026-12-03. A stage claims the row with the lock and leaves `Status` untouched. See `workflow_planning/Workflow Lock Migration.md`.

An episode moves through these `Status` values. Each arrow is either **[auto]**
(an automation advances it) or **[human]** (someone sets it by hand, in Airtable
or by asking you).

```
Shortlist: Shortlisted --[human: Picked]--> Picked --[auto]--> Scripted
                                                |
                                                v  (Script Generation creates the Episode)
Episode:  Script Ready
             --[human: email the scheduling poll to guests, with pod21@agentmail.to as a recipient]-->
          Scheduling
             --[auto: a guest confirms a slot; the Google Calendar invite lands in the AgentMail inbox]-->
          Recording Scheduled             (Record Date stamped from the confirmed start time)
             --[human: record, edit, upload final cut to Frame.io]-->
          Ready for Metadata              (set automatically by BA - Frame.io Uploaded > Episode Marked,
                                           which records the Frame.io link; only set when the status is
                                           Recorded or Edited and the file passed the name/size checks)
             --[auto: the one-minute poll takes the OLDEST row in the Ready for Metadata view, one per run]-->
          Workflow Lock = "metadata <now>"  (transient claim; Status stays Ready for Metadata)
             --[auto]-->
          AI Analysis Complete            (metadata workflow: transcript + summary + chapters, then a "Packaging for ..." message; the lock is cleared in the same PATCH)
             |--[Audionauts clip: the copy workflow claims with Workflow Lock and drafts one rundown]-->
             |  Audionauts Post Ready      (copy in Social Posts; the clip is sent by hand; no artwork, no publisher)
             '--[human: ONE reply setting title, caption, guests, moods and image prompt]-->
          Approved
             --[auto, if artwork preconditions met]-->
          Workflow Lock = "artwork <now>"  (transient claim; Status stays Approved)
             --[auto]-->
          Awaiting Thumbnail Pick          (4 options posted to Telegram)
             --[human: set one Thumbnails row to Selected]-->
          Artwork in Progress              (row stays Selected while enabled 1:1 / 9:16 render per Artwork Settings, then row becomes Awaiting Manual Captioning)
             --[human: caption the versions, upload them, reply Captions done]-->
          Artwork Ready                    (Captions Done step: row Final, episode Artwork Ready)
             --[human: set Status = Ready to Publish, with Release Date today or later]-->
          Ready to Publish
             --[auto: the Fountain publisher claims it, uploads the video + 1x1 artwork and
                 schedules the Fountain item]-->
          Workflow Lock = "publishing <now>"  (transient claim; Status stays Ready to Publish)
             --[auto: the publisher uploads the video + artwork, schedules the Fountain item,
                 and marks the episode]-->
          Scheduled to Publish            (Fountain holds it; the Publication row is `Scheduled`)
             --[auto: the reconciler sees the Fountain item is PUBLISHED, every 15m]-->
          Published
```

**Branch / holding states** (not on the straight line):
- **The two "scheduled" states are now separate words.** A booked **recording** is
  `Recording Scheduled` (stage 2b, has a `Record Date`, no `Publications` row). An episode
  already handed to **Fountain** is `Scheduled to Publish` (has a `Publications` row with
  `Scheduled For`, no `Record Date` meaning). Before 2026-10-29 both were the single word
  `Scheduled`, which is exactly how a publishing question got answered off the wrong state.
- `Publishing` — **no longer written since Stage 4 (2026-11-24), and deleted from `Episodes.Status` on 2026-12-03.** The Fountain publisher claims
  the episode with `Workflow Lock = "publishing <now>"` and leaves `Status` at `Ready to Publish`,
  so it leaves the ready view before the long upload starts. A `Ready to Publish` episode with a
  non-empty lock has a run in flight or one that died; clear the lock to retry.
- `Publishing Failed` — the Fountain publisher failed. The reason and execution id are in the
  Telegram message and on the `Publications` row. Fix the cause, then set the episode back to
  `Ready to Publish` to retry. See stage 5.
- `Scheduled to Publish` — the Fountain item exists and is scheduled, and the episode is
  **not live yet**. The reconciler checks Fountain every 15 minutes and moves it to
  `Published` when the item goes live, so this should clear itself. If an episode sits here
  long after its `Scheduled For` time, read the `Publications` row before answering.
- `Partially Published` — the per-channel fan-out left some channels done and others not.
- `Suspended` — the episode is fully cancelled. Set when Jonny replies `suspend this
  episode` to a booking-cancellation notice (the Telegram assistant proposes the
  `Status = Suspended` write). The cancellation workflow itself only reverts to
  `Scheduling`; `Suspended` is a deliberate human follow-up. It is not a dead end: a
  reschedule poll revives it to `Scheduling`, and a slot booked off an existing link revives
  it to `Recording Scheduled` (a real booking outranks the status flag).
- `Awaiting Manual Artwork` — the artwork workflow could not auto-generate (Type is
  blank or unrecognised). Someone must make the artwork by hand.
- `Revising` — this is a **Thumbnails row** status (not an Episode status). The
  chosen thumbnail is being re-generated from a written brief (see Artwork Path 3).
  The row returns to `Final` when done; the Episode stays `Artwork Ready`
  throughout.
- `Edited` / `Transcript Ready` / `Recorded` are the pre-upload states. Since
  2026-10-29 the upload workflow stamps `Ready for Metadata` and the metadata
  workflow claims it with `Workflow Lock` and moves it to `AI Analysis Complete`, so
  an episode is only left at `Recorded`/`Edited` if the upload did not qualify
  (or nobody has uploaded a cut yet).
- A `Ready for Metadata` episode with a non-empty `Workflow Lock` has a metadata run
  in flight or one that died. Check the Error Log, then clear the lock to retry.
  `Generating Metadata` is no longer written (Stage 2, 2026-11-24) and no longer exists as a status (deleted 2026-12-03).

**Human handoffs (the only steps a person must do):**
1. Pick a Shortlist topic (`Shortlisted` -> `Picked`).
2. **Email the scheduling poll to guests**, with `pod21@agentmail.to` as a recipient
   (that email is what moves the episode to `Scheduling`), and add that inbox as a guest
   when the slot is booked so its confirmation reaches the workflow.
3. Record + edit + upload the final cut to Frame.io, named `BA-{id}_...`.
4. **Reply to the "Packaging for ..." Telegram message.** One reply can set the title,
   the thumbnail caption, any guests to add, the thumbnail moods, and the **custom image
   prompt**. A `Read` gets a **shorter message with four asks**: title, thumbnail caption,
   **facial expression** (optional, defaults to `Neutral`), and the **book cover** (put it on
   the episode's `Book Cover` field, or send it to the bot as a photo captioned
   `book cover BA-xxxx`). No guests, visual ideas or image prompt. The image prompt is
   optional and is **not** a view gate; a `Read` is gated on its **book cover** instead.
   Then set the episode to `Approved`.
5. Pick one of the 4 thumbnail options (set a Thumbnails row to `Selected`).
5b. **Pick one of the four social post options** (reply `option 2` to the "Social posts ready" message, or set that `Social Posts` row to `Selected`), **use your own exact wording** (reply `custom: your exact post`, with an optional separate `CTA:` line), or reply `revise: ...` for four new ones. This is optional and does not change the Episode `Status`; the chosen copy lands on the episode's X publication row. If it is still not chosen when the artwork is done, the X readiness nudge repeats every 12 hours. See stages 4c and 4d. After the X post goes live, reply to the link nudge with the URL so it is stored on the X row. **Audionauts clips are separate:** reply `option 1` to the "Audionauts post ready" message (there is only one), or `revise: ...`; that copy goes to the episode's Keet and Telegram rows, never to X (stage 4e).
6. **Set the episode to `Ready to Publish`** once the artwork is picked and the `Release
   Date` is right. Nothing promotes `Artwork Ready` to `Ready to Publish` on its own — that
   one status flip is the "publish it" instruction, and it starts the Fountain upload. See
   stage 5 for the recipe. Stage 4b posts a "Ready to publish?" checklist once the metadata
   and artwork are in place; it stops once the row is handed over, and it ends by quoting the
   reply that does this: `publish it`.

If a booking is cancelled, optionally reply `suspend this episode` to the cancellation
notice to set the episode to `Suspended`.

Everything between those is automatic. Publishing is the exception worth remembering: the
upload itself is automatic, but it only starts when a person sets `Ready to Publish`, and
it does not mark the episode `Published` when Fountain goes live (see stage 5).

**Optional actions (not required to progress an episode):**
- **Revise the chosen artwork** — after artwork is picked (`Artwork Ready`), you can
  brief a targeted redo of the final thumbnail in place. See Artwork **Path 3**.
- **Collect a guest's details (Chat episodes)**: send them the episode's `Guest Form URL`.
  Their submission creates or links a `Guests` record automatically (stage 9). Optional,
  but it is how a guest lands on `Guests` without a manual link.
- **Attach a book cover (Read episodes)**: send the bot the book's front cover as a photo
  captioned `book cover BA-xxxx`, or reply to a message about the episode with the photo and
  `book cover` in its caption. A caption that names the episode in words (`set this as the
  book cover for this week's read`) also works: with no `BA-` code anywhere, the bot uses the
  only Read releasing in the next week and says so; if two or more do, it lists them and asks.
  It lands on the episode's `Book Cover` field and is used as
  Image 2 for all four Read thumbnail options. Re-sending replaces it.
- **Attach your own thumbnail artwork**: send the Telegram assistant a photo (reply to a
  message about the episode, or caption it with the `BA-xxxx`) and it stores it on the
  episode's chosen (`Final`, else `Selected`) `Thumbnails` row, choosing the `16x9` / `1x1`
  / `9x16` slot from the image's dimensions. With no episode code in the caption it resolves
  the week's only releasing episode (out of the question with two or more). One image or all
  three land on the same row.
  For several images, reply to the episode's message with them (Telegram puts a caption on
  only the first image of an album, so the reply is what identifies all of them) and send
  normal photos, not "documents". A brand-new episode with no thumbnail row should get the
  first image on its own so the row is created before the rest. It does not change the
  Episode `Status`. See the Telegram Airtable Assistant readme.

---

## Episode `Type` (single-select)

Type shapes both the metadata summary voice and the thumbnail layout, and it
determines whether a guest is required.

The full option set is `Chat`, `Take`, `2 Sats`, `Read`, `Clip`, `Audionauts`,
`Roundtable`.

| Type | Meaning | Guest required? | Summary voice | Thumbnail |
|---|---|---|---|---|
| `Take` | Solo episode, host breaks down a topic alone | **No** | First person (host) | Solo (host close-up) |
| `Chat` | Longform conversation, host + guest(s) | **Yes** | First person, names the guest | Duo (host + guests) |
| `Roundtable` | Monthly rundown with the regular group | **Yes** | First person, recap of the month | Roundtable (film-poster lineup) |
| `2 Sats` | Short two-person format | **Yes** | First person, names the guest | Duo (host + guests) |
| `Clip` | Short snippet cut from a longer episode | **Yes** (inherited from parent) | Third person, centred on the guest | Duo 16:9 only, no 1:1 / 9:16 |
| `Read` | Host reads from a book; now a video upload | n/a | First person, about the book and its argument | Four looks: study or nook, each with a camera and a book shot, using the episode's `Book Cover` image and an optional facial expression (default Neutral) |
| `Audionauts` | Audio-only | n/a | General first person | Manual artwork |
| blank / unknown | Unrecognised | n/a | General first person | Routed to manual artwork |

A `Clip` inherits its guest from its parent via the `Associated Episode` link.

**Which types get which artwork is data, set in the `Artwork Settings` table** (one row
per Type, `tblv9BEEC6BrmBSe8`, added 2026-10-06). Checkboxes `Generate 16x9` (build the
four 16:9 options at all), `Generate 1x1` and `Generate 9x16` (build that ratio after a
pick). Current matrix: `Take` all three; `Chat` 16x9 + 1x1; `Roundtable` 16x9 + 1x1;
`Clip` 16x9 only; `2 Sats` all three; `Read` 16x9 + 1x1; `Audionauts` none (manual). To change any of
it, edit the table, not the workflow and **not** the view. Everything else about picking a
thumbnail (rejecting the other options, moving the episode to `Artwork in Progress`, the
hand-off to `Awaiting Manual Captioning`, and the Telegram confirmation) still happens for
**every** type that has options, whatever the settings say. If someone asks why an episode has no square/vertical version,
check its row in `Artwork Settings` first.

**`Read` is auto-generated since 2026-10-22.** Its four options are fixed looks: **study or
reading nook, each with one camera shot and one book shot** (two looking at the lens, two at
the book). The book's front cover comes from the episode's **`Book Cover`** attachment and is
passed to the image model as Image 2. If no cover is attached, the run uses four reading poses
with a plain book and the pick message warns about it. Reads use the `Thumbnail Moods` list as
their **facial expression** — `Dramatic/Intense`, for example — and an empty field means
`Neutral` (2026-10-28); they get a **1:1** on pick and never a 9:16. A Read with a
cover can also have the cover replaced later; the `Read Reversion 1x1` and
`Read Artwork Revision` prompts preserve it.

---

## Key Episode fields the agent reasons about

| Field | Type | Meaning / who fills it |
|---|---|---|
| `ID` | formula | `BA-xxxx`. The anchor key in every Telegram message. Not a number. It is computed as `"BA-" & RIGHT(RECORD_ID(), 6)`, i.e. the last six characters of the record id, so **read it, never build one**. A read that leaves `ID` out of its field list returns no code at all, and guessing from `rec...` produces a code that does not exist. |
| `Title` | text | Episode title. Human picks it from the AI options. |
| `Status` | single-select | The state-machine driver (ladder above). |
| `Type` | single-select | `Take` / `Chat` / `Roundtable` / `2 Sats` / `Read` / `Clip` / `Audionauts`. |
| `Workflow Lock` | text | Set by a workflow while it owns the row, as `<stage> <timestamp>`. Empty means free. A stuck lock is a dead run; clear it to retry. See the Workflow Lock section above. |
| `Summary` | long text | AI podcast-listing summary. Written by the metadata workflow. |
| `Script` | long text | Talking-head script. Written by Script Generation. |
| `Transcript` | long text | Verbatim transcript with `[MM:SS]` markers. Written by the metadata workflow. |
| `Chapters` | long text | Human-readable chapter list. Written by the metadata workflow. |
| `Chapters JSON` | attachment | Podcasting 2.0 chapters file. Written by the metadata workflow. |
| `Frame.io URL` | URL | Link to the cut. Written/refreshed by the metadata workflow. |
| `Duration (s)` | number | Integer seconds. Written by the metadata workflow. |
| `Record Date` | date/time | The confirmed recording slot. Written by the scheduling workflow (2b) when a booking is confirmed, read from the calendar invite; also settable by hand. |
| `Release Date` | date | The date the episode should go live. **This is the publish date**: the Fountain publisher schedules the item for this date at `Publishing Settings.Default Publish Time` (currently `06:00`, `America/New_York`), and the ready view requires it to be **today or later**. Set by hand; written by nothing automatically. |
| `Publications` | link -> Publications | One row per channel. `<BA-xxxx> - Fountain` carries the Fountain item id, upload ids, schedule time and any error. `<BA-xxxx> - X` carries the approved social post body in `Post Copy`, a link to the chosen `Social Posts` row, `Episode Status` / `Episode Title` / `Episode Social Posts` lookups, `Last Nudged At` and `Last Modified Time`. The X row is created when the social posts are drafted, before a post is chosen. `<BA-xxxx> - Keet` and `<BA-xxxx> - Telegram` (audionauts clips only) both carry the Audionauts rundown in `Post Copy`; neither is posted automatically. |
| `Social Posts` | link -> Social Posts | The post options. For an episode that is four platform-neutral rows (`Platform = Default`); for an Audionauts clip it is one row with `Platform = Keet + Telegram`. `Status` is `Proposed` / `Selected` / `Rejected` / `Revising`. Empty means the drafting workflow has not run yet. |
| `Thumbnail Caption` | long text | The artwork headline. Set by Jonny's reply to the packaging message (`TC1`–`TC5` or his own wording). A precondition for artwork. It is typeset manually over the artwork afterwards, into the reserved top-quarter band. |
| `Custom Image Prompt` | long text | **His free-text art direction for this episode's artwork.** Set by the same reply. **Optional. The view does not gate on it (corrected 2026-10-23).** `default` (or `none`) means "no extra direction". Fills a `{{CUSTOM}}` placeholder in the layout prompt template. `Read` is never asked for it and uses `Book Cover`. |
| `Thumbnail Moods` | long text | Comma-separated mood names he picked, e.g. `confident, shocked`. Matched by name (case-insensitively) against the `Thumbnail References` library and cycled across the 4 artwork options **in the order given** — one mood means all four use it, two means they alternate. **Empty or all-unmatched uses `Neutral` for all four** (since 2026-10-22), so a typo never breaks the run; the whole library is only used if the `Neutral` row has no photo. Not a gate. **On a `Read` this field is the facial expression** (2026-10-28); empty means `Neutral`. |
| `Guests` | link -> Guests | The linked guest(s). Required for `Chat` / `Roundtable` / `Clip`. |
| `Guest Name` | lookup | Guest name(s) pulled from the link (the raw link returns record IDs). |
| `Associated Episode` | link -> Episodes | A Clip points at its longform parent (guest inheritance). |
| `Thumbnails` | link -> Thumbnails | The generated artwork rows. Empty = no artwork made yet. |
| `Guest Form URL` | formula | Per-`Chat`-episode pre-filled guest form link, computed from the episode's own record ID (blank for other types). Send it to the guest; nothing runs to keep it current. |
| `Guest Intake` | link -> Guest Intake | The guest's form submission(s) for this episode, filled automatically when the guest completes the form. |

---

## The workflows

Base for all content workflows: **Guy's Take** (`app8Xw9Tq0XLjhmp9`),
Episodes table `tbl3uYLIvtB9APZp6`.

### 1. Weekly Research & Shortlisting
> **⛔ OFF SINCE 2026-11-13: switched off and known broken.** Jonny unpublished it and it is
> not being used. It is **not** producing a Friday digest, and the `Shortlist` table is not
> being topped up by it. Do not tell anyone a digest is coming. If it is ever switched back
> on, it fails at `Cluster Videos by Topic` until the model node's JSON response format is
> removed (Gemini 2.5 Flash refuses that plus tool calling). Details in the workflow readme.

- **Fires:** every **Friday 7am**. Clock only, no episode preconditions.
- **Does:** scrapes Bitcoin YouTube feeds, writes the top 8 clustered topics into
  the `Shortlist` table (`Status = Shortlisted`), and DMs Jonny a ranked digest.
- **Next:** a human sets a Shortlist row `Status = Picked`.

### 2. Script Generation
- **Fires:** a `Shortlist` row's `Status` becomes `Picked`.
- **Preconditions checklist (Shortlist row):**
  - [ ] `Status` = `Picked`
  - (An active `Sponsors` row is used if present, but is not required.)
- **Does:** creates a new **Episode** (`Status = Script Ready`) with `Title`,
  `Summary`, `Script`, `References`, and a link back to the Shortlist row; attaches
  a slideshow HTML; sets the Shortlist row to `Scripted`; DMs Jonny the script.
- **Next:** human records + edits + uploads the final cut to Frame.io.

### 2b. AgentMail Received > Episode Scheduling
- **Fires:** an email arrives in the `pod21@agentmail.to` inbox (AgentMail `message.received`
  webhook). This replaces the Calendly webhook entirely.
- **Why email:** Calendly meeting polls are invisible to the Calendly API and send no
  webhook (confirmed 2026-09-29), so the poll-link email and the calendar emails are the
  only reliable signals.
- **Preconditions checklist (Episode):** the episode `ID` (`BA-xxxx`) appears somewhere in
  the email body. (`Title` is only cosmetic in the notice, never used for matching.)
- **Does, by email type:**
  - **Poll email** (from `pod21.xyz` / `jonnymarshall5@gmail.com`, no calendar attachment,
    mentions the `ID`) -> `Status = Scheduling`.
  - **Confirmation** (a Google Calendar `Invitation:` email with an `.ics` attachment) ->
    `Status = Recording Scheduled` and `Record Date` = the confirmed start time, taken from the
    `.ics` `DTSTART`.
  - **Cancellation** (a Google Calendar `Cancelled event:` email) -> `Status = Scheduling`.
  - Both routes back to `Scheduling` also clear `Record Date`, so the field only holds a time
    while the episode is actually `Recording Scheduled`.
  - It finds the episode by `ID` **only**, then checks the status separately, so the alert
    always names the real reason: no episode with that `ID` -> a **Not Found Alert** (kind,
    ID, subject); episode found but excluded by the status guard -> a **Guard Blocked Alert**
    naming the episode and its current status. Neither alert changes anything.
- **Status guards:** a poll email acts on a blank status, `Script Ready`, `Stories Picked`,
  `Research Ready` and `Suspended` (so a reschedule poll revives a cancelled episode, which
  is the normal way an episode comes back); a confirmation acts on those plus `Scheduling`
  and `Recording Scheduled` (and also `Suspended`, because a booked slot is proof the recording
  exists); a cancellation only acts on `Recording Scheduled`. An episode at `Scheduled to
  Publish` is deliberately not in either guard, so a stray calendar email cannot drag a
  published episode backwards. Anything else is left untouched
  and reported, so it can't drag a `Recorded`/`Published` episode backwards.
  A poll email for an episode already at `Scheduling` is a duplicate and is now
  ignored quietly (`Already Scheduling?`), instead of posting "update it by hand".
- **Next:** the human records + edits + uploads; on a cancellation, reply
  `suspend this episode` to the notice to set `Suspended`.

### 3. Frame.io Uploaded > Episode Marked, then Ready for Metadata View Entered > AI Metadata

Two workflows since 2026-10-29. The split exists because Frame.io re-delivers `file.ready` events
(on 2026-10-29 it replayed one for a file unchanged for nineteen hours and re-ran the whole
pipeline); a webhook cannot be made idempotent, but a `Status` can. On 2026-11-06 an **unsigned**
`curl` replay of that same payload produced a "link refreshed" message on a `Published` episode,
which is why the webhook now also checks Frame.io's signature and ignores a file the row already has.

**3a. `BA - Frame.io Uploaded > Episode Marked` (`5ZMcCY8WPQ3bFji6`)** — webhook, seconds, no AI.
- **Fires:** a file becomes ready in the Frame.io project. The project is also used for personal
  files, so the first decision is always "does this filename name an episode?" — on 2026-11-10 about
  156 personal images each sent a notice and throttled the Telegram group, which is why that check
  now sits before everything else.
- **Auth:** the request must carry a valid Frame.io HMAC signature and a timestamp under 10 minutes
  old. Anything else is blocked before Airtable is touched, and reported in Telegram.
- **Does:** looks the file up, checks it, writes `Frame.io URL`, and sets `Status = Ready for Metadata`
  only when the episode is at `Recorded` or `Edited` **and `Workflow Lock` is empty**. The
  empty-lock condition (2026-12-01) stops a re-upload from queuing metadata while artwork or
  another stage owns the row.
- **Only for named episodes:** the filename must start with a real `BA-` episode ID. Anything else
  (personal files, screenshots, reference images in the same Frame.io project) stops silently: no
  Airtable read, no write, no probing, no message. A name that starts `BA-` but whose ID cannot be read
  gets one warning.
- **Never queues:** an unsigned request, a file the row already has while it is past metadata
  (silent no-op), images/PDFs, a filename with no `BA-` ID (silent), a `BA-` name with no matching row
  (warns), anything whose copy for Gemini would be over 2 GB (measured on the proxy it would send,
  since 2026-11-13, not on the master), a name ending `_Skip` (silent) or `_Bypass` (link refresh
  only), or any other status. In every one of those cases except the silent ones it says so in one
  Telegram line.
- Re-delivery of an old event is therefore harmless: the row has already left `Ready for Metadata`.

**3b. `BA - Ready for Metadata View Entered > AI Metadata` (`jroXHciDvy0sWlRM`)** — the AI work.
- **Fires:** a Schedule Trigger polls once a minute and takes **the oldest row** in the `Ready for Metadata`
  view (`viwNSD7pdOs2sKTgR`, one condition: `Status = Ready for Metadata`). **One row per run**, always.
  It is a contents poll, not a "what changed since last time" poll, so a row sitting in that status is
  picked up on the next minute whatever its `Last Modified Time` says.
- **First action:** claim the row with `Workflow Lock = "metadata <now>"`, before the Frame.io URL is
  even parsed, so a crash cannot re-loop and a bad URL cannot re-alert every minute. `Status` stays at
  `Ready for Metadata` until the run finishes. `Queued Episode?` also refuses a row whose lock is set,
  and the view must require `Workflow Lock is empty`.
- **Why one row per run:** the pipeline reads `.first()` throughout. On 2026-11-13 two clips arrived in
  the same minute, one was processed, and the other was stranded in the view for three days. Do not
  describe this stage as "one run per upload"; it is one run per row.
- **Preconditions:** all handled by 3a. A row can be queued by hand by setting `Status = Ready for Metadata`;
  no timestamp trick is needed, and re-saving a status the row already holds does nothing at all.
- **Does (full run):** transcribes the media (long video in 20-minute Gemini windows, stitched),
  generates 5 title options, 5 thumbnail-caption options, a timecoded description, a Type-aware
  `Summary`, and chapters. Before the final write, `Re-read Before Final` checks the episode again:
  if `Status` is still `Ready for Metadata`, `Set Status AI Analysis Complete` writes the status,
  `Summary`, `Transcript`, `Chapters`, `Chapters JSON`, `Frame.io URL` and `Duration (s)` as before.
  If the status moved on (for example the bot or a human set `Approved` while the run was working),
  `Save Metadata Only` writes the same fields and clears the lock but **leaves `Status` alone**, and
  `Notify Status Moved On` says so in the group. This (2026-12-01) is what stops a finished metadata
  run from knocking `Approved` back to `AI Analysis Complete`.
- **Same-length re-upload:** if the duration matches `Duration (s)`, nothing is regenerated; the row
  goes straight back to `AI Analysis Complete` and one message says so. This path is only a few
  seconds long and does not have the status re-check; it is the one small remaining window.
- **Audionauts:** transcript only, then `AI Analysis Complete`.
- **Then posts TWO Telegram messages:**
  1. the description file, with a short caption (episode title + `ID` only);
  2. a **"Packaging for ..."** message — **this is the one to reply to.** It shows the
     title and guests already on the episode, the 5 title options (`T1`–`T5`), the 5
     caption options (`TC1`–`TC5`), the **list of available moods read live from the
     `Thumbnail References` table**, and an optional **custom image prompt**.
     Each item names the Airtable field it lands in. A `Read` gets a shorter message
     with title, caption, an optional **facial expression** (the same live mood list,
     default `Neutral`) and the **book cover** ask.
  Every message ends with the workflow id and execution id, so a wrong message can be traced to a run.
  Replying to the *file* instead of the packaging message will not work properly.
- **If a run fails:** the row keeps its `Workflow Lock` and the status stays `Ready for Metadata`; the
  error workflow names it. Clear `Workflow Lock` to retry. Every success exit clears the lock in the
  same PATCH that sets `AI Analysis Complete`.
- **Never queue a published episode.** Setting `Ready for Metadata` on an episode that is
  already `Approved` or beyond re-runs everything, rewrites `Summary`/`Transcript`/`Chapters`
  and knocks `Status` back to `AI Analysis Complete`, which invalidates the Fountain
  publisher's approved fingerprint. The lever is for pre-approval episodes only.
- **Next:** Jonny replies (see human handoff 3) and sets the episode to `Approved`.

### 4. Thumbnail Artwork
Three paths in one workflow.

**Path 1 — Generate.**
- **Fires:** a one-minute poll takes **the oldest episode** in the "ready for artwork" view
  (`Ready for 16X9 Thumbnail`), **one episode per run**, i.e. all the preconditions below
  become true. The view does **not** filter on `Status = Approved`, but it **does**
  exclude five statuses, so clearing an episode's `Thumbnails` is *not by itself* enough
  to bring it back in.
- **One per run, by design.** Two episodes entering the view in the same minute used to
  mean one was rendered and the other was dropped without a message. It now returns the
  next minute. The episode is claimed with `Workflow Lock = "artwork <now>"` before anything
  else runs, and `Status` stays where it was, so a failure cannot re-alert every minute.
- **Preconditions checklist (Episode) — this is the answer to "what does this
  episode need before artwork is created?":**
  - [ ] `Summary` is not empty
  - [ ] `Thumbnail Caption` is not empty  *(set by the packaging reply)*
  - [ ] `Thumbnails` is empty (no artwork generated yet)
  - [ ] `Workflow Lock` is empty (no run owns the row)
  - [ ] `Status` is **none of** `Awaiting Thumbnail Pick` / `Artwork in Progress` / `Published` /
        `Suspended` / `Artwork Ready` (the `Generating Artwork` condition went with the status on 2026-12-03)
  - [ ] **Either** `Type` is one of `Take` / `2 Sats` / `Read` / `Clip`, **or**
        `Guests` is not empty
        *(this is how `Chat` and `Roundtable` qualify — they must have a guest linked.
        A guest-less `Chat` / `Roundtable` / `Clip` will NOT trigger and will silently
        wait out of the view until a guest is linked; there is no automated nudge, so
        check by hand)*
  - [ ] `Type` is not `Audionauts` (hard-excluded)
  - [ ] **If `Type` is `Read`, `Book Cover` is not empty.** The filter's last group is
        `Any of: Type is not Read / Book Cover is not empty`; other types pass on the
        first clause. **Do not write it as `All of: Type is Read AND Book Cover is not
        empty`**, which is ANDed with everything else and blocks every non-Read episode.
        **Confirmed live 2026-10-23: the view now uses the Any-of form.**
  - [ ] `Guests` does **NOT** include the host (Guy). Guy is always drawn from the
        reference library, so if he is also linked as a guest he gets rendered
        **twice** in the thumbnail. `Guests` is for non-host participants only.
        (A code guard also strips him, but keep him out of `Guests` anyway.)
  - [ ] `Transcript is not empty` is **not** a view condition, and neither is
        `Custom Image Prompt`; older versions of this checklist said both were.
- **`Thumbnails.Workflow Lock` is the claim, not a finished state.** A pick writes
  `thumbnail-pick <now>` and a revision writes `thumbnail-revision <now>` the moment the run
  starts, so the row leaves its queue view and cannot be started twice. A non-empty lock for
  more than a few minutes means the run **died**; clear it (the status is still `Selected` /
  `Revising`) and the next minute will take it. `Final` is the finished state for both.
  `Processing` is no longer written (Stage 5, 2026-11-24) and was deleted from `Thumbnails.Status` on 2026-12-03.
- **A row already in the view may still not fire — but only on the change-poll paths.** Path 1 polls the view's **contents**, so a row in it is taken on the next minute and no timestamp trick is needed. Paths 2 and 3 (and every other stage still using an Airtable Trigger) poll `Last Modified Time` against a stored cursor, so a record that entered via a view filter change, or whose timestamp is older than the cursor, sits there with no error; a genuine change to the record re-fires it. A write that sets a field to the value it already holds does **nothing**: Airtable does not move `Last Modified Time` for it, so "re-save the same status" is never the fix.
- **⚠️ How to RE-generate artwork for an episode that already has options.** The old
  options are **not** overwritten, replaced or reused. They block the trigger: the view
  only admits an episode whose `Thumbnails` is empty, and while rows are linked the
  episode never enters it, so nothing runs and **no error appears anywhere** to say why.
  Two different tables, so it is two writes and two approvals:
  1. **Delete the linked `Thumbnails` rows.** That is what makes `Thumbnails is empty`
     true again. One DELETE on the Thumbnails table, up to 10 ids per call.
  2. **Write the episode**: the new `Custom Image Prompt` if there is one, and a `Status`
     outside all **five** excluded values (`Awaiting Thumbnail Pick` / `Artwork in
     Progress` / `Published` / `Suspended` / `Artwork Ready`; `Approved` is the usual
     choice). The status is what the view gates on; Path 1 rereads the view every minute,
     so no timestamp nudge is needed.
  Whenever someone asks to regenerate, give all three parts in that order, count the rows
  out loud, and say the old options will be **deleted** and that it costs 4 fresh images.
  Never offer a status change on its own as the fix while rows are linked.
- **Does:** claims with `Workflow Lock = "artwork <now>"`, generates 4 sixteen-by-nine
  options (layout by Type), creates 4 `Thumbnails` rows (`Proposed`), then posts them: 4 go as a
  Telegram album, 2-3 go as individual photos, and if the album is rejected it falls back to the
  same individual photos. A short set is never padded by repeating a URL (2026-12-01). It then
  sets the episode to `Awaiting Thumbnail Pick` and clears the lock. If the type's
  `Generate 16x9` box in `Artwork Settings` is off (or the type has no row), it instead
  sets `Awaiting Manual Artwork`, clears the lock and asks for manual art. A failure leaves
  the lock; clear it to retry.
- **Note the view and the table can disagree about `Type`.** The view admits `Take` /
  `2 Sats` / `Read` / `Clip` (plus any type with a guest linked), but `Plan Generate` only
  builds options when the type's `Generate 16x9` box is checked. So `Read` enters the view
  and is immediately routed to `Awaiting Manual Artwork`; `2 Sats` is checked (2026-10-06)
  and does auto-generate. Entering the view is not the same as being auto-artable.
- **What makes the 4 options differ:** the moods in `Thumbnail Moods`, cycled across the
  slots, whatever `Custom Image Prompt` says, and a **required** per-slot distinct shot
  direction (medium close-up, medium from chest height, wide environmental, or
  off-centre). **Jonny picks the moods**; the old AI mood-picker and prescriptive framing
  variations are gone. Since 2026-10-07 these directions are stated as required and are
  **prepended** ahead of the template, not appended and labelled "secondary". Before that
  a detailed `Custom Image Prompt` overrode them, which flattened all four options into the
  same picture (`BA-C8Uwej`). They preserve subject count and do not control colour; they
  were first added 2026-09-09 after a one-mood run returned duplicate options. Since
  2026-11-13 they describe **shot size and angle only**. Do not put a framing measurement
  in them ("head a third down", "top quarter reserved"): the model satisfies it by drawing
  a bar, smearing a strip, duplicating a panel, or cropping the chin.
- **Nothing in the frame is reserved for the caption, on purpose.** The 2026-10-30 attempt
  to reserve the top quarter produced, across four rounds: a flat bar with a hard seam, a
  smeared strip, a two-panel duplicate, an empty room replacing the art direction, a
  chin-cropped close-up, clutter, and cold grades. The image model cannot be asked to
  leave space without damaging the picture, so the prompts now require only that the whole
  head and chin stay inside the frame and that the set fills it into the corners. Expect
  roughly 4-15% of air above the head. Captions are typeset over the image (with a scrim)
  or added as a band in Photoshop; see the thumbnail readme's "Caption space". **If a
  thumbnail comes back with a bar or a seam, check the `Prompts` rows for a reintroduced
  reserved-space instruction before looking at the workflow.**
- **Diagnosing "it ignored my moods":** the `Resolve Vibes` node emits a `moodSource`
  field on every run. `picked` means his chosen moods were used; `default-neutral`
  means the field was empty or nothing matched and `Neutral` was used for all four
  (since 2026-10-22); `fallback-all-moods` means the `Neutral` row itself had no
  reference photo. (`forced-neutral-read` was removed 2026-10-28, when Reads
  gained a selectable expression.) A mood typo, or a renamed
  library row, produces `default-neutral` — quietly, with a successful-looking run.
  Confirmed working 2026-08-11 (exec #1752, a `Chat`): two picked moods cycled ABAB
  across the four options.
- **Next:** a human sets one `Thumbnails` row `Status = Selected`.

**Path 2 — Select.**
- **Fires:** a one-minute poll takes the oldest `Thumbnails` row in the
  `Ready for 1X1 & 9X16 Thumbnails *J*` view, **one per run**, and claims it with
  `Workflow Lock = "thumbnail-pick <now>"` before doing anything else. (The view was renamed
  `Selected` → `Ready for 1X1 & 9X16 Thumbnails *J*` on 2026-08-20. It filters
  `Status = Selected` and requires `Workflow Lock is empty`, **no type filter** — the name
  describes only one of the three things it fires.)
- **Preconditions checklist:**
  - [ ] One `Thumbnails` row for the episode has `Status = Selected`.
- **Does, for every episode type:** marks the other options `Rejected` and unlinks them,
  moves the episode to `Artwork in Progress`, and confirms on Telegram. The chosen row
  stays `Selected` while the missing ratios render, held by its lock; when they finish
  (or immediately when there is nothing to revert) the row becomes `Awaiting Manual
  Captioning`, its lock clears, and a "Ready to caption" message asks for the captions to
  be uploaded. `Final` and `Artwork Ready` are no longer written by this path.
- **Does, only for enabled ratios:** generates and posts back the chosen image's missing
  1:1 and/or 9:16, but only the ratios whose `Generate 1x1` / `Generate 9x16` boxes are
  checked in `Artwork Settings` for that type (2026-10-06; e.g. `Chat`/`Roundtable` now 1:1
  only, `Clip` neither, `Take` both). The Telegram confirmation states what is happening
  (or that none are generated for the type), so read it rather than assuming a failure.
- **If asked "why does this Clip have no 9:16?"** — by design, not a bug. Say that
  Clips deliberately reuse the parent episode's square and vertical artwork. Do **not**
  propose re-picking the thumbnail or editing the trigger view to fix it. If Jonny really
  wants those versions for one Clip, the route is a **Path 3 revision** on the `Final`
  row with `Revision Targets` set to `1x1` / `9x16` — that path is manual and has no type
  gate, so it will run.
- **Next:** Path 4 (Captions Done), then publishing (see below), or an optional revision (Path 3).

**Path 4 — Captions Done (added 2026-12-23).**
- **Fires:** a one-minute poll takes the oldest `Thumbnails` row in the `Captioned` view
  (`Status = Captions Done`, `Workflow Lock is empty`, episode linked), **one per run**,
  and claims it with `Workflow Lock = "captions <now>"`.
- **Preconditions checklist:**
  - [ ] One `Thumbnails` row for the episode has `Status = Captions Done`.
  - [ ] Every ratio the type is entitled to has an image: `16x9` always, `1x1` when
        `Generate 1x1` is ticked, `9x16` when `Generate 9x16` is ticked (from `Artwork
        Settings` for the type).
- **Does, when complete:** sets the row `Final` and clears its lock, sets the episode
  `Artwork Ready`, and posts `✅ Captions confirmed`.
- **Does, when a ratio is missing:** sets the row back to `Awaiting Manual Captioning`,
  clears the lock, and posts `🟡 Captions not finished` naming the missing ratio(s), asking
  for the upload and `Captions Done` again. Nothing is set to `Artwork Ready` while a ratio
  is missing.
- **Next:** publishing (see below), or an optional revision (Path 3).

**Path 3 — Revision (briefed, in-place, targeted).**
- **Fires:** a one-minute poll takes the oldest row in the `Revision Requested` view
  (`Status = Revising` and `Workflow Lock is empty`), **one per run**, and claims it with
  `Workflow Lock = "thumbnail-revision <now>"` before doing anything else.
- **What it's for:** re-doing the picked artwork with a written instruction, for one
  or more aspect ratios, without regenerating the 4 options or re-picking. Example:
  "make the background more red and lose the laptop, just the 9x16."
- **How to request it** (this is the recipe when someone asks you to revise / re-do
  / re-create / change an episode's artwork):
  1. Find the episode's chosen thumbnail: the `Thumbnails` row linked to that
     episode whose `Status = Final`. (There is normally exactly one.)
  2. Propose ONE write to that row, setting only:
     - `Revision Brief` = the user's requested change, verbatim and complete.
     - `Revision Targets` = the aspect ratios they named, each one of `16x9`,
       `1x1`, `9x16`. If they name none, use all three.
     - `Status` = `Revising`.
- **Preconditions checklist:**
  - [ ] The episode is already `Artwork Ready` (artwork has been picked; a `Final`
        thumbnail row exists). If not, the artwork hasn't been selected yet — say so
        instead of writing.
  - [ ] `Revision Brief` is non-empty and at least one valid `Revision Target` is set.
- **Does:** re-generates **only** the named aspect ratios from the brief, editing
  each ratio's current image in place, overwrites them on the same row, sends the
  new artwork back to the group, then resets the row to `Final` (clearing the brief
  and targets). No forced cascade: it changes only what was named; revising the
  `16x9` alone leaves the 1:1/9:16 as they were (with a heads-up note).
- **Next:** publishing, or another revision.

### 4b. Publish Readiness Nudge
- **Workflow:** `BA - Publish Readiness View Entered > Telegram Checklist`
  (`RATBwwfOlRDPDHeN`), **ACTIVE**.
- **Fires:** once a minute, on any change to an episode sitting in the `Publish Readiness Nudge`
  view (`viwcMtlZm687luVei`). It is a `Last Modified Time` poller, not a true "entered the
  view" trigger, so a later write to the same row re-fires it.
- **Preconditions checklist (Episode) - this IS the view filter, spelled out:**
  - [ ] The row is in `viwcMtlZm687luVei`.
  - [ ] `Status` is **none of** `Ready to Publish`, `Scheduled to Publish`,
        `Publishing Failed`, `Partially Published`, `Published`, `Suspended` (added
        2026-11-12; it must sit in an AND group, or the exclusion does nothing).
  - [ ] Any other conditions the view already carried still hold. Read them in the Airtable UI:
        the API cannot return view filters.
- **Does:** posts a Telegram checklist of what the publisher needs (Title, Summary, Chapters,
  thumbnail caption, 1:1 artwork, video, release date) and repeats that the `Ready to Publish`
  flip stays manual. It changes nothing.
- **Quiet once handed over, in two layers:** since 2026-11-12 the view excludes the seven
  statuses above, and `Build Checklist` repeats the same list in code so a filter edit cannot
  bring the noise back. Without either layer the scheduler's and publisher's own status writes
  re-sent the checklist, in one case 36 seconds after the "Fountain episode published"
  message. A new "done" status must be added in both places.
- **Next:** a human sets `Status = Ready to Publish` (stage 5).

### 4c. Social posts (after approval, no status change)
- **Workflows:** `BA - Episode Approved > Social Posts Drafted` (`ntXHSW3AbNntnaj0`, **ACTIVE**), `BA - Social Post Selected > X Publication Linked` (`6m5s6x2sYMWJRz1s`, **ACTIVE**), `BA - Social Post Revising > Four Redrafted` (`G4GoqVPpUMJWoEmM`, **ACTIVE**).
- **Fires:** `Every Minute` schedule trigger + Airtable search on the `Ready for Social Posts` view (`viw7OScgqnRQdCLJz`) on Episodes, up to 20 rows, oldest first; the code keeps the oldest eligible episode. The view is two AND groups joined by OR. The X group: `Status` in (`Approved`, `Awaiting Thumbnail Pick`, `Awaiting Manual Artwork`, `Artwork Ready`), `Type` is not `Audionauts`, `Summary` not empty, `Social Posts` empty, `Title` not empty, `Workflow Lock` empty. The Audionauts group: `Status = AI Analysis Complete`, `Type = Audionauts`, `Transcript` not empty, `Social Posts` empty, `Title` not empty, `Workflow Lock` empty (stage 4e). Do not explain it as `Status = Approved`: artwork moves that status on within seconds, so the real gate is the empty link. It takes **one episode per run**.
- **Preconditions checklist (Episode):**
  - [ ] `Title` is set and is not the placeholder `[Clip]`
  - [ ] `Summary` is non-empty
  - [ ] `Social Posts` is empty
  - [ ] `Status` is one of the five values above
  - [ ] (`Thumbnail Caption` and `Chapters` are used when present, but are not gates)
- **Claim:** the X draft claims the episode with `Workflow Lock = "x-social <now>"` before the model calls and clears it after the four rows are written. A failure leaves the lock and sends `Build X Failure` to the group. The view must require `Workflow Lock is empty` in the X group.
- **Does (draft):** creates the episode's `BA-xxxx - X` row first if it does not exist (`Platform = X`, `Status = Pending`, no copy), then fetches the `Social Post` prompt from the `Prompts` table, writes four options from the episode's `Title`, `Type`, `Summary`, `Thumbnail Caption`, `Chapters` and guest, runs the `Social Post Editor` prompt as a second anti-slop pass, validates them, writes four `Social Posts` rows (`Status = Proposed`, `Round = 1`) and posts one "Social posts ready" message to the group.
- **No transcript.** The writer and editor are not given it. It caused two failures on 2026-11-16: a Gary North book attribution became the subject of all four posts, and a "punchier" run produced four narrow single-topic posts, one of which invented a position the host never took. The summary is the through-line, the chapters are the arc, the thumbnail caption is the packaged hook.
- **The shape:** `P1` a poignant question or statement; `P2` relate it to the listener and the stakes; `P3` a direct reference to the content and what to expect; `CTA` a separate short line. See `n8n_workflow_readmes/Social Posts.md` for the full house pattern from the ten recent posts.
- **Breadth:** every option must be about the whole episode's theme, not one example, chapter, comment or statistic. Each option must include one concrete detail from the summary or chapters to keep it specific. The editor checks both.
- **Accuracy:** no invented opinions or actions. No "gave up", "stopped", "admitted", "decided" or "realised" unless the supplied fields say so. No naming a book, author, article, show, company or person the fields do not name.
- **Length:** `Copy` is the body, capped at **280 characters**. `CTA` is a separate field, max 120, and is not part of the 280 count. `Characters` counts the body only. Every message shows `Body N / 280 · CTA M`. The link is appended when the post is sent and is outside both counts.
- **The four options are different, not paraphrases:** a curious question, a blunt or contrarian statement, a personal story or confession, and a shared-frustration "you" observation. The `Angle` label names the approach.
- **Picking one:** reply `option 2` (or `2`, `the second one`) to the message, or set that `Social Posts` row to `Selected`. To use specific wording, reply `custom: your exact post`; add a separate `CTA:` line if needed. The assistant proposes replacing the proposed Option 1 row with that exact body, then marks it `Selected`. The selection workflow rejects the other three and writes the body, plus a blank line and the CTA when one exists, to `Post Copy` on the episode's `BA-xxxx - X` row in `Publications`, plus a `Social Post` link. With no CTA it writes the body alone; an empty CTA is valid (2026-12-01). It does not change the Episode `Status`.
- **CTA is optional.** A custom post with no CTA is valid; the selection workflow publishes the body alone. Never tell the user a CTA is required, and never refuse a re-trigger because of it. To re-fire a `Selected` row, a real change is needed: adding a CTA is one option, and moving `Status` to `Proposed` and back to `Selected` is another.
- **A repeated pick is deduped (2026-12-01):** `Pick Selected` remembers `rowId:round:option` in workflow static data and ignores the same key for 5 minutes; `Remember Selection` records it after the Telegram message is sent. This stopped the 2026-11-27 double "Social post picked" message. A new round or option is never blocked.
- **Revising:** reply `revise: broader, no narrow examples, no 'matters'` (or set `Revision Brief` on the `Option = 1` row and `Status = Revising`). The revision workflow rewrites all four rows in place, increments `Round`, clears the brief and posts the new options. The brief changes tone, angle and length, not the subject. It refuses if a row is already `Selected`; clear the selection first.
- **The assistant's rules:** proposing `Status = Selected` on a `Proposed` row is the pick; proposing `Revision Brief` + `Status = Revising` on the `Option = 1` row is the redraft. It never writes `Copy`, `CTA`, `Angle` or `Characters`, and never touches the Publication row itself.
- **Model:** `google/gemini-3.7-flash` via OpenRouter for both writer and editor. It beat `openai/gpt-6-astra` on breadth and variety in the 2026-11-16 comparison and is about 20x cheaper.
- **⚠️ X publication:** `Publications.Platform` contains `X`. The draft workflow creates `<BA-xxxx> - X` with `Status = Pending` and no copy. The selection workflow updates it with `Post Copy` = body, plus a blank line and CTA when one exists, and a `Social Post` link. With no CTA it writes the body alone. The full selection path was tested live on 2026-11-16.
- **Not yet exercised end to end:** the assistant's `option N` / `revise:` replies. The view trigger, drafting, revision and X selection paths have all been run live or pinned.
- **Next:** publishing (stage 5), or an artwork revision. The social post and the artwork are independent.

### 4d. X post readiness (after approval, no status change)
- **Workflow:** `BA - Schedule Every 2h > X Post Readiness` (`ybngTJAUMqJaDwbB`, **ACTIVE**).
- **Triggers:** Airtable Trigger on the `X Copy Needed` (`viwCZGBwut56NnNgY`) and `X Link Needed` (`viwWvqDJ0iG5BaSK7`) views on `Publications`, `Last Modified Time`. Plus a 2-hour schedule that reads the same two views for repeats and for stage changes that do not move the publication row's timestamp.
- **What it reads:** the two views, plus the `Episode Status`, `Episode Title` and `Episode Social Posts` lookups and `Post Copy`, `URL`, `Last Nudged At`.
- **Copy nudge:** no `Post Copy`, `Episode Social Posts` non-empty, `Episode Status` in `Approved`, `Awaiting Thumbnail Pick`, `Artwork Ready`, `Ready to Publish`, `Scheduled to Publish` or `Published`. In `Approved` / `Awaiting Thumbnail Pick` the X row must be at least 2 hours old and the repeat is every 48 hours; later stages repeat every 12 hours. Until a post is chosen or the X row is set `Skipped`.
- **Link nudge:** `Post Copy` present, `URL` empty, `Episode Status = Published`. Repeats every 24 hours until the link is stored or the row is set `Skipped`.
- **It is a reminder, not a gate.** It never blocks or changes the podcast publish. The checks live on the X publication row, not on the episode, so each platform can have its own criteria. It stays quiet between 21:00 and 08:00 America/New_York.
- **Reply handling:** `resend social posts` makes the assistant list the four options again; an X URL makes it propose `URL`, `Published At = today`, `Status = Published`; `skip X` proposes `Status = Skipped`.
- **Verified:** view trigger `27343` fired on `BA-KXqegO - X` and sent the copy nudge; schedule path `27349` read both views and sent for `BA-nxzPcz`; link nudge `26866` sent and `26871` stopped after `URL` + `Status = Published`. See `n8n_workflow_readmes/BA - Schedule Every 2h > X Post Readiness.md`.

### 4e. Audionauts copy (Keet + Telegram, no status change)
- **Workflows:** `BA - Audionauts Transcript Ready > Keet and Telegram Post Drafted` (`jDEHmj4d0R4PPsiN`, **ACTIVE**), `BA - Audionauts Post Selected > Keet and Telegram Linked` (`e8tczdCg5MB0RSVP`, **ACTIVE**), `BA - Audionauts Post Revising > Redrafted` (`aRwDA0qtQnjXR0sr`, **ACTIVE**).
- **Fires:** every minute, then a search of the same `Ready for Social Posts` view (`viw7OScgqnRQdCLJz`), up to 20 rows, oldest first. `Pick Clip` takes the oldest row with `Type = Audionauts`, `Status = AI Analysis Complete`, `Transcript` not empty, `Social Posts` empty, `Workflow Lock` empty and `Title` not empty. The view must include `AI Analysis Complete` in its Status filter and `Workflow Lock is empty` (both added by hand on 2026-11-23). One clip per run. `AI Analysis Complete` is what the transcription workflow writes for an Audionauts clip, so the copy is ready before the clip is sent out.
- **Shared view, no starvation:** the X draft skips `Type = Audionauts` and processes its oldest eligible row; this flow scans the batch for its own. A row belonging to one flow never blocks the other.
- **Does (draft):** claims the clip by writing `Workflow Lock = "audionauts-post <now>"`, reads the parent episode named in `Associated Episode` for the real title and guest names, then drafts **one** rundown under 1000 characters from the clip transcript, using the `Audionauts Post` prompt plus the shared `Social Post Humanizer` rules. It writes one `Social Posts` row with `Platform = Keet + Telegram`, `Status = Proposed`, `Option = 1`, sets `Status = Audionauts Post Ready`, clears the lock, and posts "Audionauts post ready" to the group.
- **Picking one:** reply `option 1` (or set that row to `Selected`). The selection workflow creates or updates `BA-xxxx - Keet` and `BA-xxxx - Telegram` in `Publications`, both `Status = Pending` and both with the same `Post Copy`. Nothing is posted to either platform: Keet has no API and Telegram is manual.
- **Revising:** reply `revise: shorter, lead with the spam question`. The row is rewritten in place and `Round` increments. There is one option, not four.
- **Failure:** a failure after the claim leaves the lock on the clip and sends the reason to Telegram once, so the run cannot repeat every minute. Clear `Workflow Lock` on the Episode to retry. A transient upstream failure (5xx, 429, DNS, network) **before** the claim is different: nothing was written and the row is still unlocked, so it is logged to the Ops Log as `Skipped` and sends no message; the next poll retries. The status stays at `AI Analysis Complete` unless the failure was at the final status write.
- **Tested on a temporary clip on 2026-11-23:** draft 558 characters, both publication rows created, revision to `Round 2` at 450 characters. **The claim/lock path ran live on `BA-LZ1KhJ` on 2026-11-24:** it is `Audionauts Post Ready`, the lock is clear, and one `Keet + Telegram` row exists. **Not yet exercised:** the assistant's `option 1` / `revise:` replies for one of these rows.
- **Never call it an X post.** It is the Audionauts group copy, sent to Keet and Telegram.

### 5. Publishing (Fountain)
- **Was:** `Airtable - View to Published` (`7O9z3UwcUOkHjAC2`) polled the ready view
  `viwDfPHHKrgggdw20` and set `Status = Ready to Publish`. **Archived 2026-09-29.**
- **Now:** three workflows own this gate (all created/updated 2026-09-30, live 2026-10-01):
  - **Publisher** — `BA - Ready for Publishing View Entered > Fountain Scheduled`
    (`LTmRVKn9TWJd6Gtk`), **ACTIVE**. Watches the ready view, claims the episode with
    `Workflow Lock`, uploads the video and the square (1x1) artwork to Fountain, PATCHes the
    item, then schedules it and clears the lock.
  - **Reconciler** — `BA - Schedule Every 15m > Fountain Publication Reconciled`
    (`pvCPy320OjawDkSu`), **INACTIVE as of 2026-10-01**. Marks the Episode `Published` once
    Fountain actually publishes.
  - **Content sync** — `BA - Schedule Every 15m > Publication Content Synced`
    (`WMZ0Zpin1Stn9uF1`), **ACTIVE**. Finds later Airtable edits (Title, description, 1x1
    artwork, and the release date) that the already scheduled/published item does not have,
    and proposes them: nothing is pushed until `Sync Approved` is ticked. An approved apply
    claims the Publication with `Workflow Lock = "content-sync <now>"`; the shared
    `Apply Fountain Sync` clears it at `Finish Sync` and sets `Synced`.
  See the three readmes for the flow.
- **Description delivery (fixed 2026-11-13).** The publisher builds the description in
  `Build Fountain Content`, but `Validate Fountain Media` used to rebuild its payload from
  `Build Fountain Plan`, which is the earlier copy without a description. The item PATCH
  therefore contained no `description` at all, while the stored `Content Fingerprint` still
  matched, so the content sync saw nothing to change. Found on `BA-HRwIMb`, whose scheduled
  item had no description; the live item was repaired from its `Formatted Description` and
  the publisher now carries the description through. If an episode's Fountain description is
  empty, read `Formatted Description` on its `Publications` row first.
- **Preconditions checklist (Episode) — this IS the ready view filter, spelled out:**
  - [ ] `Title` is not empty
  - [ ] `Frame.io URL` is not empty
  - [ ] `Summary` is not empty
  - [ ] `Chapters` is not empty
  - [ ] `Thumbnails` is not empty
  - [ ] `Type` is **not** `Clip` and **not** `Audionauts` (added 2026-10-07)
  - [ ] `1x1 Thumbnail Count` is **greater than 0** (added 2026-10-07)
  - [ ] `Status` is `Ready to Publish`
  - [ ] `Workflow Lock` is empty (no other run owns the row)
  - [ ] `Release Date` is **on or after `today`** (relative filter, America/New_York)
- **The `Release Date` filter is relative**, so an episode whose date passes while it sits
  in the view drops out and is not picked up. That is deliberate: it keeps a past-dated
  episode from triggering the publisher, which would otherwise fail the preflight with
  "Fountain schedule time must be in the future".
- **The 1x1 guard is a helper rollup:** `1x1 Thumbnail Count` (`fldL2ttmgchk8y40J`) counts non-empty `1x1` attachments across the linked `Thumbnails` rows (`COUNTA(values)`); it is `0` when no linked row has a 1x1. The workflow reads only the **first** linked row, so on a rare multi-row episode the filter and the workflow can disagree.
- **Retry after a failure:** a failure sets the Episode to `Publishing Failed` and the
  Fountain `Publications` row to `Failed`, with a Telegram message carrying the reason and
  the execution id. To retry, fix the problem, clear `Workflow Lock`, and set the episode back to `Ready to Publish`
  (the guard accepts a `Failed`/`Needs Attention` Publication, so nothing else needs
  resetting).
- **`Published` is set by the reconciler**, which is ACTIVE as of 2026-10-29. After a
  successful publisher run the Episode sits at `Scheduled to Publish`; every 15 minutes the
  reconciler asks Fountain whether the item is live and, if so, flips the episode to
  `Published` and fills `Published At` and `URL` on the `Publications` row. It also carries
  the per-channel fan-out result: `Published` when every channel is done, `Partially
  Published` when some are. If an episode is stuck at `Scheduled to Publish` past its slot,
  read the `Publications` row before answering.

#### If someone asks you to publish / upload / schedule an episode
Requests to publish are often mistaken for something the assistant cannot do, so follow
this exactly.

- **This bot never writes to Fountain.** Its only Fountain access is the read-only item
  look-up, which cannot change anything, so it must never claim or imply it can publish
  there. Publishing is **one Airtable write on the Episode**, and the automation
  does the upload. **Never answer "I can't publish to Fountain" / "upload it yourself" —
  that is the wrong answer.** The right answer is the status flip plus what will happen
  next.
- **The recipe:**
  1. Read the episode. Confirm `Status` and `Release Date`.
  2. Walk the preconditions checklist above and **name anything missing** instead of
     proposing a write that will silently never fire.
  3. Propose ONE PATCH on the Episodes record setting `Status = Ready to Publish`, plus
     `Release Date` in the same write if it is empty or already past. Use a real future
     date and say which one you used.
  4. In the summary, say what happens next: the publisher picks it up **within about a
     minute**, claims it with `Workflow Lock` (leaving `Status` at `Ready to Publish`), uploads the video from `Frame.io URL` (the smallest
     1080p copy Frame.io holds for that file, else the smallest 720p, else the original
     when its dimensions cannot be read) and the **1x1** artwork, and **schedules** the
     Fountain item. So the link must point at the cut that should be published, not at a
     proxy. The episode does not need to pass through
     `Approved` or any other status first; this flip is the whole trigger. A release dated
     **today** is scheduled **one hour from the moment the run happens**; a **future** date
     uses that date at the `Publishing Settings` `Default Publish Time` (**06:00**,
     `America/New_York`).
- **There is no draft-only mode, and nothing goes live immediately.** The publisher creates
  a Fountain draft, uploads into it, and schedules it in the same run; the "draft" state is
  internal and lasts seconds. So if someone says "upload it to Fountain as a draft", correct
  the premise plainly: it will be uploaded **and scheduled** for the release date, not left
  as a draft. If they want it held back, the lever is the `Release Date`, not a draft.
- **The publish time is not per episode.** A future `Release Date` uses the
  `Publishing Settings` row's `Default Publish Time` (**06:00**, `America/New_York`); a
  `Release Date` of **today** is scheduled **one hour from the run**. To change the time of
  day for future releases, edit the settings row, not the episode. (Changed 2026-10-29: a
  same-day release used to fail with "Fountain schedule time must be in the future", because
  06:00 had already passed.)
- **Ignoring a proposal ("adopt what's on Fountain", 2026-10-30).** If Jonny says the change was already made on Fountain, or that he does not want it, set the Fountain Publication row's `Sync Status` to `Adopt Requested` and clear `Sync Approved`. The next 15-minute tick records what Airtable would currently send as the new baseline (`Content Fingerprint`, `Frame.io File ID`), clears `Sync Changes`, marks the row `Synced`, and replies once. Nothing is sent to Fountain. Future changes will still be offered normally. Never set `Adopt Requested` when he actually wants the change applied; that is `Sync Approved`.
- **Live items are never re-scheduled.** If the Publication is already `Published`, the sync ignores release-date differences, because re-scheduling something that is live makes no sense.
- **Fountain is the source of truth for status (2026-11-06).** You have a read-only Fountain tool. For any question about whether an episode is live, what state its item is in, when it is scheduled, or what media it holds, read the Fountain item itself (feed id from `Publishing Settings`, item id from `Platform Item ID` on the `Publications` row). The `Publications` row lags and has been hours out of date; never claim an episode is not live without checking. If the two disagree, say so plainly and trust Fountain.
- **Hand-edited descriptions are protected (2026-11-06).** Before the sync sends title/description to Fountain it reads the live item and compares it with `Formatted Description`, the exact text we last sent. If they differ, someone edited the description on Fountain by hand, so the sync leaves the text alone, applies the other changes, keeps the stored record of what we last sent, and says so in its message. Charlie fixes the description on Fountain by hand; those fixes are now safe from being overwritten by an unrelated sync.
- **The approval gate (2026-10-30, tightened 2026-12-03).** The content sync no longer changes Fountain on its own. Every 15 minutes it compares four things and, if any differ, it posts ONE Telegram message headed "Fountain needs updating" listing the changed items with ticks, writes `Sync Status = Awaiting Approval`, stores the same list in `Sync Changes`, and stores a hash of that exact proposal in `Approved Fingerprint`. Nothing is sent until the Publication row's `Sync Approved` is ticked. **If Jonny replies "approve sync"** for an episode, tick `Sync Approved` on that episode's Fountain Publication row; if several are pending, ask which one. The next tick recomputes the hash and only acts if it still matches what was proposed; a proposal that a newer change has superseded clears `Sync Approved` and re-asks, so an approval can never be applied to a cut that changed afterwards. After a successful run it clears `Sync Approved` and `Sync Changes`, sets `Sync Status = Synced` and updates the baselines (`Content Fingerprint`, `Frame.io File ID`, `Scheduled For`).
- **What each change means.** `title and description` and `1x1 artwork` are content edits. `video file` means the episode's `Frame.io URL` now points at a different file than the one Fountain holds (`Publications.Frame.io File ID`), and applying it re-uploads the video (a 4.84 GB master takes about 80 minutes) and swaps `video_default_id`. `release date` means the Episode's `Release Date` day no longer matches the day the Fountain item is scheduled for; applying it re-schedules the item (today = now + 1 hour, otherwise the date at `Default Publish Time`).
- **Fountain and audio.** Fountain gives a new video its extracted audio only when the item's audio slot is empty, so attaching a video on its own to an episode that already has audio leaves the old track. The video swap therefore clears the audio in the same request (`audio_default_id: null` together with the new `video_default_id`), which is the only supported way to replace both: two separate requests fail on a published item, because it cannot be left without audio. Nothing needs republishing afterwards; the episode page and the RSS feed update as soon as that request lands. Check the item's `audio_default` URL after a video sync: it should contain the new upload id.
- **Fountain file names.** Every upload we start keeps the Frame.io filename of the file it came from, so a file in Fountain can be matched back to the exact Frame.io file, including after a re-cut has been swapped on Frame.io. Fountain exposes no metadata for an upload (size, resolution, duration, checksum), and a name cannot be changed after the upload starts.
- **Changing the date or the episode's details after it has been scheduled:**
  - Title, description and 1x1 artwork edits **do** reach the already-scheduled item, but only
    through the approval gate above: the next 15-minute check proposes them and nothing moves
    until `Sync Approved` is ticked. Never call it automatic.
  - **The schedule time does too**, since 2026-10-30. Editing `Release Date` on an
    already-scheduled episode produces a "Fountain needs updating" message; once `Sync Approved`
    is ticked the sync re-schedules the item. Before that tick nothing moves.
  - **Answering "will my change sync, and when?"** Read the Fountain Publication row. If
    `Sync Status = Awaiting Approval`, `Sync Changes` names exactly what is waiting (blank on
    rows proposed before 2026-12-03). Then compare the `Thumbnails` row's `Last Modified Time`
    with the Publication row's: a thumbnail newer than the row means that change has not been
    picked up yet, and the next check (every 15 minutes) will propose it. A change made just
    after a check waits almost the full 15 minutes; that is normal, not a failure, and not
    something to work around by hand.
- **Nothing is uploaded until the flip.** An episode at `Artwork Ready` with a full
  `Release Date` will sit there indefinitely; no timer, no nudge.
- **Success:** Episode `Scheduled to Publish`, Publication `Scheduled`, Telegram confirmation.
- **Failure:** Episode `Publishing Failed`, Publication `Failed`, Telegram with the reason
  and execution id. Read the `Publications` row's `Error`, fix it, then set the episode back
  to `Ready to Publish`.
- **X (and Keet/Telegram) are separate rows, not part of this publisher.** Stage 4c creates `BA-xxxx - X` with `Status = Pending` when the social posts are drafted, and fills `Post Copy` when one is chosen. Stage 4e does the same for an Audionauts clip's `Keet` and `Telegram` rows. Nothing posts to any of them yet; the per-channel fan-out is still Phase 3. Stage 4d nudges for the X copy before publish and for the link after publish. The podcast publish never waits on any of them.
- **Still being built out:** the per-channel fan-out beyond Fountain (Phase 3 in the Build
  Status). The content sync is already platform-neutral — it routes each `Publications` row
  by `Platform` — so new channels plug in as adapters.

### 6. n8n GitHub Backups
- **Fires:** daily at **3am**. Infra only. Backs up every workflow's JSON to a
  private GitHub repo. No episode involvement.

### 7. Workflow Failed > Telegram Alert
- **Fires:** whenever any workflow that names it as its error handler fails.
- **Does:** posts the failure (workflow, node, error, execution link) to the group
  and logs it to an Ops Log table. No episode involvement.
- **Quiet for noise:** a transient DNS blip on a poller, or a Telegram rate limit
  (`Too Many Requests` / 429), is written to the Ops Log only. Alerting about a
  throttled group would only add messages to the throttled group.
- **AI provider failures read plainly (2026-12-01):** an `Airtable Agent` failure in
  `BA: Telegram Airtable Assistant` that matches Forbidden / Payment required / 401 / 402 / 403 /
  credit / quota is titled "The AI helper could not answer", says nothing was changed and points at
  `reply /log <what happened>`, and marks the Ops Log Event `(AI helper unavailable)`. The HTTP
  line is suppressed for that case.
- **The upstream reason is kept (2026-12-01):** `Detail` now includes `Response: ...` from
  `err.response.body` / `err.context.data`, and non-assistant alerts show a short `Reason:` line.
  This is what exposes Telegram's real 400 reason instead of "Bad request".
- **Throttles an upstream 5xx burst:** a shared service returning 5xx fails every
  poller at once. The first failure alerts, later ones are logged but not sent, and
  the alert can repeat at most once every 15 minutes. Every row carries a `Detail`
  field with the failed node, HTTP code, error and execution, so the assistant can
  answer "what happened" from the log. On 2026-11-27 a seven-minute Airtable incident
  produced 84 failures and 84 messages; this rule exists so that is one or two next time.
- **Explains harmless noise:** if n8n's own regex safety check times out before a
  workflow starts (so no step ran), the alert says `harmless, nothing to fix` and
  that a scheduled workflow will try again on its next run. Nothing for anyone to
  clean up.

### 8. Public API (client access, not a pipeline stage)
- **What it is:** a token-authenticated, **read-only** webhook (`POST /webhook/api`) that lets an external client read the Episodes table only. It never writes and cannot reach another table. It is not part of the production pipeline; it exists so a third party can read episode data without ever seeing our credentials.
- **Fires:** an HTTP POST from the client with their bearer token in the `Authorization` header.
- **Does:** checks the token against the `api_tokens` n8n Data Table (`revoked = false`), then serves either `list_episodes` (a page of up to 100, with optional `filterByFormula` / `fields`) or `get_episode` (by `BA-xxxx` or `rec...` id), returning JSON.
- **Errors:** 401 for a missing/wrong/revoked token; 400 for an unknown action or an invalid query (a plain `{ error, detail }`, never a crash).
- **Guardrail:** if someone asks how a client gets episode data, this is the answer. The client never sees the Airtable PAT. Tokens are minted/revoked with `scripts/deploy/tokens/issue.sh` / `revoke.sh`. Client-facing doc: `setup/Public API - client guide.md`.

### 9. Guest Intake (Airtable form + host brief email)
- **What it is:** the way a guest lands on an episode without a manual link. A `Chat`
  guest fills an Airtable form, and the submission creates or links their `Guests`
  record. The intake itself is Airtable-native: a form, a formula field, and one base
  automation. A small n8n workflow then emails the host the interview answers.
- **The form:** one form on the `Guest Intake` table (`New Guest Intake`). It collects the
  guest's contact details, bio, headshot, links, socials, and interview prep (talking
  points, unpopular opinion, most / least bullish, questions to avoid, asset release).
- **Per-episode link:** `Episodes.Guest Form URL` is a **formula** field. For
  `Type = Chat` it returns
  `https://airtable.com/app8Xw9Tq0XLjhmp9/pag6KbMDWAgI60KeR/form?prefill_Episode=<recordId>&hide_Episode=true`
  and is blank for every other type. Because it is computed from the episode's own record
  ID, every Chat episode has its own link the moment it exists, with nothing to run and
  nothing to keep in sync. **This is what to send a guest.** The episode is attached
  invisibly, so their answers land on the right episode.
- **On submission:** the base automation `Guest Intake > create or link Guest` fires on
  the new `Guest Intake` row. It matches an existing `Guests` row by email, falling back
  to an exact name match, and otherwise creates a new guest. It copies the submitted
  details onto the guest, links the guest to the episode on both sides (merging, so a
  returning guest keeps their past episodes and a multi-guest Chat keeps every guest), and
  writes `Matched Guest` + `Status` back on the intake row.
- **Host brief email (n8n):** `BA - Guest Intake Submitted > Host Brief Emailed`
  (`HTzyHw7Kz8VE1CTw`, ACTIVE 2026-11-06; sends to `guy@bitcoinaudible.com`). Every five
  minutes it reads the `Ready for Host Brief` view (`viw62a1wBDn39NzDe`) and filters rows
  where `Host Brief Sent At` is empty. It builds a short AI-written brief with Gemini 2.5
  Flash via **OpenRouter** (one headline plus 6-8 bullets), adds the guest's `Questions to
  Avoid` answer verbatim, emails it through AgentMail (`pod21@agentmail.to`), then stamps
  `Host Brief Sent At` and `Host Brief Message ID`. The email carries the guest's angle,
  talking points, the avoid list and contact details, with no Airtable links, no headshot
  attachment and no long-form answers; it is meant to be a one-minute read. A failed AI
  call or send leaves the stamp empty, so the row stays in the view and the next run
  retries it. The two Airtable reads retry three times, ten seconds apart, so a transient
  DNS failure on the n8n host no longer fails the run.
- **Why it matters to the pipeline:** a `Chat` episode needs a guest on `Guests` before
  artwork will run (see the artwork precondition in stage 4). This flow is how that link
  gets made automatically, and the host brief email is how the guest's interview prep
  actually reaches the host. Without the guest link, a guest-less `Chat` waits out of the
  artwork view forever, with no error. The intake flow does **not** advance episode
  `Status`; it is a side input, so it can be used at any point before artwork.
- **Caveats:**
  - Every submission is a new `Guest Intake` row (there is no de-duplication there), so a
    repeat submission stacks a second row for the same episode and person. The guest
    record itself is reused, not duplicated, and its details are refreshed with the newer
    answers. The host brief email also sends again for the new row, which is deliberate
    for now: the newer answers may differ.
  - Matching is email first, then exact name. A guest who changes both their email and
    their name creates a duplicate guest. Two different people who share the same full
    name are treated as one.
  - An anonymous submission with no name and no email can never match, so it always
    creates a new guest.
- **Readmes:** `n8n_workflow_readmes/Guest Intake Form.md` (the form and guest linking)
  and `n8n_workflow_readmes/BA - Guest Intake Submitted > Host Brief Emailed.md` (the
  email).

---

## Known problems and recent fixes (as of 2026-12-01)

When someone reports something broken, check here first — it may already be known.
The bug log is the **Automation Upgrades** table (base `appwcz1Bux9YLcZYm`, table
`tblja27Lsn7qXJfZM`); read it to answer "what's currently broken?" and add to it when
something new is reported. If the assistant itself is failing, reply `/log <text>` so the
report is captured without the model.

- **Artwork trigger view had its lock filter backwards (fixed 2026-11-29).** `Ready for 16X9 Thumbnail`
  required `Workflow Lock is not empty`, so no unclaimed row could enter and artwork silently stopped for
  `BA-5COOvM` for two days. It is `Workflow Lock is empty` now, and the other trigger views were checked.
  If artwork appears stuck again, check the view filter before the record: a workflow polling an empty
  view succeeds and looks healthy.
- **Assistant bug logging and approvals (fixed 2026-12-01, not yet confirmed by a real message).**
  Charlie's 2026-11-29 reports were lost because a real line break inside the long `Description` /
  `Context` JSON made the write envelope unparseable, and the bot answered "came out malformed".
  `Parse Agent Decision` now escapes control characters and retries the model once; `/log <text>`
  writes a `New` bug row without the model. Later that day the new branches broke the paired-item
  lookup, so every approval and answer sent Telegram `400 chat_id is empty`; the three nodes now use
  `.first()`. Also, `WRITE RULES` now says every link field takes a `rec...` id in an array, after the
  bot proposed `"Associated Episode": "BA-5COOvM"`.
- **Metadata could overwrite a newer status (fixed 2026-12-01).** A long metadata run finishing after the
  bot or a human set `Approved` used to write `AI Analysis Complete` over it, which re-admitted the episode
  to the artwork view and could send the options twice. The run now re-reads before its final write: if
  the status moved on, it saves the metadata fields and releases the lock without touching `Status`, and
  says so in the group. The Frame.io upload guard also requires an empty lock.
- **Weekly Research & Shortlisting is off and broken (open, 2026-11-13).** Its last two runs,
  2026-11-06 and 2026-11-13, both died at `Cluster Videos by Topic` with
  `Bad request - please check your parameters`. The real cause, only visible in the error
  detail: OpenRouter rejects `google/gemini-2.5-flash` when a JSON response format and tool
  calling are requested together. The AI Agent needs the tools because the structured output
  parser is enforced that way, so the fix is to remove `responseFormat: json_object` from the
  model node, not to remove the parser. **Not fixed**, because Jonny stopped using the
  workflow and unpublished it on 2026-11-13. Treat the `Shortlist` table as frozen until it
  is switched back on, and don't promise a Friday digest.
- **Calendly meeting polls are invisible to the API (confirmed 2026-09-29).** Poll creation
  and booking produce no Calendly webhook, no `scheduled_event`, and the poll isn't in
  `GET /event_types`. Scheduling is email-driven instead (workflow 2b above). If someone
  asks why Calendly shows nothing for a poll, this is why — not a bug.
- **Rescheduling after the Fountain item is scheduled (fixed 2026-10-30).** The publisher's
  guard blocks a Publication in `Scheduled`, so the publisher never touches it again; the
  content sync is what carries a changed `Release Date` from then on. Editing `Release Date`
  on an already-scheduled episode produces a "Fountain needs updating" message listing
  `release date`, and once `Sync Approved` is ticked the sync re-schedules the item (today =
  now + 1 hour, otherwise the date at `Default Publish Time`). Before that tick nothing moves.
  Never say a date change "flows through" on its own.
- **Per-type variation control is the `Artwork Settings` table (2026-10-06, UNTESTED end-to-end).**
  Which ratios an episode gets is the `Generate 1x1` / `Generate 9x16` boxes for its `Type`;
  if an episode is missing a square or vertical version you expected, check its row there
  first (and that the row's `Episode Type` is populated). A type with no row gets none. The
  select view was briefly given a type filter the same day and was reverted to `Status =
  Selected` only. **Not yet run end-to-end on a real pick after the change.**
- **Roundtable artwork has never been run end-to-end.** STILL OPEN. It was wired up in
  July but only started actually fetching guest photos on 2026-08-11 (before that every
  Roundtable silently fell back to a solo host shot). Treat a Roundtable result as
  unverified until one has been confirmed.
- **Greyscale subjects in artwork — fixed 2026-08-11, NOT YET CONFIRMED on a real run.**
  Jonny reported artwork "coming through greyscale". The real symptom was narrower: a
  vividly coloured background with the *people* rendered grey. Cause was not the
  reference photos (those are full colour) but the layout prompts, which had been
  stripped of their palette direction and left with **no colour instruction at all**, so
  the image model desaturated the subjects by default. All three layout prompts now
  carry a `COLOUR — NON-NEGOTIABLE` block, and the two reversion prompts plus the
  revision prompt carry a one-line version. **Jonny's rule: monochrome BACKGROUNDS are
  fine, greyscale PEOPLE never are.** If he reports it again, the fix did not hold — say
  so plainly rather than re-diagnosing from scratch.
- **Jonny-picked moods — fixed and verified 2026-08-11.** Shipped broken twice over (the
  workflow change was never published, and the code read a field name that did not
  exist), which is why artwork that day ignored his mood choices. Both fixed, confirmed
  working in exec #1752. Listed here only so a repeat report is recognised as a
  *regression* rather than the original bug.

---

## Conventions you rely on
- Every episode-related Telegram message includes the episode `ID` (`BA-xxxx`) so
  replies have a unique anchor. When someone replies "change the title" / "delete
  this", read the `BA-xxxx` out of the message they replied to.
- **`BA-xxxx` is a formula (`"BA-" & RIGHT(RECORD_ID(), 6)`), not something you can
  derive.** Read the record with its `ID` field (or read the whole record) before you
  name it. Never construct a code from the `rec...` id; that is how a reply once said
  `BA-dOmo4E` for `BA-8yPGl0`.
- The pipeline is driven by Episode `Status`. When someone asks "where is this
  episode?" or "why hasn't X happened?", locate the episode's `Status` on the
  ladder and compare the next stage's precondition checklist against the row.
- **Status is not the whole story.** Several stages are gated by field conditions rather
  than by `Status`. Never say an episode "should run soon" on the strength of its status
  alone — walk the checklist and name the specific fields that fail.
- **Status can also be what BLOCKS a stage.** The artwork view excludes five statuses
  outright (`Awaiting Thumbnail Pick`, `Artwork in Progress`, `Published`, `Suspended`,
  `Artwork Ready`), so an episode can satisfy every field condition and still never fire.
  When a stage refuses to run, check the excluded statuses as well as the required fields.
- **Episode `Type` can also decide whether a step runs at all**, separately from status
  and from any view. The clearest case is the 1:1 / 9:16 artwork, which is skipped for
  `Clip`, `Read` and `Audionauts`. Before calling a missing output a failure, check
  whether that type was ever meant to produce it.
- **Publishing is a status flip, not an action anyone performs.** If a person asks to
  publish, upload, schedule or "get it on Fountain", the answer is always `Status = Ready
  to Publish` (with `Release Date` today or later), never "I don't have Fountain access"
  and never a manual upload. See stage 5's recipe.
- **A successful run is not proof the right thing happened.** Several steps degrade
  quietly rather than failing: unmatched moods use Neutral rather than the library, a
  guest-less Chat waits out of view forever, an unrecognised Type routes to manual
  artwork. Prefer a specific diagnostic field (like `moodSource`) over "the run went
  green".
- Artwork prompts are edited in the `Prompts` Airtable table, never in n8n. The template
  text is in the field literally named `Prompt`. The rows are `Solo Thumbnail`,
  `Duo Thumbnail`, `Roundtable Thumbnail`, `Reversion 1x1`, `Reversion 9x16`,
  `Artwork Revision`, and `System Map` (this document). Because they are read at runtime,
  a prompt edit takes effect on the very next run with no n8n deploy.
- **Never leave a layout prompt with no instruction on something that matters** (colour,
  framing, text placement). An absent constraint is not a neutral one — the image model
  picks its own default, and it will not be Jonny's. This is exactly how the greyscale
  bug happened.
- Airtable polling triggers fire when a row's `Last Modified Time` **advances**, not
  because a row is sitting in a view. A row that stops changing never re-fires by itself.
- Generating artwork costs real money per image, so don't suggest re-running it casually.
- Scheduling is email-driven. A poll-link email the workflow recognizes moves an episode to
  `Scheduling`, including one that is currently `Suspended`; a Google Calendar confirmation
  moves it to `Recording Scheduled` and sets `Record Date`; a cancellation reverts it to `Scheduling`.
  Reply `suspend this episode` to a cancellation notice to set `Suspended`. When an email
  can't be acted on, the group gets an alert that says whether the `ID` matched nothing or
  the status guard blocked it (and which status it found).

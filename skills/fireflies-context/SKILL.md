---
name: fireflies-context
description: Retrieve what a call actually established — the decision, who made it, and when. Use when someone references a past conversation, can't remember what was agreed, or needs to know who owns a piece of work.
---

# fireflies-context

The question is usually one of three: is this the approach we agreed on, was that decision actually
made or only floated, and who said they'd own it. All three are answerable from the recording.

Use `fireflies_get_transcripts` with a keyword, `scope: "all"` and a date range to find the
meetings. The keyword matches titles only by default, and a decision about caching is often made in
a meeting called "Weekly sync", so `scope: "all"` searches what was said as well as the titles. Then
use `fireflies_get_summary` for decisions, action items and keywords, and
`fireflies_get_transcript` when the exact wording matters. `fireflies_search` accepts a compact
grammar (`keyword:"caching" scope:all from:2026-07-01 limit:20`) and is the fastest way to narrow by
participant, organizer or channel.

Lead with the decision itself, then the meeting title and date and the people in it, and link
straight to the moment: `https://app.fireflies.ai/view/{transcriptId}?t={seconds}`, converting the
sentence's start timestamp to seconds (`[07:21 - 07:24]` → `?t=441`). If the
topic came up across several meetings, say whether the thinking changed or held. If the meeting
notes suggest the conversation continued elsewhere — someone said they'd follow up in Slack, a
decision was deferred — say so and offer to check other connected tools.

Two or three sentences beats a summary of the call. They are mid-task and need something they can
cite and move on.

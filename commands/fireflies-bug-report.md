---
name: fireflies-bug-report
description: Turn a call where someone demonstrated a bug into a ticket, in their words, with timestamps into the recording.
---

# fireflies-bug-report

A user or teammate just demonstrated a bug on a call. Fireflies has the whole thing recorded; the job
is to convert it into something engineering can act on without a second call.

Ask which meeting, or find the most recent walkthrough with `fireflies_search` /
`fireflies_get_transcripts`. Use `fireflies_get_summary` for the shape of the call and
`fireflies_get_transcript` for exact wording — every sentence carries a `[mm:ss - mm:ss]` timestamp
range, so cite them as links rather than bare numbers: convert the start timestamp to seconds and
point at `https://app.fireflies.ai/view/{transcriptId}?t={seconds}` (`[07:21 - 07:24]` → `?t=441`).
An engineer can then jump straight to that moment in the recording.

Extract:

- What the person reported, in their own words
- Steps to reproduce, pieced together from the walkthrough
- Expected vs actual behaviour
- Environment details mentioned — browser, OS, account type, plan tier, page or feature
- Who reported it and when

Quote directly for anything subjective or ambiguous: "it just spins forever after I hit save" beats
a paraphrase.

Output something that pastes straight into a ticket, and be generous with detail: whoever picks this
up was not on the call. Offer to clip the moment with the soundbite command
(`/fireflies:fireflies-soundbite` in Claude Code, `/fireflies-soundbite` in Cursor) so the ticket
links to the audio.

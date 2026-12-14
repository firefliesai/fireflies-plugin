---
name: fireflies-soundbite
description: Clip the moment a decision, objection or bug was described on a call, and get a shareable link.
---

# fireflies-soundbite

Text loses tone. When the reason for a decision is "you had to hear how the customer said it", clip
the audio instead of paraphrasing it.

Ask what moment to clip, or infer it from what the person is working on. Find the meeting with
`fireflies_search` / `fireflies_get_transcripts`, then read `fireflies_get_transcript` and locate the
exchange. Every sentence is prefixed with a `[mm:ss - mm:ss]` timestamp range, so convert the range
you want to seconds and give it a couple of seconds of lead-in so the clip doesn't start mid-word.

Confirm the range and the name with the person, then call `fireflies_create_soundbite` with
`transcriptId`, `startTime`, `endTime`, a descriptive `name`, and a `summary` of why it matters. Ask
before choosing `privacies` — default to `team` unless they say otherwise; `public` creates a link
anyone can open.

Return the share URL and quote the transcript text the clip covers, so they can check you clipped the
right thing. Offer to drop the link into the PR description, ticket or doc they're writing.

Check first with `fireflies_get_soundbites`, passing `transcript_id` — it requires at least one of
`transcript_id`, `mine` or `my_team` and errors on a bare call. The moment may already be clipped.

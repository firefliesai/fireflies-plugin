---
name: fireflies-review
description: Audit work in progress against the decisions made on calls, before anyone else reviews it. Use before opening a PR, shipping a doc, or committing to a plan.
---

# fireflies-review

Two failure modes this catches before review does: shipping something that contradicts a decision the
team already made, and dropping a requirement that was agreed on a call and then forgotten by
everyone including the person who agreed to it.

Read the diff, the branch and the file being written to work out what the change is about. Then find
the calls that discussed it with `fireflies_get_transcripts`
or `fireflies_search`, then pull `fireflies_get_summary` for the decisions and action items, and
`fireflies_get_transcript` where a requirement was stated in a way that could be read two ways.

Report three things:

- **Aligned** — what matches what was agreed, and which meeting confirms it.
- **Missing** — what was discussed but isn't in the work.
- **New** — what's in the work that no meeting covers. Not necessarily wrong, but worth flagging.

Always cite meeting titles and dates, and link the moment so they can actually check you:
`https://app.fireflies.ai/view/{transcriptId}?t={seconds}`, converting the sentence's start
timestamp to seconds (`[07:21 - 07:24]` → `?t=441`). The output is only useful if the person can go
back to the recording in one click.

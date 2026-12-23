---
name: fireflies-prep
description: Brief someone before — or during — a call, from everything said on the previous ones. Use when a call is imminent, already running, or someone is joining one late.
---

# fireflies-prep

A call is about to start and the person wants to walk in knowing where things were left: what was
said last time, what is still open, and what has moved since.

Establish the topic or the other participants first. Then use `fireflies_get_transcripts` (filtered by
`participants` or `organizers`) and `fireflies_search` to find previous conversations on the same
topic or with the same people, and `fireflies_get_summary` for the detail.

Pull together: what was discussed last time, action items that were assigned and whether they look
done, decisions left pending, and anything relevant that happened since — recent commits, doc
changes, other meetings that touched the topic.

If the call has already started, `fireflies_get_active_meetings` tells you what is live right now;
`fireflies_get_transcript` on a live meeting returns a snapshot of what has been said so far, so you
can brief someone who is joining late.

Stay short. This is meant to be read in the two minutes before the call starts, not filed away.

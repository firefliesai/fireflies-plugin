---
name: fireflies-spec
description: Write a buildable spec from what the calls actually established, with every point traced to a transcript.
---

# fireflies-spec

A spec assembled from calls: requirements, constraints, decisions and open questions, each one traced
to the moment it was stated so nobody has to take it on faith.

Ask what to spec, or infer it from the project. Start with `fireflies_search` /
`fireflies_get_transcripts` to find every discussion of the topic, `fireflies_get_summary` for the
decisions and action items, and `fireflies_get_transcript` where exact wording matters — quote
verbatim for anything ambiguous, using the `[mm:ss - mm:ss]` timestamp ranges so the moment can be
found again.

Extract requirements that were agreed, constraints that were mentioned, decisions and who made them,
open questions that were never resolved, and dependencies on other teams.

If two meetings said different things about the same point, surface the contradiction — "the July 3
review decided X, but the July 7 call leaned toward Y". Don't resolve it silently.

Produce a `SPEC.md` organized by theme, not by meeting, with every point attributed to a meeting
title and date. Where a point rests on exact wording, link the moment it was said:
`https://app.fireflies.ai/view/{transcriptId}?t={seconds}`, converting the sentence's start
timestamp to seconds (`[07:21 - 07:24]` → `?t=441`). An attribution nobody can open is taken on
faith, which is the thing this command exists to avoid.

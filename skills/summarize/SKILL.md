---
name: summarize
description: "Use when the user wants a summary of one specific meeting they name or describe, or wants to know exactly what someone said in it. Resolves the meeting with fireflies_get_transcripts or fireflies_search, reads fireflies_get_summary, and quotes from fireflies_get_transcript with deep links. Hands interpretation across meetings or apps to Fred."
---

# Summarize a meeting

## Resolve the meeting

1. Extract what the user gave: a title keyword, a participant, a date or range.
2. Call `fireflies_get_transcripts` with `keyword` (and `scope: "title"` for title words), `fromDate` / `toDate` as `yyyy-mm-dd`, and `participants` or `mine: true` when relevant. For free-form queries, use `fireflies_search` with its grammar, for example `keyword:"Acme renewal" scope:title from:2026-10-01 to:2026-10-09 limit:5`.
3. One clear match: use it. Several: list them with date and title and ask which one. None: widen the date range once, then tell the user.

## Summarize

Call `fireflies_get_summary` with the `transcriptId`. Present:

- **Overview** in two to four sentences.
- **Decisions** as a list.
- **Action items** with owners.
- The link `https://app.fireflies.ai/view/{transcriptId}`.

Keep the summary's own wording. Do not add points that are not in it.

## Exact words

For "what exactly did X say about Y", call `fireflies_get_transcript`. Lines come as `[mm:ss - mm:ss] Speaker: text`. Quote the relevant lines verbatim with the speaker and a deep link that starts at the line: `https://app.fireflies.ai/view/{transcriptId}?t={seconds}`, where `seconds` is the start time converted from `mm:ss`.

## When to use Fred instead

If the user wants interpretation that spans several meetings or their connected apps ("how does this compare with last week's call", "what did the team say in Slack after"), run a Fred session following the loop in the `ask` skill and include the meeting title and date in the message.

If the Fireflies tools fail, say so. You can ask Fred for the summary instead when the `fred_session_` tools are listed.

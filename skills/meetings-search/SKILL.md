---
name: meetings-search
description: "Use when the user wants to find meetings or moments: exact or counted questions such as \"how many times did we mention X\", \"find where Dana said Y\", or \"list meetings with Acme in May\". Uses fireflies_search, fireflies_get_transcripts, and fireflies_get_transcript, and returns dated, linked results. Sends fuzzy questions like \"what did we decide about X\" to Fred."
---

# Search meetings

## Route the question

| Question | Tool |
| --- | --- |
| List meetings by title, participant, organizer, or date | `fireflies_get_transcripts` |
| Find a phrase or topic inside what people said | `fireflies_get_transcripts` with `keyword` and `scope: "sentences"` |
| Count mentions, or show the exact moments | Search with `fireflies_get_transcripts`, then call `fireflies_get_transcript` on each hit |
| "What did we decide about X", "where are we on Y" | Fred, following the loop in the `ask` skill |

## Search

- `fireflies_get_transcripts`: set `keyword` with `scope` (`title`, `sentences`, or `all`), `fromDate` / `toDate` as `yyyy-mm-dd`, `participants`, `organizers`, or `mine: true`. `limit` is at most 50. Page with `skip`.
- If the client lists `fireflies_search`, you can also pass a query string with the grammar `keyword:"term" scope:title|sentences|all from:YYYY-MM-DD to:YYYY-MM-DD limit:N`. Example: `keyword:"pricing" scope:sentences from:2026-05-01 to:2026-05-31 limit:20`.
- Resolve relative dates ("in May", "last week") to ISO dates before calling.

## Counting

Count only what the tools returned. Open each matching transcript with `fireflies_get_transcript` and count the lines that contain the term. State the count, the date range searched, and whether the result hit the `limit` (in that case the count is a lower bound; page further or say so).

## Results

Return a list, newest first:

```
- 2026-05-14  Acme renewal sync  https://app.fireflies.ai/view/{id}
```

For moments, add the speaker, the quoted line, and a deep link that starts there: `https://app.fireflies.ai/view/{id}?t={seconds}`.

No results: say which filters you used and suggest one way to widen them.

If the Fireflies tools fail, say so. You can ask Fred instead when the `fred_session_` tools are listed, noting that its counts are not exact.

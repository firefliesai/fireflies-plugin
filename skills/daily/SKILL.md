---
name: daily
description: "Use when the user wants a daily brief: today's meetings (or a given date's), the decisions made, the action items assigned to them, and open follow-ups. Runs one Fred session through fred_session_create and fred_session_gather, and can check the meeting list with fireflies_get_transcripts."
---

# Daily brief

## Steps

1. Pick the date. Default to today in the user's timezone. Accept "yesterday", a weekday, or an ISO date.
2. Run one Fred session following the loop in the `ask` skill. Use an `idempotencyKey` such as `daily-2026-10-09`. Send a message like:

   > For my meetings on {date}: list each meeting with its time and title, the decisions made, the action items assigned to me, and the follow-ups still open. Include relevant context from my connected apps.

3. Present the answer as the brief below. Drop a section only when Fred returned nothing for it, and say "None" rather than leaving it out silently when the user would expect it.

## Brief format

```
Daily brief for {date}

Meetings
- {time} {title}

Decisions
- {decision} ({meeting})

My action items
- {item} ({meeting}, due {date} if stated)

Follow-ups
- {open question or pending reply} ({who}, {where})
```

Keep one line per item. No commentary between sections.

## When exactness matters

If the user asks "did I miss any meeting" or the meeting list must be complete, call `fireflies_get_transcripts` with `fromDate` and `toDate` set to the date and `mine: true`. Reconcile it with Fred's list and add any missing meeting with its `https://app.fireflies.ai/view/{id}` link. If that call fails, say so and rely on Fred's list.

## Notes

- One session per brief. Ask follow-up questions in the same session with `fred_session_interact` `action: "message"`.
- Never present a brief from a session that has not finished.
- If the `fred_session_` tools are not listed, build the brief from `fireflies_get_transcripts` for the date and `fireflies_get_summary` for each meeting. Leave out what only connected apps could show, and say so.

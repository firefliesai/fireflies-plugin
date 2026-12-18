---
name: fireflies-plan
description: Turn the last two weeks of calls into a prioritized queue of what to build next.
---

# fireflies-plan

The standups, planning sessions and reviews already decided most of what should happen next. This
assembles that into a queue, ordered.

Use `fireflies_get_transcripts` over the last one to two weeks (`mine: true` to stay on their own
calls) and `fireflies_get_summary` to collect action items and decisions. `fireflies_search` with
`participants:` or `channel:` narrows it to a project — `fireflies_list_channels` finds the channel
IDs.

Cross-reference with the repo: recent commits, open branches, what looks half-finished. Some action
items are already done; don't put those back on the list.

Output an ordered queue: each item, the call it came from, and why it sits where it does. Mark items
that can't start until something else lands or someone else weighs in. Where two calls imply
competing priorities, present both instead of quietly resolving it.

Offer to save it as a markdown file in the project.

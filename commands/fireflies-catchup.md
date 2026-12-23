---
name: fireflies-catchup
description: Pull together everything said about a project, customer or person across every call, as one catch-up document.
---

# fireflies-catchup

The history of a project lives across twenty calls nobody wants to re-read. Collapse it into one
document — for someone joining the project, coming back from leave, or walking into a high-stakes
conversation cold.

Ask what to catch up on. Search broadly with `fireflies_search` (`scope:all`), then walk the
matching meetings chronologically with `fireflies_get_transcripts` and `fireflies_get_summary`. For
a customer or account, `fireflies_get_user_contacts` helps identify which external people to filter
on; `fireflies_list_channels` and `fireflies_get_channel` help when the team keeps a folder per
project or account.

Write it as a story, not a list of meetings: how the topic first came up, how the thinking evolved, where it stands now,
who is involved and what they said. Surface unresolved tensions and open questions rather than
smoothing them over.

If the meetings imply context moved to async channels — "let's take this offline", a decision
deferred to Slack, an unexplained jump between calls — note the gap and offer to check other
connected tools.

The test: someone who attended none of those calls should finish the document knowing what happened,
what was decided, and what is still live.

---
name: fireflies-share
description: Share the meeting that informed the current work with reviewers or teammates.
---

# fireflies-share

A reviewer is about to read a change whose reasoning lives in a call they weren't on. Rather than
retelling it, give them the meeting.

Identify the work from the branch or the conversation, then find the meeting that drove it with
`fireflies_search` / `fireflies_get_transcripts`. Ask who should get access — if they name teammates
without emails, `fireflies_get_user_contacts` and `fireflies_get_usergroups` can resolve them.

Confirm the meeting title, date and recipient list with the person before acting: this grants access
to a recording and its transcript. Then call `fireflies_share_meeting` with `meetingId`, `emails`
(max 100), and an `expiryDays` of `7`, `14` or `30` when the access should lapse — prefer an expiry
for anyone outside the team.

Report exactly who was granted access and for how long. `fireflies_revoke_meeting_access` undoes it
for one address if they shared too widely.

Only the meeting owner or a team admin can share; if the call fails on permissions, say so plainly
and suggest asking the owner rather than retrying.

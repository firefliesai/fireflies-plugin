---
name: fireflies-loose-ends
description: Reconcile what the team committed to on calls against what actually landed in the codebase.
---

# fireflies-loose-ends

Calls generate commitments faster than branches. This reconciles the two: every requirement, fix and
technical decision that came out of a meeting, checked against the code that exists.

Infer the project from the repo, or ask. Cover the last two weeks by default; check before reaching
further back than that.

Use `fireflies_search` and `fireflies_get_transcripts` over that range to find the meetings, and
`fireflies_get_summary` for their action items and decisions. Collect everything that should have
produced a code change: features, fixes, refactors, endpoints, behaviour changes, technical
decisions. Note who raised each one and when.

Then read the codebase: `git log`, current diffs, the state of the relevant files. Match each meeting
item to actual work.

Report three sections:

- **Done** — discussed and reflected in code, with the meeting and the commit or file that covers it
- **Not started** — discussed, no corresponding change found
- **Partially done** — started but doesn't cover what was agreed

For "not started", give the date it was raised and the owner if one was named. Something raised on
three calls and still untouched is either quietly deprioritized or genuinely dropped — call that out
so the person can decide which.

Don't report things a later meeting explicitly parked.

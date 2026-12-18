---
name: fireflies-pr
description: Draft a PR description that answers why the change was built this way, citing the calls where it was decided.
---

# fireflies-pr

A good PR description answers "why this way?" before a reviewer has to ask. The answer is usually on
a call.

Work out what the change is from the diff against the base, the commit messages and the files
touched — the branch name often names the project outright, in which case search that. Find the calls
behind it with `fireflies_search` / `fireflies_get_transcripts` and pull decisions and constraints
from `fireflies_get_summary`.

Write a description covering:

- What the PR does, grounded in what was discussed ("implements the caching approach agreed in the
  July 15 planning session")
- Which meetings informed it, with titles, dates and a link to the moment that settled it
  (`https://app.fireflies.ai/view/{transcriptId}?t={seconds}`, the start timestamp converted to
  seconds) so a reviewer can hear it rather than take your word for it
- Decisions from those meetings that this PR implements
- Anything the PR does that no meeting covered — flagged for reviewers, not apologized for ("error
  handling for this case never came up, so I went with X")

Keep it reading like a normal PR description with natural citations, not a meeting report with a diff
attached. A reviewer should finish it without needing to ask "wait, did we agree to this?"

If the repo has a PR template, follow it and fold the meeting context into its sections.

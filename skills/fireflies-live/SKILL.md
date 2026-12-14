---
name: fireflies-live
description: Read what is being said in a meeting that is happening right now. Use when someone refers to a call in progress, asks what was just said or just asked for, or wants to act on a live conversation without leaving the editor.
---

# fireflies-live

The person is on a call, or listening to one, and wants to act on it while it's still happening —
"they just asked for X, can we do it?", "what did they say the deadline was?", "start on what we
just agreed."

Use `fireflies_get_active_meetings` to see which meetings are in progress (pass `states: ["active"]`
to exclude paused ones, or an `email` to look at a specific teammate's call — admins only). Take the
meeting ID and call `fireflies_get_transcript`, which returns a point-in-time snapshot of the live
transcript with speaker attribution and `[mm:ss - mm:ss]` timestamp ranges.

Because it's a snapshot, re-fetch when the person asks again rather than assuming your earlier read
is current, and say what part of the call your answer is based on ("as of about 14 minutes in").

Answer with who said it and roughly when. If they want to act on it, do the work — the point of this
skill is that the loop from "customer asks for it on the call" to "there's a branch for it" closes
before the call ends.

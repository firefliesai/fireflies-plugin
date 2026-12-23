---
name: ask
description: "Use when the user wants to ask Fred, Fireflies' AI chief of staff, anything about their meetings or connected apps (Slack, Notion, Shortcut, and others), or to follow up on an earlier Fred conversation. Uses the Fred MCP tools (fred_session_create, fred_session_interact, fred_session_gather, fred_session_search, fred_session_events, fred_session_attachments, fred_session_nest) and routes exact quotes, counts, and timestamps to the Fireflies MCP tools. Owns the Fred session loop that the other skills in this plugin follow."
---

# Ask Fred

Fred answers questions by running a session. A session is asynchronous: you start it, wait for it to settle, then read the answer. A Fred turn can read the user's meetings, search the web, and use the user's connected apps.

## Route the question

| The user wants | Use |
| --- | --- |
| Conclusions, synthesis, a brief, "what did we decide", context that spans meetings or apps | Fred |
| Verbatim quotes, exact counts, timestamps, deep links into a recording | Fireflies tools (`fireflies_get_transcripts`, `fireflies_get_transcript`, or `fireflies_search` when listed) |

Both sets of tools come from the `fireflies` MCP server. If it is not connected, say so in one line and stop.

If the `fireflies_` tools are listed but the `fred_session_` tools are not, Fred is not turned on for this connection. Say so once: the user can reconnect the `fireflies` server with OAuth and keep **Fred read** and **Fred write** checked (API key connections never list Fred). If `fred_setup_instructions` is listed, call it and pass on its steps; it answers with the code `FRED_NOT_ENABLED`, which is expected. Until then, answer from the Fireflies tools: find the meetings with `fireflies_get_transcripts`, read `fireflies_get_summary` for each, and say which meetings the answer covers.

## Start or continue

Fred answers an open question ("what can you tell me about my meetings?") with a menu of what it can do instead of looking anything up. Before sending, turn a broad question into a concrete request with a scope: which meetings or period, and what to return. For example, send "Give me an overview of my recorded meetings from the last 30 days (titles, dates, attendees, key takeaways, my action items) and my calendar for the next 7 days" rather than the user's words verbatim.

- New question: call `fred_session_create` with `message` (the concrete request, up to 32,000 characters) and a short `title`. Pass a stable `idempotencyKey`, a short slug plus a timestamp such as `q3-pricing-20261009T1634`, and reuse the same key if you retry the call. A retry with the same key returns the existing session instead of starting a duplicate.
- Follow-up in the current conversation: call `fred_session_interact` with `action: "message"`, the same `sessionId`, and the new `message`.
- The user refers to an earlier Fred chat ("the one about pricing", "yesterday's Fred conversation"): find it with `fred_session_search` (`query` matches titles, `limit` up to 50; pass `nextCursor` back verbatim as `cursor` to page). Then continue it with `action: "message"`. If the session is archived, call `action: "unarchive"` first.

`fred_session_create` returns immediately with `state: "running"` and a `sessionId`. Keep the `sessionId`; every later call needs it.

## Session loop

Act on the session state until it settles.

| State | Next step |
| --- | --- |
| `initializing`, `running` | Call `fred_session_gather` with `sessionIds: [sessionId]` and `timeoutMs: 55000`. Repeat until the state changes. After about 5 rounds, stop, tell the user Fred is still working, and give them the `sessionId` so they can come back to it. |
| `awaiting_input` | The session paused for consent: it started before text confirmation, or runs on a deployment that pauses for consent. Follow "Answer a paused session" below, then resume the loop. |
| `finished` | Call `fred_session_interact` with `action: "get"` and present the answer. If the answer asks a question or asks to confirm a write, follow "Writes and Fred's questions" below. |
| `failed` | Report the error from the session detail and offer to retry with a new session. |
| `cancelled` | Tell the user the session was cancelled. Do not present a partial answer. |

Never present an answer from a session that has not reached `finished`. Do not fill gaps with your own guess and attribute it to Fred.

To gather several sessions at once, pass up to 50 `sessionIds` and `waitFor: "any"` to act on the first one that settles, or `"all"` (the default) to wait for every one.

To show how Fred reached an answer, list the session's steps with `fred_session_events` (`action: "list"`, or `"search"` with `textFilter`), then read one with `action: "details"` and its `eventId`.

The user can stop a running session: `fred_session_interact` with `action: "cancel"`. The returned `cancelled` state acknowledges the request. The run stops asynchronously, so a read right after may still say `running`.

When the user wants related sessions kept together, move them with `fred_session_nest`: pass `sessionIds` and either `parentSessionId` or a `stackKey` with a `stackTitle`. `action: "unnest"` moves them back to the top level.

## Writes and Fred's questions

Fred can act with the user's connected apps: post to Slack, send email, create calendar events, Shortcut stories and Notion pages, edit their notes. It usually does not pause for approval, and then whatever you send next is the only consent a write gets.

- A read-only request: say so in the message ("Read-only: do not post, send or create anything."). Fred may run an explicit write request at once, depending on the user's mode in the Fred app.
- Fred asks in its answer ("Want me to send this?") and the session reads `finished`. Show the user exactly what Fred proposes and send their reply with `action: "message"`. Never answer "yes" yourself unless the user already asked for that exact action.
- Fred asks a clarifying question: put it to the user and send their answer as a message. If the user is not available, send explicit defaults drawn from their request, for example "Use sensible defaults without asking: cover my recorded meetings from the last 30 days and my calendar for the next 7 days." Tell the user which defaults you sent.

## Answer a paused session

A session started before text confirmation, or on a deployment that pauses for consent, reads `awaiting_input`.

1. Call `fred_session_interact` with `action: "get"`. The last message has `pendingInteraction` with a `toolCallId` and an `interactionType` such as `ask-question`.
2. Look for the question's wording and options in `pendingInteraction`. If they are not there, read the `interaction.requested` event with `fred_session_events` (`action: "details"`). The wording is often missing in both places.
3. Wording available: ask the user, then send their answer with `action: "message"` and `hitlResponse: { toolCallId, response }` only. Omit `message`: the call takes exactly one of the two.
4. Wording missing: do not guess a `hitlResponse` shape. Send a plain `action: "message"` with explicit defaults, as above, and tell the user Fred asked something you could not see.

Never send `hitlResponse` to a session that is not `awaiting_input`. A session that confirms in text refuses it with `INVALID_ARGUMENT`; reply with a message instead.

## Errors

A failed call returns `isError: true` with `{ error: { code, message }, tool, correlationId }`.

| Code | Action |
| --- | --- |
| `INVALID_ARGUMENT` | Fix the arguments named in `message` and call again. A refused `hitlResponse` means the session confirms in text: send the answer as a message. A message over the limit: shorten it. No AI credits (older servers): tell the user. |
| `INSUFFICIENT_CREDITS` | The account has no AI credits for Fred. Tell the user and pass on the link in `message` (an upgrade page for a free plan, billing for a paid one). Do not retry. |
| `NOT_FOUND` | The session does not exist or is not the user's. Search with `fred_session_search` or start a new session. |
| `SESSION_BUSY` | Fred is still on the previous turn. Run the session loop, then send the message. |
| `SESSION_ARCHIVED` | Call `action: "unarchive"`, then retry. |
| `RATE_LIMITED` | Fred is busy for this user. Wait a few seconds and retry once with the same `idempotencyKey`. If it fails again, tell the user. |
| `IDEMPOTENCY_CONFLICT` | The key was already used with a different message. Generate a new `idempotencyKey`. |
| `NOT_CANCELABLE` | The session already settled. Read it with `action: "get"`. |
| `TIMEOUT` | Treat as still running and continue the session loop. |
| `PERMISSION_DENIED` | The connection lacks a scope. Ask the user to reconnect the `fireflies` server and keep **Fred read** and **Fred write** checked. |
| `INTERNAL` | Report it with the `correlationId` and offer a retry. |

## Attachments

When Fred produced files, list them with `fred_session_attachments` (`includeDownloadUrls: true` for links). Signed URLs are short-lived. Hand them to the user right away. Never write them to files, memory, or notes, and never cache them for later.

The same call lists the Knowledge Base pages Fred read (`knowledgePages`). For a page's exact Markdown, call it again with the page's ID as `kbNodeId`, and pass each `nextOffset` back as `offset` until it is absent. If the page's version changes on the way, start again at offset 0.

## Answering

- Lead with Fred's answer. Keep its structure.
- Name the `sessionId` only when the user may want to continue later or the session did not finish.
- When the user then asks for the exact words behind a claim, switch to the Fireflies tools and quote with deep links (`https://app.fireflies.ai/view/{transcriptId}?t={seconds}`).

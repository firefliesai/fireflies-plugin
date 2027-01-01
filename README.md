# Fireflies MCP server and plugin

[Fireflies.ai](https://fireflies.ai) records, transcribes and summarizes your meetings. The **Fireflies MCP server** lets AI assistants and coding agents such as GitHub Copilot, Claude, ChatGPT, Cursor and Codex search those meetings, read transcripts and summaries, and manage meetings for you.

This repository is the home of the server's public listing (the official MCP Registry entry `ai.fireflies/fireflies` points here) and of the Fireflies plugin for Claude Code, Cursor and Codex. The server itself is hosted by Fireflies, so there is nothing to install or run.

## Fireflies MCP server

| | |
| --- | --- |
| URL | `https://api.fireflies.ai/mcp` |
| Transport | Streamable HTTP |
| Sign-in | OAuth with your Fireflies account, or a Fireflies API key |
| Registry name | `ai.fireflies/fireflies` |
| Tool reference | [docs.fireflies.ai/mcp-tools/overview](https://docs.fireflies.ai/mcp-tools/overview) |

### What you can do with it

- "What were the main objections in this week's sales calls?"
- "Summarize yesterday's design review and list my action items."
- "Find every meeting where we discussed the Q3 roadmap and quote what was decided."
- "Share my last customer call with the support team and rename it."

The assistant acts only inside your own Fireflies account, with your permissions. Write tools (sharing, privacy, titles, moves, soundbites, uploads) act as you, so a good client asks you before it calls one.

### Connect

The first time your client connects, it opens a Fireflies sign-in in your browser. No API key is needed for that.

**VS Code and GitHub Copilot**: [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=fireflies&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapi.fireflies.ai%2Fmcp%22%7D), or add this to `.vscode/mcp.json`:

```json
{
  "servers": {
    "fireflies": {
      "type": "http",
      "url": "https://api.fireflies.ai/mcp"
    }
  }
}
```

**Claude Code**: the [plugin below](#fireflies-plugin-for-claude-code-cursor-and-codex) adds this server, Fred, skills, slash commands and an agent in one install. For this server alone:

```sh
claude mcp add --transport http fireflies https://api.fireflies.ai/mcp
```

Then run `/mcp` and pick **fireflies** to sign in. Use one way or the other, not both, or you end up with two servers named `fireflies`.

**Claude (claude.ai and Claude Desktop)**: add `https://api.fireflies.ai/mcp` as a custom connector under **Customize** → **Connectors**.

**Cursor**: [Add to Cursor](cursor://anysphere.cursor-deeplink/mcp/install?name=fireflies&config=eyJ0eXBlIjoiaHR0cCIsInVybCI6Imh0dHBzOi8vYXBpLmZpcmVmbGllcy5haS9tY3AifQ%3D%3D) adds this server alone; the plugin below adds it with Fred, the skills, the slash commands, an agent and a rule. Pick one. If the link does not open Cursor, add this to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "fireflies": {
      "url": "https://api.fireflies.ai/mcp"
    }
  }
}
```

**ChatGPT**: add `https://api.fireflies.ai/mcp` as a custom MCP server, following [OpenAI's guide](https://help.openai.com/en/articles/12584461-developer-mode-and-mcp-apps-in-chatgpt).

**Agent Foundation (a13n)**: Fireflies is listed as a built-in remote MCP preset in [Agent Foundation (`a13n`)](https://a13n.dev/integrations/#fireflies). In **Harness UI**, save the following YAML configuration and complete OAuth sign-in:

```yaml
schema_version: "2"
kind: mcp_server
id: mcp-fireflies
name: Fireflies
transport:
  url: https://api.fireflies.ai/mcp
  oauth:
    registration: dcr
```

In **Service Console**, add `https://api.fireflies.ai/mcp` as a remote HTTP MCP server with OAuth.

**Any other MCP client** that supports Streamable HTTP: point it at `https://api.fireflies.ai/mcp`.

**With an API key instead of OAuth**: send your key as `Authorization: Bearer <your API key>`. You find the key in Fireflies under **Settings** → **Developer Settings**. For example, in a client that only runs local servers:

```json
{
  "mcpServers": {
    "fireflies": {
      "command": "npx",
      "args": [
        "mcp-remote",
        "https://api.fireflies.ai/mcp",
        "--header",
        "Authorization: Bearer YOUR_API_KEY"
      ]
    }
  }
}
```

[MCP Server Configuration](https://docs.fireflies.ai/getting-started/mcp-configuration) has the full setup steps for each client.

### Tools

| Area | Tools |
| --- | --- |
| Find and read meetings | `fireflies_get_transcripts`, `fireflies_get_transcript`, `fireflies_get_summary`, `fireflies_get_active_meetings`, `fireflies_search`, `fireflies_fetch` |
| Analytics | `fireflies_get_analytics` |
| Manage meetings | `fireflies_share_meeting`, `fireflies_revoke_meeting_access`, `fireflies_update_meeting_title`, `fireflies_update_meeting_privacy`, `fireflies_move_meeting` |
| Channels | `fireflies_list_channels`, `fireflies_get_channel` |
| Soundbites | `fireflies_get_soundbites`, `fireflies_create_soundbite` |
| Upload a recording | `fireflies_create_upload_url`, `fireflies_confirm_upload` |
| Import a transcript | `fireflies_create_meeting_from_transcript`, `fireflies_add_transcript_part`, `fireflies_get_transcript_parts` |
| Users and teams | `fireflies_get_user`, `fireflies_get_usergroups`, `fireflies_get_user_contacts` |
| Automations | `fireflies_get_rule_executions` |

Which tools your client lists depends on your plan, your organization's settings and the client: for example, the upload and transcript-import tools need a paid plan, and `fireflies_search` and `fireflies_fetch` are experimental and may not be available to all users. The [tool reference](https://docs.fireflies.ai/mcp-tools/overview) gives each tool's parameters and availability.

## Fireflies plugin for Claude Code, Cursor and Codex

The plugin connects your agent to the Fireflies MCP server and to Fred. Fireflies provides meeting search, transcripts, summaries, and tools to share or manage meetings. Fred answers questions across your meetings and connected apps such as Slack and Notion. Skills tell the agent which server to use and how to bring meeting context into coding work. Slash commands, an agent and a Cursor rule turn your calls into plans, specs, tickets and PR descriptions.

### Install

#### Claude Code

```text
/plugin marketplace add firefliesai/fireflies-plugin
/plugin install fireflies@fireflies
```

#### Cursor

Add `firefliesai/fireflies-plugin` as a team marketplace, or install it from a local checkout. The plugin will be submitted to the Cursor Marketplace.

#### Codex

```sh
codex plugin marketplace add firefliesai/fireflies-plugin
codex plugin add fireflies@fireflies
```

Start a new Codex session to pick up the plugin.

#### Other agents

```sh
npx skills add firefliesai/fireflies-plugin -a <agent>
```

This installs the skills only. It does not configure the MCP servers.

### Sign in

The first time the agent calls each server, it opens a Fireflies OAuth sign-in. Fred asks for the `askfred.read` and `askfred.write` scopes. Without `askfred.write` Fred can read existing sessions but cannot start new ones; reconnect the `fred` server to grant it.

| Server | URL |
| --- | --- |
| `fred` | `https://askfred.fireflies.ai/mcp` |
| `fireflies` | `https://api.fireflies.ai/mcp` |

The [Fireflies MCP tool reference](https://docs.fireflies.ai/mcp-tools/overview) lists read and write tools, their parameters, and availability. What your client lists can vary by plan and rollout. Write tools act as the signed-in user and require the relevant permissions.

### Privacy

Both servers are run by Fireflies.ai. See the [Fireflies privacy policy](https://fireflies.ai/privacy-policy).

### Skills

| Skill | Claude Code command | What it does |
| --- | --- | --- |
| `ask` | `/fireflies:ask` | Asks Fred anything about your meetings and connected apps, or continues an earlier Fred conversation. |
| `daily` | `/fireflies:daily` | Builds a daily brief: meetings, decisions, your action items, open follow-ups. |
| `summarize` | `/fireflies:summarize` | Summarizes one meeting and quotes exactly what someone said, with links into the recording. |
| `meetings-search` | `/fireflies:meetings-search` | Finds meetings and moments, and counts mentions, with dated links. |
| `fireflies-context` | `/fireflies:fireflies-context` | Finds what a call decided, who decided it and when, with a link to the moment. |
| `fireflies-live` | `/fireflies:fireflies-live` | Reads the transcript of a call that is still running. |
| `fireflies-prep` | `/fireflies:fireflies-prep` | Briefs you before or during a call from earlier meetings and recent changes. |
| `fireflies-review` | `/fireflies:fireflies-review` | Checks the current change against what was agreed on calls: aligned, missing, new. |

Skills load on their own when they fit the task. You can also call one by name.

### Slash commands

Claude Code and Cursor only. Codex plugins have no commands.

| Claude Code | Cursor | What it does |
| --- | --- | --- |
| `/fireflies:fireflies-plan` | `/fireflies-plan` | Turns recent calls into an ordered queue of what to build next. |
| `/fireflies:fireflies-spec` | `/fireflies-spec` | Writes a `SPEC.md` from what the calls established, each point linked to its moment. |
| `/fireflies:fireflies-catchup` | `/fireflies-catchup` | Pulls everything said about a project, customer or person into one catch-up document. |
| `/fireflies:fireflies-bug-report` | `/fireflies-bug-report` | Turns a bug walkthrough on a call into a ticket, in the reporter's words. |
| `/fireflies:fireflies-pr` | `/fireflies-pr` | Drafts a PR description that cites the calls behind the change. |
| `/fireflies:fireflies-loose-ends` | `/fireflies-loose-ends` | Compares what was committed to on calls with what landed in the code. |
| `/fireflies:fireflies-soundbite` | `/fireflies-soundbite` | Clips a moment from a call and returns a share link. |
| `/fireflies:fireflies-share` | `/fireflies-share` | Shares the meeting behind the work with reviewers. |

`/fireflies-soundbite` and `/fireflies-share` confirm the details with you before they create a clip or grant access.

### Agent and rule

- **`fireflies-engineer`** (Claude Code and Cursor): a subagent that builds features while checking the calls behind them, cites the meeting it relies on, and says when it goes past what any call covered.
- **`fireflies-meeting-context`** (Cursor only): an always-on rule. It tells the agent to look up past and live calls instead of asking you to recall them, and to confirm before every tool that writes to your account, including edits to a transcript.

### Which server for what

Ask Fred for conclusions across meetings and apps. With **Update Meeting** enabled, Fred can also edit meetings, including summaries and action items for meetings you own or organized. This uses the Fred connection's `askfred.write` scope. Use Fireflies for verbatim quotes, counts, timestamps, and direct changes such as sharing a meeting or updating its title. Confirm the exact change before sending a write request to either server.

### Known limitations

- Fred does not pause for approval before a write. It asks in its answer, as in the Fred app, and the agent's next message is the only consent. The `ask` skill relays every proposed write to the user and confirms only an action the user asked for in exactly those terms.
- An open question such as "what can you tell me about my meetings?" gets a menu of capabilities back. The skills turn broad questions into scoped requests before sending them.

## Development

```sh
node scripts/validate.mjs
claude --plugin-dir .
claude plugin validate .
```

To release, bump `version` in `package.json`, then run `node scripts/sync-versions.mjs` to copy it into the three `plugin.json` files.

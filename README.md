# SocialGummy MCP Server (`@socialgummy/mcp`)

[![HostedMCP checks](https://api.hostedmcp.org/v1/badge/server/fogged1/socialgummy-mcp.svg)](https://hostedmcp.org/servers/fogged1/socialgummy-mcp/checks)

Official **Model Context Protocol (MCP)** server for [SocialGummy](https://www.socialgummy.com) - the all-in-one AI content creation studio, carousel designer, UGC video creator, Reddit & X lead hunter, and content calendar built for solo founders, indie developers, and lean teams.

Connect your **SocialGummy Project Brain**, **Hook Lab**, and **Content Calendar** directly to **Claude (Web, Desktop, and Code)**, **ChatGPT Connectors**, **Google Antigravity IDE**, **Gemini CLI**, **Cursor**, **Windsurf**, and **VS Code / VSCodium**.

Instead of stopping your coding flow to explain your product from scratch inside a browser tab, SocialGummy MCP lets your AI assistant read your brand voice, push new git changelogs or READMEs into your Project Brain at zero credit cost, save viral short-form hooks to Hook Lab, and schedule posts straight to your project-scoped Content Calendar.

- **Remote Streamable HTTP Endpoint:** `https://www.socialgummy.com/api/mcp`
- **Protocol Version:** `2026-07-28` (Dual-Era Streamable HTTP + zero-dependency `stdio` bridge via `npx -y @socialgummy/mcp`)
- **Official MCP Registry ID:** `io.github.Fogged1/socialgummy-mcp`
- **Authentication:** 1-click **OAuth 2.1 + PKCE** (Claude & ChatGPT Connectors) or API Key from [Settings -> MCP & API](https://www.socialgummy.com/dashboard/settings?tab=mcp)
- **Pricing:** Starts free with 50 credits (no credit card required); paid plans from $14.99/mo (Pro), $24.99/mo (Power), and $54.99/mo (Max)

---

## Why Use SocialGummy MCP?

- **One Shared Brand Memory Across Every AI Client:** Store your product positioning, ICP, pain points, features, and voice rules once in SocialGummy's Project Brain and access it from Claude, ChatGPT, Antigravity, Cursor, and Gemini CLI.
- **Ship Code, Update Marketing in One Prompt:** Push new feature specs or release notes straight from your IDE into your active Project Brain as Primary or Secondary context with zero credits consumed.
- **Ban-Safe Native Publishing Workflow:** Posts scheduled through MCP land safely in your visual SocialGummy Content Calendar as scheduled drafts so you review and publish natively with one click - avoiding risky auto-posting bots and account shadowbans on X, Reddit, and LinkedIn.

---

## Tools Reference (7 Tools)

### `list_projects`
- **Access:** Read-only
- **Description:** Lists all active SocialGummy Project Brains (brand personas) in your workspace, including project IDs, names, websites, and descriptions so your AI assistant can target the right brand without mixing context.

### `get_project_context`
- **Access:** Read-only
- **Description:** Fetches the full brand memory for a specific SocialGummy project, including product description, target audience (ICP), core features, customer pain points, tone of voice, and recent Primary/Secondary context updates.
- **Parameters:** `project_id` (optional string - defaults to your active project).

### `update_project_context`
- **Access:** Write (0 credits)
- **Description:** Appends or updates product context inside a SocialGummy Project Brain - ideal for pushing a new README section, feature launch summary, or changelog straight from your IDE or chat. Supports Primary or Secondary context priority weighting.
- **Parameters:** `project_id`, `context_note`, `priority` (`primary` or `secondary`).

### `get_credits`
- **Access:** Read-only
- **Description:** Returns your remaining SocialGummy credit balance, current plan tier (Free, Pro, Power, or Max), and billing dashboard link.

### `list_calendar`
- **Access:** Read-only
- **Description:** Lists upcoming scheduled and posted items on your project-scoped SocialGummy Content Calendar across TikTok, Instagram, X (Twitter), LinkedIn, Reddit, YouTube, Pinterest, and Bluesky.
- **Parameters:** `project_id` (optional), `days_ahead` (optional number).

### `schedule_post`
- **Access:** Write
- **Description:** Schedules a platform-native post directly onto your SocialGummy Content Calendar for a specific project, platform, date, and time. Posts appear immediately in your dashboard for 1-click native publishing.
- **Parameters:** `project_id`, `platform` (`x`, `linkedin`, `reddit`, `tiktok`, `instagram`, `bluesky`), `content`, `scheduled_for` (ISO timestamp), `title` (optional).

### `save_hooks_to_lab`
- **Access:** Write
- **Description:** Saves 1 to 10 short-form scroll-stopping hook ideas directly into your SocialGummy Hook Lab so you can immediately turn them into 9:16 TikTok/Instagram carousels or UGC videos in the visual studio.
- **Parameters:** `project_id`, `hooks` (array of hook strings), `category` (optional).

---

## Example Prompts

Once connected in Claude, ChatGPT, Antigravity, or Cursor, try asking:

- *"Check my SocialGummy credits and show me what posts are scheduled on my calendar this week."*
- *"Read my active SocialGummy Project Brain, then draft 3 Reddit replies and 1 LinkedIn post announcing our latest release."*
- *"Push this changelog summary into my SocialGummy Project Brain as primary context."*
- *"Save 5 viral TikTok carousel hooks for my product into SocialGummy Hook Lab."*
- *"Schedule this X post for tomorrow at 10:00 UTC in my SocialGummy calendar."*

---

## Quick Setup

### Claude (Web & Desktop) / ChatGPT Connectors (1-Click OAuth 2.1)
Add a custom remote MCP connector with the URL:
```text
https://www.socialgummy.com/api/mcp
```
Click **Connect** and sign in with your SocialGummy account via OAuth 2.1 + PKCE - no API key copy-pasting required.

### Google Antigravity / Gemini CLI
```json
{
  "mcpServers": {
    "socialgummy": {
      "serverUrl": "https://www.socialgummy.com/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_SOCIALGUMMY_API_KEY"
      }
    }
  }
}
```

### Claude Code CLI
```bash
claude mcp add --transport http socialgummy https://www.socialgummy.com/api/mcp --header "Authorization: Bearer YOUR_SOCIALGUMMY_API_KEY"
```

### Cursor (Streamable HTTP)
```json
{
  "mcpServers": {
    "socialgummy": {
      "url": "https://www.socialgummy.com/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_SOCIALGUMMY_API_KEY"
      }
    }
  }
}
```

### Stdio Bridge (`npx` - Claude Desktop, Windsurf, VS Code)
```json
{
  "mcpServers": {
    "socialgummy": {
      "command": "npx",
      "args": ["-y", "@socialgummy/mcp"],
      "env": {
        "SOCIALGUMMY_API_KEY": "YOUR_SOCIALGUMMY_API_KEY"
      }
    }
  }
}
```

---

## Ecosystem & Links

- **Website:** https://www.socialgummy.com
- **MCP Documentation:** https://www.socialgummy.com/mcp
- **IDE Extension (Open VSX - Antigravity, Cursor, Windsurf, VSCodium):** https://open-vsx.org/extension/socialgummy/socialgummy
- **Chrome Extension (Chrome Web Store):** https://chromewebstore.google.com/detail/oihkaohdfodnblllkpklegeccbdecfli
- **npm Package:** https://www.npmjs.com/package/@socialgummy/mcp
- **Privacy Policy:** https://www.socialgummy.com/privacy
- **Support:** support@socialgummy.com

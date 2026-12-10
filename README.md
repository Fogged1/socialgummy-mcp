# SocialGummy MCP Server (`@socialgummy/mcp`)

Official **Model Context Protocol (MCP)** server for [SocialGummy](https://www.socialgummy.com) — the all-in-one AI content creation and organic distribution studio for solo founders, indie devs, and lean teams.

Connect your **SocialGummy Project Brain**, **Hook Lab**, and **Content Calendar** directly to **Google Antigravity**, **Gemini CLI**, **Claude Code / Claude Desktop**, **ChatGPT**, **Cursor**, and **Windsurf**.

- **Remote Streamable HTTP Endpoint:** `https://www.socialgummy.com/api/mcp`
- **Protocol Version:** `2026-07-28` (Dual-Era Streamable HTTP + `stdio` bridge via `npx`)
- **Authentication:** 1-click **OAuth 2.1 + PKCE** (Claude & ChatGPT Connectors) or API Key from [Settings → MCP & API](https://www.socialgummy.com/dashboard/settings?tab=mcp) (50 free credits, no credit card required)

## Available Tools

| Tool | Access | Description |
|---|---|---|
| `list_projects` | Read-only | List all active SocialGummy Project Brains |
| `get_project_context` | Read-only | Fetch product description, ICP, features, pain points & brand voice |
| `update_project_context` | Write | Ingest new changelog/README context as Primary or Secondary memory (0 credits) |
| `get_credits` | Read-only | Check remaining credits and plan tier |
| `list_calendar` | Read-only | List upcoming scheduled posts on your SocialGummy Content Calendar |
| `schedule_post` | Write | Schedule a post (X, LinkedIn, Reddit, TikTok, Instagram, Bluesky) to Calendar |
| `save_hooks_to_lab` | Write | Save 1–10 short-form hook ideas straight to Hook Lab for 9:16 Carousel & UGC studios |

## Quick Setup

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

### Cursor / ChatGPT (Streamable HTTP)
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

### Stdio Bridge (`npx` — Claude Desktop, Windsurf, VS Code)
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

## Documentation & Support
- MCP Guide: https://www.socialgummy.com/mcp
- Privacy Policy: https://www.socialgummy.com/privacy
- Support: support@socialgummy.com

![SocialGummy MCP Server](./assets/banner.png)

# SocialGummy MCP Server (`@socialgummy/mcp`)

[![SocialGummy MCP server](https://glama.ai/mcp/servers/Fogged1/socialgummy-mcp/badges/score.svg)](https://glama.ai/mcp/servers/Fogged1/socialgummy-mcp)
[![HostedMCP checks](https://api.hostedmcp.org/v1/badge/server/fogged1/socialgummy-mcp.svg)](https://hostedmcp.org/servers/fogged1/socialgummy-mcp/checks)

Official **Model Context Protocol (MCP)** server for [SocialGummy](https://www.socialgummy.com) (operated by **Nanograx**) — the all-in-one AI social content studio, carousel renderer, UGC video studio, Reddit lead hunter, and multi-platform auto-publishing calendar built for founders, indie developers, and creators.

Connect your **SocialGummy Project Brains**, **Carousel Templates**, **Hook Lab**, **Media Library**, **Lead Hunter**, and **Content Calendar** directly to **ChatGPT**, **Claude (Web, Desktop & Code)**, **Gemini CLI**, **Google Antigravity**, **Grok / Grok Bot**, **Cursor**, **Windsurf**, and **VS Code**.

- **Remote Streamable HTTP Endpoint:** `https://www.socialgummy.com/api/mcp`
- **Protocol Version:** `2026-07-28` (Streamable HTTP + `stdio` bridge via `npx -y @socialgummy/mcp`)
- **Official MCP Registry ID:** `io.github.Fogged1/socialgummy-mcp`
- **Authentication:** 1-click **OAuth 2.1 + PKCE + Dynamic Client Registration** or API key from [Settings → MCP & API](https://www.socialgummy.com/dashboard/settings?tab=mcp)
- **Pricing:** Free Starter plan (50 credits, no card required); Pro ($14.99/mo), Power ($24.99/mo), Max ($54.99/mo)

---

## Why Use SocialGummy MCP?

- **One Shared Brand Memory Across Every AI Client:** Store your product positioning, ICP, pain points, features, and brand voice once in SocialGummy's Project Brain and use it across every AI chat or IDE.
- **Render & Batch-Schedule Finished 9:16 Carousels:** Render crisp server-side carousel slides onto your saved templates (`render_carousel_from_template`, `batch_create_carousel_posts`) at **0 credits**.
- **Official Direct Publishing + Ban-Safe Manual Workflows:** Auto-publish or send drafts directly through official OAuth APIs for **TikTok** (Inbox Drafts or Direct Post), **LinkedIn**, **Pinterest**, and **Bluesky** — while keeping **X** and **Reddit** 100% manual & ban-safe.
- **Live Reddit Lead Hunter:** Discover high-intent Reddit buyer discussions scored against your Project Brain (15 credits only when qualified leads are returned; 0 credits if empty).

---

## What This Connector Can Do (Actions & Permissions)

Before connecting SocialGummy, review what tools in this MCP server can do in your account:

- **Read & inspect:** View your Project Brains, Content Channels, credit balance, Media Library, Carousel Templates, Hook Lab, Slide Styles, connected social accounts, Content Calendar, and publish logs.
- **Create & update:** Create or edit Project Brains, Content Channels, Carousel Templates, hooks, signed media upload URLs, rendered 9:16 carousel slides, and scheduled calendar posts.
- **Publish & send to external platforms:** Schedule posts for automatic publishing (`schedule_post`, `cross_post`, `batch_create_carousel_posts`) or immediately publish posts (`publish_post_now`) to connected TikTok (Drafts or Direct Post), LinkedIn, Pinterest, and Bluesky accounts. X and Reddit remain manual.
- **Delete permanently:** Permanently delete scheduled calendar posts (`delete_calendar_post`), Carousel Templates (`delete_template`), uploaded media files (`delete_media`), Content Channels (`delete_content_channel`), or an entire Project Brain (`delete_project`, requires `confirm: true`).
- **Spend account credits:** 31 of 33 tools cost 0 credits. Two tools consume existing SocialGummy credits from your balance (no payment cards are charged via MCP): `create_video_job` (5 credits per render) and `hunt_leads` (15 credits per successful Reddit lead hunt; 0 credits if no leads are found).
- **Access control:** Does not change passwords, billing plans, or account access settings. Uses OAuth 2.1 or a revocable API key; you can disconnect at any time.

---

## Tools Overview (33 Tools)

| Category | Tools |
|---|---|
| **Project Brains & Channels** | `list_projects`, `get_project_context`, `update_project_context`, `delete_project`, `list_content_channels`, `create_content_channel`, `update_content_channel`, `delete_content_channel`, `get_credits` |
| **Carousels, Templates & Hooks** | `list_templates`, `create_carousel_template`, `delete_template`, `list_slide_styles`, `render_carousel_from_template`, `batch_create_carousel_posts`, `list_hooks`, `save_hooks_to_lab` |
| **Media & Video** | `list_media_library`, `create_upload_urls`, `delete_media`, `create_video_job` (5 credits), `get_video_job_status` |
| **Calendar & Direct Publishing** | `list_connected_accounts`, `list_calendar`, `preview_post_slides`, `schedule_post`, `cross_post`, `update_calendar_post`, `delete_calendar_post`, `publish_post_now`, `get_publish_logs`, `mark_calendar_post_synced` |
| **Lead Hunter** | `hunt_leads` (15 credits per successful search; 0 credits if no leads found) |

See the full interactive reference at [https://www.socialgummy.com/mcp](https://www.socialgummy.com/mcp).

---

## Quick Setup

### ChatGPT / Claude / Grok (1-Click OAuth 2.1)
Add a remote MCP connector with:
```text
https://www.socialgummy.com/api/mcp
```
Click **Connect** and approve via OAuth 2.1 — no API key copy-pasting required.

### Claude Code CLI
```bash
claude mcp add --transport http socialgummy https://www.socialgummy.com/api/mcp
```

### Gemini CLI
```bash
gemini extensions install https://github.com/Fogged1/socialgummy-mcp
```

### Cursor / Windsurf / Antigravity (Streamable HTTP)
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

### Stdio Bridge (`npx`)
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

## Links & Support

- **Website:** https://www.socialgummy.com
- **MCP Documentation:** https://www.socialgummy.com/mcp
- **Open VSX Extension:** https://open-vsx.org/extension/socialgummy/socialgummy
- **Chrome Extension:** https://chromewebstore.google.com/detail/oihkaohdfodnblllkpklegeccbdecfli
- **npm Package:** https://www.npmjs.com/package/@socialgummy/mcp
- **Privacy Policy:** https://www.socialgummy.com/privacy
- **Terms of Service:** https://www.socialgummy.com/terms
- **Support:** support@socialgummy.com

# SocialGummy Extension for Gemini CLI

You are connected to the user's **SocialGummy** workspace via remote MCP (`https://www.socialgummy.com/api/mcp`).

## Core Workflows
1. **Load Project Brain First:** Call `list_projects` and `get_project_context` before writing hooks, carousels, or captions so every post matches the user's product, audience, and brand voice.
2. **Reuse Existing Assets (0 Credits):** Check `list_templates`, `list_hooks`, and `list_media_library` before calling paid generation tools (`generate_ai_image` or `create_video_job`, 5 credits each).
3. **Prefer Batch Tools:** Use `batch_create_carousel_posts` (up to 10 posts per call) and `cross_post` for multi-post or multi-platform schedules.
4. **Lead Hunter:** `hunt_leads` discovers live high-intent Reddit buyer discussions (15 credits when qualified leads are returned; 0 credits if empty). Reddit and X remain 100% manual & ban-safe — draft helpful, value-first replies rather than auto-posting.
5. **Confirm Destructive or Immediate Publish Actions:** Always confirm with the user before calling `publish_post_now`, `delete_calendar_post`, `delete_template`, `delete_media`, or `delete_project`.

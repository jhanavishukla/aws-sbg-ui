# Placeholder Schema Notes & Phase 2 Mapping

Runtime placeholder data lives in a single file — [`assets/js/data.js`](../js/data.js) — so the static prototype works cleanly with zero CORS errors whether served via `python -m http.server 8000` or opened directly in a browser.

Do **not** duplicate data arrays into separate JSON files during Phase 1. Keep `assets/js/data.js` as the single source of truth.

## Phase 1 Data Shape → Phase 2 SQLite Table Mapping

| `window.SBG_DATA` Key | Proposed SQLite Table | Key Fields |
| --- | --- | --- |
| `site` | `site_settings` | `club_name`, `short_name`, `tagline`, `nav_json`, `footer_links_json`, `stats_json` |
| `events[]` | `events` | `id`, `title`, `date` (ISO `YYYY-MM-DD`), `time`, `location`, `category`, `summary`, `registration_url` |
| `announcements[]` | `announcements` | `id`, `title`, `date` (ISO `YYYY-MM-DD`), `tag`, `pinned`, `body` |
| `speakers[]` | `speakers` | `id`, `name`, `role`, `organization`, `topic`, `date`, `event_id` (FK → `events.id`), `initials`, `bio` |
| `team[]` | `team_members` | `id`, `name`, `role`, `group` (`faculty` \| `member` \| `community`), `focus`, `initials`, `bio`, `github_url`, `linkedin_url` |
| *(Contact form preview)* | `inquiries` | `id`, `inquiry_type` (`general` \| `collaboration`), `name`, `email`, `organization`, `topic`, `message`, `created_at` |

## Date Classification Rule

- `events[].date` must be ISO `YYYY-MM-DD`.
- `assets/js/render.js` compares each event's date against the local calendar date (`YYYY-MM-DD`).
- Events with `date >= today` render under **Upcoming Events**.
- Events with `date < today` render under **Past Events**.
- Phase 2 should apply the exact same server-side check in FastAPI before passing `upcoming_events` and `past_events` to Jinja2.

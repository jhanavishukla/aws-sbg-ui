# AWS Student Builder Group — RBU (Static UI Prototype)

Static frontend prototype (HTML, vanilla CSS, and readable vanilla JavaScript) for **AWS Student Builder Group — RBU**. Built with zero build chains, no frameworks, and no backend so student contributors can read and edit every page directly.

> **Scope (Phase 1):** UI-only static prototype with clearly marked placeholder data. No backend server, API routes, authentication, database files, or `.env` configuration exist in this phase.

---

## Folder Structure (Planned through Section 1D)

```text
aws-sbg-ui/
├── .gitignore
├── README.md
├── .github/
│   └── ISSUE_TEMPLATE/
│       └── member-task.yml
├── index.html          # Home (overview, compact stats, dual entry)
├── about.html          # About (mission, how the group runs, how to join)
├── events.html         # Events (Upcoming vs. Past separated)
├── speakers.html       # Announcements & Speakers (dated updates + speaker cards)
├── team.html           # Team (Faculty, Members, Community)
├── contact.html        # Contact (General Inquiry / Collaboration toggle + validation)
└── assets/
    ├── css/
    │   └── styles.css          # Theme tokens, layout grid, cards, responsive rules
    ├── js/
    │   ├── data.js             # Central nav/footer config + placeholder content
    │   ├── nav.js              # Shared header/footer + "Skip to standard site" toggle
    │   ├── render.js           # Dynamic page rendering for events, speakers, team, contact
    │   ├── tour.js             # Three.js twilight brick-campus backdrop + checkpoint strip (1D)
    │   └── easter-egg.js       # Konami-code Easter egg (1D)
    └── data/
        └── schema-notes.md     # Placeholder schema notes & Phase 2 mapping
```

---

## Local Preview (Windows PowerShell)

No Node.js build step is required. Serve the repository root over HTTP using Python:

```powershell
# From the repository root (aws-sbg-ui)
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser. Press `Ctrl+C` in PowerShell to stop the server.

*(If `python` is not found on Windows, try `py -m http.server 8000`.)*

You can also open `index.html` directly in a browser for quick visual checks, though serving via `http://localhost:8000` is recommended so navigation and interactive features behave consistently.

---

## Editing Guidelines for Student Contributors

1. **Single source of truth for navigation & placeholder content:** Edit `assets/js/data.js` instead of duplicating nav links, footer links, or cards across HTML files.
2. **Original visual direction:** Flat twilight navy/plum palette with electric-magenta accents (`#f048f5` with `#0f131c` dark button ink), crisp high-contrast light cards (`#f7f4f8`), zero neon glow shadows, zero glassmorphism, zero `//` nav prefixes, and zero random HUD corner brackets.
3. **No invented real people or emails:** Keep placeholder labels clearly marked until verified club details are approved.
4. **Git workflow:** Work on feature branches or assigned issue tickets (`.github/ISSUE_TEMPLATE/member-task.yml`). Never push unreviewed work directly to `main`.

---

## Meet-2 Checklist

- [ ] **Repo Scaffold (1A):** `.gitignore`, `README.md`, and `.github/ISSUE_TEMPLATE/member-task.yml`
- [ ] **Design System & Shared Config (1B):** `assets/css/styles.css`, `assets/js/data.js`, `assets/js/nav.js`, and `Skip to standard site` toggle (`localStorage`)
- [ ] **Home (`index.html`):** Club overview, compact stats, dual entry (`Start quest` / `Or explore`)
- [ ] **About (`about.html`):** Mission, how the group runs, how to join
- [ ] **Events (`events.html`):** Modular card/list view strictly separating Upcoming and Past events
- [ ] **Announcements & Speakers (`speakers.html`):** Dated announcements and speaker cards
- [ ] **Team (`team.html`):** Three separated sections (`faculty`, `member`, `community`) from one shared model
- [ ] **Contact (`contact.html`):** General Inquiry / Collaboration & Partnership toggle, client-side validation, UI-only preview notice
- [ ] **Interactive Backdrop & Polish (1D):** Original Three.js twilight brick-campus/skyline layer behind sidewalk strip (`walk`, `jump`, `rest`), compact checkpoint strip, Konami-code Easter egg, responsive check

---

## Phase 2 Plan (Documented Only — Not Implemented Yet)

Once the static UI prototype is reviewed and approved, Phase 2 can migrate the exact same HTML/CSS/JS templates into a lightweight backend:

- **Stack:** FastAPI + Jinja2 templates + SQLite database
- **Template Migration:**
  - Extract the shared header/footer rendered by `assets/js/nav.js` into a Jinja2 `base.html` layout with block slots.
  - Keep `assets/css/styles.css` and progressive-enhancement scripts (`tour.js`, `easter-egg.js`) intact under `/static/`.
  - Convert placeholder arrays in `assets/js/data.js` into SQLite tables (`events`, `announcements`, `speakers`, `team_members`, `inquiries`, `site_settings`).
- **Pre-authorized `/admin` Panel:**
  - Server-side session authentication restricted to pre-authorized club officer accounts (env-configured secrets, never committed).
  - CRUD workflows for events (auto-classified into Upcoming/Past by ISO date), announcements, speakers, and team members (`faculty`, `member`, `community`).
  - Inquiry inbox for viewing submissions from the General Inquiry and Collaboration / Partnership contact tabs.
- **Safety & Quality:**
  - CSRF protection, parameterized SQL queries / ORM, server-side validation mirroring Phase 1 client-side checks, and rate-limiting on public form submissions.

---

## License / Ownership

Internal prototype for **AWS Student Builder Group — RBU**.

# AGENTS.md

## Cursor Cloud specific instructions

This repository is a **static portfolio website** (plain HTML/CSS/JS) with no build step, package manager, or dependencies.

- Files: `index.html` (main portfolio), `more-projects.html` (placeholder page), `styles.css`, `script.js`.
- **Run it** by serving the folder over HTTP (opening the file directly can break relative asset loading in some cases):
  ```bash
  python3 -m http.server 8080
  ```
  Then visit http://localhost:8080 — scroll to **Work** for the filterable projects showcase.
- There is **no lint, test, or build tooling** configured. There is nothing to install and no automated test suite.
- Project data for the showcase lives in `initProjectsShowcase()` inside `script.js`; theme colors are in `:root` in `styles.css`.

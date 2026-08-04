# Agent Instructions

These instructions apply to the whole Nick OS repository for Codex, Antigravity, and other AI coding agents.

## Project Purpose

Nick OS is a personal PMO operating-model knowledge base and frontend page. The public page should explain Charley-style project management thinking, AI-enabled PMO governance, the 10 principles, and the 8-step thinking framework.

## Critical Boundaries

- Do not add the Lululemon Resource Governance dashboard content into this Nick OS page.
- Do not modify the separate dashboard repository or its published URL from this repo.
- The Nick OS page must keep both the AI management section and the 10 principles section visible.
- Preserve Chinese text as UTF-8. Avoid PowerShell text rewrites that can corrupt Chinese characters.
- Do not commit `node_modules/`, `dist/`, `.DS_Store`, generated Excel files, logs, or `pnpm-lock.yaml`.

## Code Map

- Frontend entry: `src/main.tsx`
- Main page component: `src/app/App.tsx`
- Global styles: `src/styles/`
- GitHub Pages workflow: `.github/workflows/deploy.yml`
- PMO docs: `02-Project-Management/`

## Development Commands

Use npm for this project because GitHub Actions deploys with `npm ci`.

```bash
npm ci
npm run dev
npm run build
```

Do not switch the project to pnpm unless the GitHub Actions workflow is updated in the same change.

## Validation Before Push

- Run `npm run build`.
- Search the page source for forbidden dashboard text before pushing:

```bash
rg "LULULEMON|Actual vs Planned|Excel detail|Resource Scope|Q3 Forecast" src/app/App.tsx
```

Expected result: no matches.

- Confirm expected Nick OS text exists:

```bash
rg "Charley AI Management View|10 Principles|八步思考法" src/app/App.tsx
```

## GitHub Pages

The deployed page is:

https://nick-lulu.github.io/nick-os

GitHub Pages may cache HTML for several minutes. If a page looks stale, verify the deployed JS hash in the HTML before changing application code.

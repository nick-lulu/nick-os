# Nick OS

Nick OS is my personal operating system for project management, PMO governance, decision making, and executive communication.

The core idea is simple:

> Do not add process for the sake of process. Build operating models that connect people, process, tools, data, visibility, and decisions.

## Structure

- `01-Decision-System/` - decision frameworks, independent thinking, and principles
- `02-Project-Management/` - PMO operating model, gateway governance, resource planning, project governance, and risk management
- `03-Communication/` - executive reporting, meeting frameworks, weekly status, email templates, and stakeholder communication
- `04-Playbooks/` - reusable project execution playbooks
- `05-Principles/` - Charley principles, PMO principles, and lessons learned
- `assets/` - diagrams and images

## Current Focus

- [Charley PMO Operating Model](02-Project-Management/Charley%20PMO%20Operating%20Model.md)
- [Resource Planning](02-Project-Management/Resource%20Planning.md)

## Local Development

This repo uses npm because GitHub Pages deployment runs `npm ci`.

```bash
npm ci
npm run dev
npm run build
```

Public page:

https://nick-lulu.github.io/nick-os

## AI Agent Setup

- Codex and other agent tools should read `AGENTS.md`.
- Antigravity workspace rules live in `.agents/rules/nick-os-workspace.md`.
- Keep the Nick OS page focused on Charley PMO thinking, AI management view, 10 Principles, and the 8-step framework.

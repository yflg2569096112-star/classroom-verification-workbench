# Classroom Verification Workbench

A public portfolio rebuild of a low-code internal MVP for classroom occupancy verification. The demo shows how scattered classroom status signals can be turned into a pre-change verification queue, with AI-style matching previews and human confirmation before any final status update.

This is a static showcase. It does not connect to internal systems, real student data, real classroom APIs, or real AI services.

## Run Locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:5173/#/verification
```

## What This Demonstrates

- A pre-change verification layer for classroom status changes.
- A compact workflow for pending, conflict, manual review, and processed records.
- Mock AI previews for multi-source matching and missing-information detection.
- Assistant confirmation actions before the final occupancy state changes.

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS
- React Router HashRouter
- lucide-react
- sonner

## GitHub Pages

The project uses HashRouter, so the public path is:

```text
https://<user>.github.io/<repo>/#/verification
```

Deployment uses a `gh-pages` branch because this public showcase does not require a GitHub Actions workflow. Build locally, publish the generated `dist/` output to `gh-pages`, then configure GitHub Pages to serve from that branch.

The Vite `base` value is set in `vite.config.ts`. If you rename the repository, update:

```ts
base: '/classroom-verification-workbench/'
```

to match the new repository name.

## Boundaries

- Not an automatic scheduling system.
- Not an automatic classroom release system.
- No production permissions, APIs, or real records.
- AI fields are mock outputs for product demonstration only.

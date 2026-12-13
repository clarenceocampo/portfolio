# Clarence Ocampo Portfolio

This repository contains the Next.js portfolio application. The repository root is also the application root.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available commands

```bash
npm run dev       # Start the development server
npm run lint      # Run ESLint
npx tsc --noEmit  # Type-check without emitting files
npm run build     # Create a production build
npm start         # Start the production server
```

## Project structure

- `app/` — App Router pages, layouts, metadata, and API routes
- `components/` — Reusable layout, section, project, theme, and UI components
- `data/` — Typed portfolio content
- `lib/` — Server-side GitHub and project-selection logic
- `public/` — Runtime assets, including the Clarence brand assets
- `.agents/skills/` — Installed agent skills

The GitHub integration reads `GITHUB_TOKEN` and `GITHUB_USERNAME` from the local environment. Keep `.env.local` private and never expose its values in logs or client code.

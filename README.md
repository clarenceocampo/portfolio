# Clarence Ocampo Portfolio

## Overview
A personal portfolio built with Next.js and TypeScript to present my background, education, and contact information. It also reads public GitHub repository data to show a featured project status, activity, and detected technologies.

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

The GitHub integration requires GITHUB_USERNAME and reads only its public repositories. GITHUB_TOKEN is optional and remains server-side; it can raise the API rate limit. Keep local environment files private and never expose their values in logs or client code.

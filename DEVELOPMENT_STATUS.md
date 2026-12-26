# Development Status

Last verified: 2026-12-21

## Objective and phase

Build a personal full-stack web development portfolio. The project is in the foundation/content phase: the application structure and integrations work, but the project archive currently has no verified portfolio records.

## Completed and verified

- Root-level Next.js App Router structure is established; the obsolete my-app directory is removed.
- Home, project archive, and project detail routes build successfully.
- Shared layout, sticky header, theme persistence, favicon, responsive Clarence branding, and navigation are implemented.
- Hero spacing is tightened, GitHub and LinkedIn shortcuts appear beside the contact CTA, and shared buttons use an explicit pointer cursor.
- The GitHub API was tested from the running app: HTTP 200, success true, active status, and a project payload present.
- Code defines active, completed, exploring, loading, error, and configuration-error states with technology/topic normalization and fallback data; only the active API response was runtime-tested.
- GitHub technology enrichment inspects the selected repository only, with server-side detection for languages, curated manifest dependencies, config files, topics, README fallback text, and monorepo hints.
- Root package configuration, single lockfile, .env.local protection, and .agents/skills installation are in place.
- Footer year is server-rendered and cached with hourly revalidation, so it appears without client-side JavaScript while preserving Cache Components and PPR.
- Focused Node.js tests cover GitHub featured-project selection and technology detection.

## Unfinished and unverified

- No verified portfolio records have been added yet; add only projects with confirmed descriptions, links, and media.
- The supplied hero photo is present at `public/images/clarence-ocampo.jpg` and is rendered in the hero avatar.
- Contact section has an accessible message dialog and a server-side Gmail SMTP integration. The form is text-only and has no file attachment support. Delivery is blocked until Gmail account access is restored and `SMTP_USER` plus `SMTP_APP_PASSWORD` are configured in `.env.local` and the deployment environment. The Gmail account needs 2-Step Verification to create an app password.
- Manual browser checks for responsive layout, keyboard navigation, focus states, external links, and visual spacing have not been completed.
- Automated tests cover pure selection and detection logic; browser interactions and the other GitHub response states still need regression coverage.
 
## Data needed to finish portfolio content

- **Hero photo:** supplied and wired at `public/images/clarence-ocampo.jpg`, with a circular crop and alt text `Clarence Ocampo`.
- **Each real project:** project name and slug, category, status, short card description, detailed problem statement, key features/implementation decisions, technology tags, and whether it should be featured.
- **Project links and media:** source repository URL, optional deployed website URL or demo video URL, and a real screenshot with descriptive alt text. Keep the existing media placeholder when no screenshot is ready; omit unavailable demo links until provided.
- **Template cleanup:** replace or remove the `Project Showcase Template` record once the first verified project details are ready. Do not publish invented project facts as real portfolio content.
- **Existing profile data to confirm when convenient:** education/program details and dates, contact email and social profile URLs, resume PDF, and the current location/availability wording.
- **Contact form setup:** regain access to the Gmail account before creating an app password; then configure `SMTP_USER` and `SMTP_APP_PASSWORD` locally and on Vercel. Do not commit the app password.

## Known issues and blockers

- Project templates must not be published until their demo/source links and content are replaced with verified project details.
- The GitHub card reads only public repositories for GITHUB_USERNAME. GITHUB_TOKEN is optional and server-side; GitHub network access is still required.
- Google Fonts may fall back when the build or dev environment cannot reach Google Fonts.
- The CSP intentionally permits inline scripts and styles for current Next.js/theme behavior. This weakens protection against injected inline code, so it is not a strict CSP.
- No confirmed application runtime bug was found during the latest checks.

## Technical decisions

- Next.js App Router with TypeScript, React 19, Tailwind CSS, Turbopack, Cache Components, and Partial Prefetching.
- Portfolio content remains centralized in data/portfolio.ts; project pages are generated from typed static data.
- GitHub access remains server-side through app/api/github/route.ts and lib/github.ts. The API fetches public-profile repositories, validates returned fields, and keeps the optional token out of client code.
- Theme state uses localStorage plus cross-tab synchronization through components/theme/use-portfolio-theme.ts.
- The footer year uses a cached server component with the hours cache profile; no client state or JavaScript is needed to render it.

## Latest validation

- Focused project-selection and technology-detection tests: 7 passed.
- npm run lint and npx tsc --noEmit --incremental false: passed.
- Previous npm run build passed and generated /, /projects, /projects/[slug], and /api/github; it has not been rerun during this change.
- Development API check passed: /api/github returned HTTP 200 with an active project.
- Live enriched GitHub API response and non-active response states have not been rechecked in this turn.
- Not tested: production build after this change, manual desktop/mobile browser review, accessibility audit, or real project links.
- Contact form route rejects malformed and cross-origin submissions; valid submissions return a safe configuration error until Gmail SMTP credentials are added. Actual email delivery has not been verified.
- The portfolio owner currently cannot access the Gmail account to create the required app password; contact form delivery remains unconfigured.

## Next recommended task

Add the first verified project record, then manually validate its archive and detail pages.

Relevant files: data/portfolio.ts, components/projects/project-card.tsx, components/ui/media-placeholder.tsx, app/projects/page.tsx, and app/projects/[slug]/page.tsx.

The test script uses Node.js built-in TypeScript stripping and requires Node.js 22.6 or newer; it adds no package dependencies.

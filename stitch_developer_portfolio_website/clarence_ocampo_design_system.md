---
name: "Clarence Ocampo — Developer Portfolio"
description: "A clean, minimal, dark-first technical design system with purple accents and full light/dark theme parity for Clarence Ocampo's software engineering portfolio."
---

## Overview

This design system powers the personal software engineering portfolio of **Clarence Ocampo** (`CO`). Designed for recruiters, hiring managers, and fellow developers, it pairs a calm, structured editorial layout with a dark, technical aesthetic and purple primary accents. Both dark mode (the default initial experience) and light mode share identical hierarchy, generous breathing room, and high-contrast legibility.

The visual style blends **Minimalism** (restrained palette, generous negative space, crisp typographic hierarchy) with **Technical Precision** (monospaced metadata, subtle 1px tonal borders, and structured grid alignment).

## Colors

The palette derives from an electric violet seed (`#7C3AED`), balancing deep neutral surfaces with accessible purple accents. Both `dark:` and `light:` modes are first-class citizens so the theme toggle preserves contrast and visual calm in either polarity.

- **Primary & Primary Container:** Purple accent reserved for primary actions, active states, focus rings, and subtle interactive highlights.
- **Surface Hierarchy:** Deep violet-tinted neutrals (`#15121B` base in dark mode, `#FEF7FF` base in light mode) step outward across `surface-container-low`, `surface-container`, and `surface-container-high` to separate sections and cards without heavy shadows.
- **Outline & Outline Variant:** Subtle 1px structural borders (`outline-variant`) define cards, tags, and dividers cleanly.

```yaml
colors:
  light:
    primary: "#630ED4"
    on-primary: "#FFFFFF"
    primary-container: "#7C3AED"
    on-primary-container: "#EDE0FF"
    secondary: "#6A4FA0"
    on-secondary: "#FFFFFF"
    secondary-container: "#EADDFF"
    on-secondary-container: "#523787"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    surface: "#FEF7FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F9F1FF"
    surface-container: "#F3EBFA"
    surface-container-high: "#EDE5F4"
    on-surface: "#1D1A24"
    on-surface-variant: "#4A4455"
    outline: "#7B7487"
    outline-variant: "#CCC3D8"
  dark:
    primary: "#D2BBFF"
    on-primary: "#3F008E"
    primary-container: "#7C3AED"
    on-primary-container: "#EDE0FF"
    secondary: "#D2BBFF"
    on-secondary: "#3B1E6F"
    secondary-container: "#523787"
    on-secondary-container: "#EADDFF"
    error: "#FFB4AB"
    on-error: "#690005"
    surface: "#15121B"
    surface-container-lowest: "#100D16"
    surface-container-low: "#1D1A24"
    surface-container: "#221E28"
    surface-container-high: "#2C2833"
    on-surface: "#E8DFEE"
    on-surface-variant: "#CCC3D8"
    outline: "#958DA1"
    outline-variant: "#4A4455"
```

## Typography

A three-family technical pairing: **DM Sans** for geometric, confident headings; **Geist** for clean, high-legibility body copy; and **Geist Mono** for tech stack tags, metadata, and code-adjacent labels. Every level above `32px` includes a `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "DM Sans"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -1.0px
  display-lg-mobile:
    fontFamily: "DM Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "DM Sans"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "DM Sans"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "DM Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Geist"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geist"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Geist"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Geist Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
```

## Layout & Spacing

The portfolio uses a **Fixed-Max-Width Centered Container** (`max-w-5xl` / `1024px`–`1120px`) on desktop with generous horizontal padding and a single-column flow on mobile. A strict 4px/8px spacing scale governs all padding, gaps, and vertical rhythm so sections breathe without feeling sparse.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section: 64px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface stepping** (`surface` → `surface-container-low` → `surface-container`) paired with **low-contrast 1px outlines** (`outline-variant`). Avoid heavy drop shadows, neon glow blobs, and backdrop blur effects so the interface stays crisp and legible in both dark and light themes.

## Shapes

Corner radii are restrained and technical: `8px` (`DEFAULT`) for buttons and interactive controls, `12px` (`md`) for project cards and content containers, and `9999px` (`full`) for compact status or tech-stack pills.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is subtle, purposeful, and strictly honors `prefers-reduced-motion`. Project cards use a gentle vertical lift (`-translate-y-0.5`) and border/cue highlight on hover, while theme switches transition color tokens smoothly. Never animate layout geometry (`width`, `height`, `top`, `left`).

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  card-hover:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is **direct, honest, and plain-spoken**. Avoid hype, buzzwords ("reimagine", "seamlessly", "elevate"), or implied professional experience.

- **Capitalisation:** Sentence case for headings, buttons, and labels; proper nouns for technologies (Next.js, React, TypeScript, Tailwind CSS, PostgreSQL).
- **Action Labels:** Clear verb-noun or destination labels (`View project`, `Live demo`, `Source code`, `Resume (coming soon)`).
- **Honesty Guardrail:** Only claim skills, technologies, and AI integrations that have actually been built in a given project. Clearly distinguish planned learning stack from completed work.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

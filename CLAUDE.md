# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Critical: Consult /docs First

**Before generating any code, always read the relevant file(s) in the `/docs` directory.** The `/docs` directory contains coding standards and conventions that all generated code must follow. Do not write code that contradicts these standards.

## Critical: Next.js 16 + React 19

This project uses **Next.js 16.2.1** and **React 19.2.4** — both have breaking changes from prior versions. Before writing any Next.js or React-specific code, read the relevant guide in `node_modules/next/dist/docs/`. Do not assume patterns from older versions are valid. Heed all deprecation notices.

## Development Commands

```bash
npm run dev    # Start dev server at localhost:3000
npm run build  # Production build
npm start      # Start production server
npm run lint   # Run ESLint
```

## Architecture

- **Routing:** Next.js App Router — pages in `app/`, root layout in `app/layout.tsx`
- **Styling:** Tailwind CSS v4 via `@tailwindcss/postcss` — utility classes only, no `tailwind.config.*` file; theme customization goes in `app/globals.css`
- **Fonts:** Geist Sans and Geist Mono loaded via `next/font/google` in `app/layout.tsx`
- **Path aliases:** `@/*` maps to the project root (`liftingdiarycourse/`)
- **TypeScript:** Strict mode, `moduleResolution: "bundler"`
- **Dark mode:** Driven by `prefers-color-scheme` media query via CSS vars in `app/globals.css` — not class-based toggling
- **No tests:** No testing framework is installed; no test scripts exist

## State of the Project

This is a fresh `create-next-app` boilerplate. No API routes, database, or auth have been added yet. The `app/page.tsx` is still the default scaffold page.

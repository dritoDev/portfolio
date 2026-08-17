# Repository Guidelines

## Project Structure & Module Organization

This is a single-page Astro portfolio. Page composition starts in `src/pages/index.astro`; shared document markup belongs in `src/layouts/`. Place presentational sections and reusable UI in `src/components/` using PascalCase `.astro` filenames (for example, `ProjectCard.astro`).

Keep structured portfolio content in `src/data/`—`projects.js` supplies the projects section. Browser-only behavior lives in `src/scripts/`, while shared CSS variables and global rules belong in `src/styles/global.css`. Store static, directly served files in `public/`; component-specific images and SVG icons are currently kept in `src/components/icons/`.

## Build, Test, and Development Commands

- `npm install` installs the locked project dependencies.
- `npm run dev` starts the Astro development server with hot reload.
- `npm run build` creates the production build and is the required pre-handoff check.
- `npm run preview` serves the built site locally for a production-like review.

There is no automated test or lint command configured. After changing a page or interactive behavior, run `npm run build` and manually check responsive layouts, navigation links, keyboard behavior, and images in the dev server.

## Coding Style & Naming Conventions

Match the surrounding code: use two-space indentation in Astro markup and JavaScript, semicolons in JavaScript, and double quotes for imports/selectors where practical. Use PascalCase for Astro components, camelCase for JavaScript functions and data fields, and kebab-case for CSS classes (such as `.project-card`).

Prefer semantic HTML, accessible labels, and existing CSS custom properties (`--space-*`, `--color-*`) over one-off values. Keep component styles inside the component when scoped; put genuinely global styles in `src/styles/global.css`.

## Commit & Pull Request Guidelines

Recent commits use concise Conventional Commit-style prefixes, commonly `feat:` and scoped forms such as `feat(header):`; continue that pattern, e.g. `fix(menu): restore focus after close`. Keep each commit focused.

Pull requests should explain the user-visible change, link any related issue, and include screenshots or a short recording for visual or responsive updates. State that `npm run build` passed and call out any manual accessibility checks.

## Configuration & Deployment

Astro configuration is in `astro.config.mjs`. Do not commit secrets or environment-specific values. The site is deployed on Netlify; validate asset paths and the production build before deployment changes.

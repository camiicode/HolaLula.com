# AGENTS.md

Guidelines for AI agents working on this repository.

## Project

Portfolio of Laura Lucía Torres Parra. Static site built with Astro, Tailwind CSS and SCSS.

## Commands

- `npm install` — install dependencies.
- `npm run dev` — start the development server.
- `npm run build` — build the static site into `dist/`.
- `npm run preview` — preview the production build.
- `npm test` — build and run the integration tests.

## Structure

- `src/pages/` — routes.
- `src/layouts/BaseLayout.astro` — shared document, navigation and scripts.
- `src/components/` — page sections.
- `src/scripts/motion.js` — page transitions, reveals and projects menu motion.
- `src/styles/global.css` — Tailwind entry point.
- `src/scss/` — custom styles and responsive rules.
- `public/media/` — images.
- `public/fonts/` — Ivy Presto font files.
- `tests/` — Node.js integration tests for the built output.

## Rules

- Read this file and `CONTRIBUTING.md` before changing code.
- Work on a feature branch. Never push to `master` directly.
- Use TDD: add or update a test before changing behavior.
- Keep commits atomic and use Conventional Commits.
- Do not delete code without checking its dependencies.
- Do not add dependencies unless they are necessary.
- Keep WCAG accessibility: landmarks, alt text, focus states and keyboard access.
- Check for regressions before finishing.
- Do not change files outside the requested scope.
- Report what was tested and what was not tested.

## Legacy files

The old Gulp build (`gulpfile.js`), `src/*.html`, `src/web/`, `src/js/` and `docs/` are kept as reference. Do not remove them without authorization.

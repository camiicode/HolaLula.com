# Changelog

All notable changes to this project are documented in this file.

## [Unreleased]

### Added

- Astro setup with Tailwind CSS and SCSS.
- Shared layout, navigation and project components.
- Responsive styles for desktop, tablet and mobile.
- Integration tests for the built pages.
- Project documentation: `AGENTS.md`, `ROADMAP.md`, `CONTRIBUTING.md` and GitHub templates.
- Motion layer: client-side view transitions between pages, staggered reveals on load and scroll, and a staged projects menu with open and close steps.
- Motion honours `prefers-reduced-motion: reduce`.

### Fixed

- Masked reveals no longer clip text that overflows its column.
- The projects menu stays open: its trigger is now a button, so no page navigation resets it.
- Content is revealed right away when it is already on screen, with a safety fallback if the scroll observer stays silent.

### Changed

- Routes now live in `src/pages/`.
- Astro pinned to 7.4.14, with `css-what` 8.1.0 and `picomatch` 2.3.2 overrides. `npm audit` reports no vulnerabilities.
- The breakpoint test accepts the range media-query syntax that Astro 7 emits.
- The projects menu opens and closes with animation through `src/scripts/motion.js`.
- Navigation links and the project sub-menu now animate between states.
- Fonts and images are served from `public/`.
- Font faces now declare weights and styles correctly.

### Removed

- Gulp is no longer the build tool. The old files stay as reference until cleanup is approved.

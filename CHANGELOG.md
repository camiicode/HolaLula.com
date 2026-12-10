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

### Changed

- Routes now live in `src/pages/`.
- The projects menu opens and closes with animation through `src/scripts/motion.js`.
- Navigation links and the project sub-menu now animate between states.
- Fonts and images are served from `public/`.
- Font faces now declare weights and styles correctly.

### Removed

- Gulp is no longer the build tool. The old files stay as reference until cleanup is approved.

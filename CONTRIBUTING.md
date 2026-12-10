# Contributing

## Branches

- `master` — stable code. Direct pushes are prohibited.
- `dev` — integration branch.
- `feat/*`, `fix/*`, `chore/*` — feature, fix and maintenance branches.

Create a branch from `dev`, open a pull request and wait for human approval before merging.

## Commits

Use Conventional Commits:

```
feat: add responsive projects overlay
fix: keep navigation readable on mobile
chore: update Astro dependencies
```

Make small, atomic commits. Do not mix unrelated changes.

## Tests

- Run `npm test` before opening a pull request.
- Add a test for every behavior change.
- Do not change tests to hide implementation errors.
- Check regressions in desktop, tablet and mobile widths.

## Code

- Keep separation of concerns between pages, components and styles.
- Apply DRY, KISS and SOLID where they make sense.
- Keep TypeScript strict mode.
- Keep WCAG accessibility: landmarks, alt text, visible focus and keyboard support.
- Do not add unnecessary dependencies.

## Pull requests

- Describe the change, the reason and the tests that were run.
- Include screenshots for visual changes.
- Do not merge without approval.

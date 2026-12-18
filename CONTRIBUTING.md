# Contributing

## Scope

Keep the repository domain-neutral. Examples should describe ordinary software products and must not depend on private customer, employer, or regulated data.

## Pull requests

Include the changed input fixture, generated output, validation result, and a short note about any changed output fields.

Run these checks before opening a pull request.

```bash
node scripts/build.mjs
node scripts/validate.mjs
```

If the web app changes, also serve the repository and test `app/` at desktop and narrow widths.

## Adding an example

Use a product with at least three screens. Every screen needs a PRD goal, implementation behavior, current and proposed behavior, three acceptance kinds, source ids, and preview targets or an explicit proposed-only marker.

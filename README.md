# Empower Your PRD

A small, open-source workbench for turning raw product material into a reviewable web-app specification.

The project keeps one source package and one rendered review surface. The review surface shows the working prototype beside four document views.

- PRD explains the user goal and the intended behavior.
- Spec describes triggers, fields, responses, errors, and boundaries.
- Changes compares the current behavior with the proposed behavior.
- Acceptance turns the target outcome into executable checks.

## Run

Open `app/index.html` in a browser, or serve the repository with any static file server.

```text
python -m http.server 8080
```

Then open `http://localhost:8080/app/`.

## Input and output

The canonical raw input is `examples/input.json`. It contains a product brief, source notes, current behavior, proposed behavior, and acceptance ideas.

The canonical output is `examples/output.json`. It is the normalized review package consumed by the web app. `scripts/build.mjs` converts the input into that output without a network call.

```text
node scripts/build.mjs
node scripts/validate.mjs
```

## Skill

`skills/prd-workbench/SKILL.md` describes the reusable workflow for agents. It is domain-neutral and does not depend on this demo's sample product.

## License

MIT. See `LICENSE`.

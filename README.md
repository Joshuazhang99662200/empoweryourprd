<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/brand/brand-lockup-dark.svg" />
    <img src="assets/brand/brand-lockup.svg" alt="Empower Your PRD" width="760" />
  </picture>
</p>

<p align="center">
  <a href="https://github.com/Joshuazhang99662200/empoweryourprd/stargazers"><img src="https://img.shields.io/github/stars/Joshuazhang99662200/empoweryourprd?style=flat-square&color=6c805d" alt="GitHub stars" /></a>
  <img src="https://img.shields.io/badge/Agent%20Skill-prd--workbench-6c805d?style=flat-square" alt="Agent Skill" />
  <img src="https://img.shields.io/badge/Output-Interactive%20Review%20Package-6c805d?style=flat-square" alt="Output" />
  <img src="https://img.shields.io/badge/License-MIT-6c805d?style=flat-square" alt="MIT License" />
</p>

<p align="center">
  <a href="./README.zh-CN.md">简体中文</a> · <strong>English</strong>
</p>

**From raw product material to a reviewable web-app package.**

An open-source, domain-neutral workbench. Each screen keeps the PRD, implementation spec, change record, and acceptance conditions together with a small interactive preview.

## What it produces

- **PRD** explains who uses a screen, when they use it, and the outcome they need.
- **Spec** describes triggers, system responses, validation, permissions, persistence, and error boundaries.
- **Changes** records supplied behavior, proposed behavior, rationale, and open decisions.
- **Acceptance** turns the target into reproducible success, permission, and boundary checks.
- **State links** connect workflow states to screens and preview targets without sending data or mutating a backend.

The repository is intentionally generic. Replace the sample input with your own product material and keep source facts separate from proposals.

## How it works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/diagrams/prd-workflow-dark.svg" />
    <img src="assets/diagrams/prd-workflow.svg" alt="PRD workbench: product material, screen-level specification, interactive review and validation" width="1000" />
  </picture>
</p>

## Interactive demo

[Download the standalone HTML demo](https://github.com/Joshuazhang99662200/empoweryourprd/raw/refs/heads/main/examples/demo.html) and open it in your browser. No server, installation, or network connection is needed.

The bundled Team Planner example includes three screens. Switch between PRD, Spec, Changes, and Acceptance; open the State map to navigate between screens. Review marks are local and do not change a backend.

## Getting started

### Install as a Skill

For Codex or another compatible agent environment, copy or clone this repository into the local skills directory.

```powershell
git clone <your-fork-url> "$env:USERPROFILE\\.codex\\skills\\prd-workbench"
```

The reusable instructions are in [`skills/prd-workbench/SKILL.md`](skills/prd-workbench/SKILL.md). The root [`SKILL.md`](SKILL.md) is included for tools that discover Skills from the repository root. [`agents/openai.yaml`](agents/openai.yaml) provides agent metadata.

### Quick start

The project has no runtime dependency or network requirement.

```text
node scripts/build.mjs
node scripts/validate.mjs
python -m http.server 8080
```

Open `http://localhost:8080/app/` after starting the server. The app reads [`examples/output.json`](examples/output.json) and works offline.

For a multi-page package, the screen strip switches pages and the **State map** button renders each `stateLinks` entry as a local jump. A jump changes the selected screen and URL hash. It does not submit a transition or call a service.

Build any compatible input package into a separate output file.

```text
node scripts/build.mjs --input examples/multi-page-input.json --output examples/multi-page-output.json
node scripts/validate.mjs --input examples/multi-page-output.json
```

## Input template

Start from [`templates/input.template.json`](templates/input.template.json). It contains four layers.

1. `product` identifies the product and the intended outcome.
2. `sourceNotes` preserves supplied observations and where they came from.
3. `screens` groups material by screen or workflow step.
4. Each screen includes the current behavior, proposed behavior, open questions, spec rows, acceptance ideas, preview targets, and source ids.

Do not turn an unresolved assumption into a confirmed rule. Keep it in `openQuestions` until an owner decides it.

## Output template

[`templates/output.template.json`](templates/output.template.json) shows the normalized shape consumed by the app. [`docs/output-contract.md`](docs/output-contract.md) describes the contract in plain language.

The output is generated locally by [`scripts/build.mjs`](scripts/build.mjs). It contains no network calls and does not add customer records or reviewer check marks.

## Examples

- [`examples/input.json`](examples/input.json) and [`examples/output.json`](examples/output.json) are the smallest working example.
- [`examples/multi-page-input.json`](examples/multi-page-input.json) demonstrates a three-screen workflow. Build it with the command above to create `multi-page-output.json`.
- [`templates/README.template.md`](templates/README.template.md) is a reusable README skeleton for a derived project.

## Repository layout

| Path | Purpose |
| --- | --- |
| `app/` | Offline review surface with prototype, PRD, Spec, Changes, and Acceptance tabs |
| `skills/prd-workbench/` | Reusable agent workflow |
| `templates/` | Input, output, and README templates |
| `examples/` | Single-page and multi-page fixtures |
| `scripts/` | Build and validation commands |
| `docs/` | Output contract and release checklist |
| `agents/` | Agent discovery metadata |

## Validate before publishing

```text
node scripts/build.mjs
node scripts/validate.mjs
node scripts/build.mjs --input examples/multi-page-input.json --output examples/multi-page-output.json
node scripts/validate.mjs --input examples/multi-page-output.json
```

The same checks run in GitHub Actions. Use [`docs/release-checklist.md`](docs/release-checklist.md) before creating a release or publishing a fork.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Keep examples synthetic, preserve source traceability, and update the templates when the output contract changes.

## License

MIT. See [`LICENSE`](LICENSE).

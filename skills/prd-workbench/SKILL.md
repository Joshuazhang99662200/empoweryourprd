---
name: prd-workbench
description: Turn raw product material into one reviewable web-app specification with a prototype preview, PRD, implementation spec, change log, and acceptance checklist. Use when a user wants an interactive PRD, a Dev Spec, a product review workspace, or a source-to-spec handoff.
---

# PRD Workbench

## Purpose

Create a single review package that lets a product person operate the relevant screen while reading the specification for that screen. Keep source facts, proposed behavior, and open decisions separate.

## Required input

Normalize the user's material into one input object. Preserve original wording in `sourceNotes` and record where each note came from.

```json
{
  "product": { "name": "", "summary": "" },
  "sourceNotes": [{ "id": "S-01", "text": "", "source": "" }],
  "screens": [{
    "id": "SCR-01",
    "title": "",
    "goal": "",
    "currentBehavior": "",
    "proposedBehavior": "",
    "openQuestions": [],
    "spec": [],
    "acceptance": []
  }]
}
```

Do not invent a confirmed rule when the source is incomplete. Put the uncertainty in `openQuestions`.

## Produce one output package

Generate one normalized output object. Each screen must contain these final sections.

1. `prd` states who uses the screen, in what situation, and what outcome they need.
2. `spec` lists trigger, response, fields, validation, error handling, permissions, and persistence behavior.
3. `changes` records current behavior, proposed behavior, rationale, and unresolved decisions.
4. `acceptance` contains reproducible success, failure, boundary, and cancel or retry checks.

Add `prototypeTargets` for selectors or named regions that exist in the preview. Do not create a target for a proposed control that is absent from the preview. Mark it `proposedOnly` instead.

```json
{
  "version": "0.1.0",
  "product": { "name": "", "summary": "" },
  "screens": [{
    "id": "SCR-01",
    "title": "",
    "prd": { "scenario": "", "goal": "", "path": [] },
    "spec": [{ "trigger": "", "systemResponse": "", "constraints": [] }],
    "changes": { "current": "", "proposed": "", "reason": "", "openQuestions": [] },
    "acceptance": [{ "kind": "success", "steps": [], "expected": "" }],
    "prototypeTargets": [{ "label": "", "selector": "", "proposedOnly": false }],
    "sources": ["S-01"]
  }],
  "stateLinks": []
}
```

## Page layout

Use a three-part application shell.

- Top bar contains product name, version, source status, and an action to open the plan.
- Left workspace contains the interactive prototype or source preview. Clicking a control can select a screen or a target region.
- Right inspector contains the selected screen and four tabs named `PRD`, `Spec`, `Changes`, and `Acceptance`.
- The inspector header shows screen id, title, and unresolved questions.
- The footer offers a screen-scoped handoff action. It copies only the selected screen's normalized content and source ids.
- A state map may open as a dialog. Every state node links to a screen and a preview target. A link may select a source screen, show a proposed-only note, or open a transition table.

On narrow screens, show the inspector first and provide an explicit button to view the prototype. The prototype must remain readable without horizontal clipping.

## Interaction contract

1. Selecting a screen updates the inspector, URL hash, and prototype target together.
2. Selecting a note highlights an existing prototype target. If no target exists, show `Proposed only` and keep the preview unchanged.
3. Switching tabs never mutates the product data.
4. Acceptance checks are local review marks. They do not represent a release approval.
5. Copy and export actions omit customer records, temporary form values, and reviewer-only check marks unless the user explicitly includes them.
6. State links must preserve the selected screen when the dialog closes. They must never submit an approval, send a notification, call an external service, or mutate a backend.

## Workflow

1. Read the raw input and list its sources.
2. Group material by screen, workflow step, or user goal.
3. Write the PRD section in plain language.
4. Expand the Spec section into observable system behavior.
5. Compare current and proposed behavior in Changes.
6. Write three or more reproducible Acceptance checks per screen.
7. Map only real preview targets. Mark missing targets as proposed-only.
8. Build one normalized output package.
9. Validate required fields, unique ids, source references, and target links.
10. Render the package in the web app and test desktop, narrow viewport, hash navigation, copy scope, and state links.

## Quality checks

- Every screen has a goal, scenario, path, spec, changes, acceptance, and source ids.
- Acceptance covers success, failure or permission, and boundary or cancel behavior.
- Current behavior is labeled as observed or supplied input. Proposed behavior is labeled as a proposal.
- Every error path states what remains unchanged.
- Every external action states whether it is simulated, pending, or connected.
- No screen link points to a missing target.
- The output can be rendered offline.

# Release checklist

## Repository

- [ ] `README.md` explains installation, input, output, examples, and validation.
- [ ] Root `SKILL.md` and `agents/openai.yaml` describe the same skill.
- [ ] `LICENSE` is present.
- [ ] No private source files, credentials, customer records, or company-specific terms are included.

## Data contract

- [ ] Every page has a stable id.
- [ ] Every page has `prd`, `spec`, `changes`, and `acceptance`.
- [ ] Every acceptance set covers success, permission or failure, and boundary or cancel behavior.
- [ ] Every source id exists in `sourceNotes`.
- [ ] Every preview target either has a real selector or is explicitly `proposedOnly`.

## Web app

- [ ] The preview and inspector remain usable at desktop and narrow widths.
- [ ] Four tabs render for every page.
- [ ] Acceptance marks stay local to the browser.
- [ ] Copy handoff contains only the selected page's normalized data.
- [ ] No external network is needed for the sample app.

## Publication

- [ ] Run `node scripts/build.mjs`.
- [ ] Run `node scripts/validate.mjs`.
- [ ] Run the browser smoke test or manually inspect `app/`.
- [ ] Review the generated diff before publishing.
- [ ] Tag a version after the first public release.

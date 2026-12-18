import { readFile } from 'node:fs/promises';

const args = process.argv.slice(2);
const getArg = (name, fallback) => {
  const index = args.indexOf(name);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
};

const outputPath = getArg('--input', 'examples/output.json');
const output = JSON.parse(await readFile(new URL(`../${outputPath}`, import.meta.url), 'utf8'));
const errors = [];
const ids = new Set();
const sourceIds = new Set((output.sourceNotes ?? []).map((note) => note.id));

if (!output.version || !output.product?.name) errors.push('version and product.name are required');
if (!Array.isArray(output.screens) || output.screens.length === 0) errors.push('at least one screen is required');
if (!Array.isArray(output.sourceNotes)) errors.push('sourceNotes must be an array');
for (const screen of output.screens ?? []) {
  if (!screen.id || ids.has(screen.id)) errors.push(`duplicate or missing screen id: ${screen.id}`);
  ids.add(screen.id);
  for (const key of ['prd', 'spec', 'changes', 'acceptance', 'prototypeTargets', 'sources']) {
    if (screen[key] === undefined) errors.push(`${screen.id} is missing ${key}`);
  }
  if (!screen.prd?.scenario || !screen.prd?.goal || !Array.isArray(screen.prd?.path) || screen.prd.path.length === 0) {
    errors.push(`${screen.id} needs prd scenario, goal, and path`);
  }
  for (const key of ['current', 'proposed', 'reason', 'openQuestions']) {
    if (screen.changes?.[key] === undefined) errors.push(`${screen.id} changes is missing ${key}`);
  }
  if (!Array.isArray(screen.sources) || screen.sources.length === 0) errors.push(`${screen.id} needs at least one source id`);
  for (const sourceId of screen.sources ?? []) {
    if (!sourceIds.has(sourceId)) errors.push(`${screen.id} references missing source id ${sourceId}`);
  }
  const kinds = new Set((screen.acceptance ?? []).map((item) => item.kind));
  for (const kind of ['success', 'permission', 'boundary']) {
    if (!kinds.has(kind)) errors.push(`${screen.id} is missing ${kind} acceptance`);
  }
  for (const item of screen.acceptance ?? []) {
    if (!item.kind || !Array.isArray(item.steps) || item.steps.length === 0 || !item.expected) {
      errors.push(`${screen.id} has an incomplete acceptance check`);
    }
  }
  for (const target of screen.prototypeTargets ?? []) {
    if (!target.proposedOnly && !target.selector) errors.push(`${screen.id} has a target without selector`);
  }
}

const screenIds = new Set((output.screens ?? []).map((screen) => screen.id));
for (const link of output.stateLinks ?? []) {
  if (!link.from || !screenIds.has(link.from)) errors.push(`state link has missing from screen ${link.from}`);
  if (!link.to || !screenIds.has(link.to)) errors.push(`state link has missing to screen ${link.to}`);
  if (!link.label) errors.push('state link needs a label');
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Valid output: ${output.screens.length} screen(s), ${output.screens.reduce((n, s) => n + s.acceptance.length, 0)} acceptance checks`);
}

import { readFile } from 'node:fs/promises';

const output = JSON.parse(await readFile(new URL('../examples/output.json', import.meta.url), 'utf8'));
const errors = [];
const ids = new Set();

if (!output.version || !output.product?.name) errors.push('version and product.name are required');
for (const screen of output.screens ?? []) {
  if (!screen.id || ids.has(screen.id)) errors.push(`duplicate or missing screen id: ${screen.id}`);
  ids.add(screen.id);
  for (const key of ['prd', 'spec', 'changes', 'acceptance', 'prototypeTargets', 'sources']) {
    if (screen[key] === undefined) errors.push(`${screen.id} is missing ${key}`);
  }
  const kinds = new Set((screen.acceptance ?? []).map((item) => item.kind));
  for (const kind of ['success', 'permission', 'boundary']) {
    if (!kinds.has(kind)) errors.push(`${screen.id} is missing ${kind} acceptance`);
  }
  for (const target of screen.prototypeTargets ?? []) {
    if (!target.proposedOnly && !target.selector) errors.push(`${screen.id} has a target without selector`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Valid output: ${output.screens.length} screen(s), ${output.screens.reduce((n, s) => n + s.acceptance.length, 0)} acceptance checks`);
}

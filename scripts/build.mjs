import { readFile, writeFile } from 'node:fs/promises';

const input = JSON.parse(await readFile(new URL('../examples/input.json', import.meta.url), 'utf8'));

const output = {
  version: '0.1.0',
  product: input.product,
  screens: input.screens.map((screen) => ({
    id: screen.id,
    title: screen.title,
    prd: {
      scenario: screen.scenario,
      goal: screen.goal,
      path: screen.path
    },
    spec: screen.spec,
    changes: {
      current: screen.currentBehavior,
      proposed: screen.proposedBehavior,
      reason: 'Make the intended outcome visible while reviewing the screen.',
      openQuestions: screen.openQuestions
    },
    acceptance: screen.acceptance,
    prototypeTargets: screen.prototypeTargets,
    sources: screen.sources
  })),
  stateLinks: []
};

await writeFile(new URL('../examples/output.json', import.meta.url), `${JSON.stringify(output, null, 2)}\n`);
console.log(`Built ${output.screens.length} screen(s) into examples/output.json`);

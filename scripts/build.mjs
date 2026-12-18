import { readFile, writeFile } from 'node:fs/promises';

const args = process.argv.slice(2);
const getArg = (name, fallback) => {
  const index = args.indexOf(name);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
};

const inputPath = getArg('--input', 'examples/input.json');
const outputPath = getArg('--output', 'examples/output.json');
const input = JSON.parse(await readFile(new URL(`../${inputPath}`, import.meta.url), 'utf8'));

const output = {
  version: '0.1.0',
  product: input.product,
  sourceNotes: input.sourceNotes ?? [],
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
  stateLinks: input.stateLinks ?? []
};

await writeFile(new URL(`../${outputPath}`, import.meta.url), `${JSON.stringify(output, null, 2)}\n`);
console.log(`Built ${output.screens.length} screen(s) into ${outputPath}`);

/**
 * Runs every lab solution in the same Pyodide runtime used by the browser and
 * writes the reference stdout for output-checked labs to src/data/expected.json.
 *
 *   npm run validate:labs
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadPyodide } from 'pyodide';
import { chapters } from '../src/data/index.ts';

const expects = (text: string) =>
  text
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.replace(/\s+$/, ''))
    .join('\n')
    .trim();

function stripComments(code: string): string {
  return code.replace(/#.*$/gm, '');
}

const py = await loadPyodide();
await py.loadPackage(['pandas', 'matplotlib', 'micropip']);
await py.runPythonAsync(`import os
os.chdir("/home/pyodide")
for _d in ("data", "workspace", "output"):
    os.makedirs(_d, exist_ok=True)
`);
py.FS.writeFile('/home/pyodide/data/jobs.csv', fs.readFileSync(path.resolve('src/data/jobs.csv'), 'utf8'));

await py.runPythonAsync(`import micropip
await micropip.install(["seaborn", "openpyxl"])
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
`);

let stdout: string[] = [];
let stderr: string[] = [];
py.setStdout({ batched: (line: string) => stdout.push(line) });
py.setStderr({ batched: (line: string) => stderr.push(line) });

async function resetDirs() {
  await py.runPythonAsync(`import os, shutil
for _d in ("workspace", "output"):
    shutil.rmtree(_d, ignore_errors=True)
    os.makedirs(_d, exist_ok=True)
`);
}

interface RunOutcome {
  output: string;
  error: string | null;
  stderr: string;
  figures: number;
}

async function runInFreshNamespace(code: string): Promise<RunOutcome> {
  await resetDirs();
  stdout = [];
  stderr = [];
  let error: string | null = null;
  const ns = py.toPy({});
  try {
    await py.runPythonAsync(code, { globals: ns });
  } catch (caught) {
    const raw = String(caught);
    const lines = raw.split('\n').map((line) => line.trimEnd());
    error = lines.slice(-6).join('\n');
  } finally {
    try {
      ns.destroy();
    } catch {
      // Ignore proxy cleanup errors.
    }
  }
  let figures = 0;
  try {
    figures = await py.runPythonAsync(
      'import matplotlib.pyplot as plt\n_fb_n = len(plt.get_fignums())\nplt.close("all")\n_fb_n',
    );
  } catch {
    figures = 0;
  }
  return { output: expects(stdout.join('\n')), error, stderr: stderr.join('\n').trim(), figures };
}

const expected: Record<string, string> = {};
const failures: string[] = [];
let labTotal = 0;
let checkedLabs = 0;
let projectRuns = 0;

for (const chapter of chapters) {
  for (const exercise of chapter.exercises ?? []) {
    labTotal += 1;
    const context = exercise.context ?? chapter.context ?? '';
    const code = context ? `${context}\n${exercise.solution}` : exercise.solution;
    const outcome = await runInFreshNamespace(code);
    const usesPlots = /\bmatplotlib\b/.test(code);
    const problems: string[] = [];

    if (outcome.error) problems.push(`runtime error: ${outcome.error}`);

    if (exercise.checks?.length) {
      const stripped = stripComments(exercise.solution);
      for (const pattern of exercise.checks) {
        if (!new RegExp(pattern, 'm').test(stripped)) {
          problems.push(`missing code pattern: ${pattern}`);
        }
      }
      if (usesPlots && outcome.figures === 0) problems.push('expected a matplotlib figure, but none was open');
      if (usesPlots && outcome.figures > 1) problems.push(`expected one figure, found ${outcome.figures}`);
    } else {
      if (!outcome.error && !outcome.output) problems.push('no stdout for an output-checked lab');
      expected[exercise.id] = outcome.output;
    }

    if (problems.length) {
      failures.push(`${exercise.id} ${exercise.title} [${chapter.id}]\n  - ${problems.join('\n  - ')}`);
      console.log(`FAIL ${exercise.id} ${exercise.title}`);
      for (const problem of problems) console.log(`     ${problem.split('\n')[0]}`);
    } else {
      checkedLabs += 1;
    }
  }

  for (const [index, block] of chapter.blocks.entries()) {
    if (block.type !== 'code' || !block.runnable) continue;
    projectRuns += 1;
    const context = chapter.context ?? '';
    const code = context ? `${context}\n${block.code}` : block.code;
    const outcome = await runInFreshNamespace(code);
    if (outcome.error) {
      failures.push(`Project code ${chapter.id} block ${index + 1}\n  - ${outcome.error}`);
      console.log(`FAIL project ${chapter.id} block ${index + 1}`);
    } else {
      console.log(`ok   project ${chapter.id} block ${index + 1} (figures: ${outcome.figures})`);
    }
  }
}

fs.writeFileSync('src/data/expected.json', `${JSON.stringify(expected, null, 2)}\n`);

console.log('');
console.log(`Labs found: ${labTotal}`);
console.log(`Labs passing: ${checkedLabs}`);
console.log(`Project runnable blocks passing: ${projectRuns - failures.filter((f) => f.startsWith('Project')).length}/${projectRuns}`);
console.log(`Expected outputs written: ${Object.keys(expected).length}`);
console.log(`Checks-only labs: ${labTotal - Object.keys(expected).length}`);

if (failures.length) {
  console.error(`\n${failures.length} failure(s):\n`);
  for (const failure of failures) console.error(failure);
  process.exitCode = 1;
}

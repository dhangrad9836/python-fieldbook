import jobsCsv from '../data/jobs.csv?raw';

/**
 * Lazy Python runtime for the browser labs.
 *
 * Pyodide is loaded from a CDN on the first Run/Check click. The bundled CSV is
 * written into the virtual filesystem at data/jobs.csv, and every run happens
 * in a fresh Python namespace. Nothing leaves the browser.
 */

const PYODIDE_VERSION = '0.29.5';
const PYODIDE_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

export interface RunResult {
  stdout: string;
  stderr: string;
  error: string | null;
  figures: string[];
  durationMs: number;
}

export interface RunOptions {
  context?: string;
  onStatus?: (status: string) => void;
}

type Pyodide = any;

let pyodidePromise: Promise<Pyodide> | null = null;
const readyPackages = new Set<string>();
let aggConfigured = false;

const CORE_PACKAGES = ['pandas', 'numpy', 'matplotlib', 'scipy'] as const;
const THIRD_PARTY_PACKAGES = ['seaborn', 'openpyxl'] as const;

function detectWanted(code: string): Set<string> {
  const wanted = new Set<string>();
  for (const name of [...CORE_PACKAGES, ...THIRD_PARTY_PACKAGES]) {
    if (new RegExp(`\\b${name}\\b`).test(code)) wanted.add(name);
  }
  if (/\b(to_excel|read_excel|ExcelWriter)\b/.test(code)) wanted.add('openpyxl');
  return wanted;
}

async function bootPyodide(onStatus?: (status: string) => void): Promise<Pyodide> {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      onStatus?.('Downloading the Python runtime…');
      const module = (await import(/* @vite-ignore */ `${PYODIDE_BASE}pyodide.mjs`)) as {
        loadPyodide: (options: { indexURL: string }) => Promise<Pyodide>;
      };
      onStatus?.('Starting Python…');
      const py = await module.loadPyodide({ indexURL: PYODIDE_BASE });
      await py.runPythonAsync(`import os
os.chdir("/home/pyodide")
for _fb_dir in ("data", "workspace", "output"):
    os.makedirs(_fb_dir, exist_ok=True)
`);
      py.FS.writeFile('/home/pyodide/data/jobs.csv', jobsCsv);
      return py;
    })().catch((error) => {
      pyodidePromise = null;
      throw error;
    });
  }
  return pyodidePromise;
}

async function ensurePackages(
  py: Pyodide,
  wanted: Set<string>,
  onStatus?: (status: string) => void,
): Promise<void> {
  const thirdParty = THIRD_PARTY_PACKAGES.filter((name) => wanted.has(name) && !readyPackages.has(name));
  const required = new Set<string>(CORE_PACKAGES.filter((name) => wanted.has(name)));
  if (thirdParty.length > 0) {
    required.add('pandas');
    required.add('numpy');
    if (thirdParty.includes('seaborn')) required.add('matplotlib');
  }

  const missing = [...required].filter((name) => !readyPackages.has(name));
  if (missing.length > 0) {
    onStatus?.(`Loading ${missing.join(', ')}…`);
    await py.loadPackage(missing);
    missing.forEach((name) => readyPackages.add(name));
  }

  if (thirdParty.length > 0) {
    if (!readyPackages.has('micropip')) {
      onStatus?.('Loading the package installer…');
      await py.loadPackage('micropip');
      readyPackages.add('micropip');
    }
    onStatus?.(`Installing ${thirdParty.join(' and ')}… (first time only)`);
    await py.runPythonAsync(`import micropip
await micropip.install(${JSON.stringify(thirdParty)})
`);
    thirdParty.forEach((name) => readyPackages.add(name));
  }

  if (!aggConfigured && (wanted.has('matplotlib') || thirdParty.includes('seaborn'))) {
    await py.runPythonAsync(`import matplotlib
matplotlib.use("Agg")
`);
    aggConfigured = true;
  }
}

async function collectFigures(py: Pyodide): Promise<string[]> {
  try {
    const encoded = await py.runPythonAsync(`import base64, io, json
def _fb_collect_figures():
    import matplotlib.pyplot as plt
    images = []
    for number in plt.get_fignums():
        figure = plt.figure(number)
        buffer = io.BytesIO()
        figure.savefig(buffer, format="png", dpi=110, bbox_inches="tight", facecolor="white")
        images.append(base64.b64encode(buffer.getvalue()).decode("ascii"))
        plt.close(figure)
    return json.dumps(images)
_fb_collect_figures()
`);
    const parsed = JSON.parse(String(encoded));
    return Array.isArray(parsed) ? parsed.map((item: string) => `data:image/png;base64,${item}`) : [];
  } catch {
    return [];
  }
}

function cleanPythonError(raw: string): string {
  const lines = raw
    .replace(/^PythonError:\s*/, '')
    .split('\n')
    .map((line) => line.replace(/\s+$/, ''));
  while (lines.length > 0 && lines[0].trim() === '') lines.shift();
  return lines.slice(-16).join('\n').trim();
}

export const LAB_RESET_SCRIPT = `import os, shutil
for _fb_clean in ("workspace", "output"):
    shutil.rmtree(_fb_clean, ignore_errors=True)
    os.makedirs(_fb_clean, exist_ok=True)
`;

export async function runPython(code: string, options: RunOptions = {}): Promise<RunResult> {
  const { context = '', onStatus } = options;
  const start = performance.now();
  const py = await bootPyodide(onStatus);

  const fullCode = context ? `${context}\n${code}` : code;
  const wanted = detectWanted(fullCode);
  await ensurePackages(py, wanted, onStatus);
  await py.runPythonAsync(LAB_RESET_SCRIPT);

  const stdoutLines: string[] = [];
  const stderrLines: string[] = [];
  py.setStdout({ batched: (line: string) => stdoutLines.push(line) });
  py.setStderr({ batched: (line: string) => stderrLines.push(line) });

  onStatus?.('Running code…');
  let error: string | null = null;
  const namespace = py.toPy({});
  try {
    await py.runPythonAsync(fullCode, { globals: namespace });
  } catch (caught) {
    error = cleanPythonError(String(caught));
  } finally {
    try {
      namespace.destroy();
    } catch {
      // Ignore proxy cleanup errors.
    }
  }

  const figures = wanted.has('matplotlib') || wanted.has('seaborn') ? await collectFigures(py) : [];

  return {
    stdout: stdoutLines.join('\n'),
    stderr: stderrLines.join('\n'),
    error,
    figures,
    durationMs: Math.round(performance.now() - start),
  };
}

export function normalizeOutput(text: string): string {
  return text
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.replace(/\s+$/, ''))
    .join('\n')
    .trim();
}

export function stripComments(code: string): string {
  return code.replace(/#.*$/gm, '');
}

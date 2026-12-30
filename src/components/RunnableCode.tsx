import { useState } from 'react';
import { Loader2, Play } from 'lucide-react';
import { CodeBlock } from './CodeBlock';
import { RunOutput } from './RunOutput';
import { runPython, type RunResult } from '../lib/pythonRunner';

interface RunnableCodeProps {
  code: string;
  context?: string;
  caption?: string;
  lang?: string;
  runLabel?: string;
}

/** A static code block with a Run button, used for capstone walkthroughs and checks. */
export function RunnableCode({
  code,
  context = '',
  caption,
  lang = 'python',
  runLabel = 'Run solution in browser',
}: RunnableCodeProps) {
  const [result, setResult] = useState<RunResult | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [running, setRunning] = useState(false);

  const run = async () => {
    if (running) return;
    setRunning(true);
    setResult(null);
    setStatus('Starting Python…');
    try {
      const output = await runPython(code, { context, onStatus: setStatus });
      setResult(output);
    } catch (error) {
      setResult({
        stdout: '',
        stderr: '',
        error: `Could not start the Python runtime.\n${String(error)}`,
        figures: [],
        durationMs: 0,
      });
    } finally {
      setRunning(false);
      setStatus(null);
    }
  };

  return (
    <div className="runnable-code">
      <CodeBlock code={code} lang={lang} caption={caption} />
      <div className="runnable-actions">
        <button type="button" className="btn btn-primary btn-sm" onClick={run} disabled={running}>
          {running ? <Loader2 size={15} className="spin" aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          {running ? 'Running…' : runLabel}
        </button>
        <span className="runnable-hint">Executes on the bundled 72-row dataset in your browser. The first run may take a few seconds.</span>
      </div>
      {status && <RunOutput status={status} />}
      {result && !running && <RunOutput result={result} />}
    </div>
  );
}

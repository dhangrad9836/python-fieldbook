import { Loader2, Terminal, TriangleAlert } from 'lucide-react';
import type { RunResult } from '../lib/pythonRunner';

interface RunOutputProps {
  result?: RunResult | null;
  status?: string | null;
}

function formatDuration(ms: number): string {
  return ms < 1000 ? `${ms} ms` : `${(ms / 1000).toFixed(1)} s`;
}

export function RunOutput({ result, status }: RunOutputProps) {
  if (status) {
    return (
      <div className="run-output run-output-status" role="status" aria-live="polite">
        <Loader2 size={16} className="spin" aria-hidden="true" />
        <span>{status}</span>
        <span className="run-status-hint">The first run downloads Python, so it can take a few seconds.</span>
      </div>
    );
  }

  if (!result) return null;

  const hasStdout = result.stdout.trim().length > 0;
  const hasError = Boolean(result.error);
  const hasFigures = result.figures.length > 0;
  const hasStderr = result.stderr.trim().length > 0;

  return (
    <div className="run-output" aria-live="polite">
      {hasError && (
        <div className="run-panel run-panel-error">
          <div className="run-panel-head">
            <span>
              <TriangleAlert size={14} aria-hidden="true" /> Error
            </span>
          </div>
          <pre>{result.error}</pre>
        </div>
      )}

      {hasStdout && (
        <div className="run-panel run-panel-stdout">
          <div className="run-panel-head">
            <span>
              <Terminal size={14} aria-hidden="true" /> Output
            </span>
            <span className="run-time">{formatDuration(result.durationMs)}</span>
          </div>
          <pre>{result.stdout}</pre>
        </div>
      )}

      {hasFigures && (
        <div className="run-figures">
          {result.figures.map((src, index) => (
            <figure key={index} className="run-figure">
              <img src={src} alt={`Chart drawn by your Python code${result.figures.length > 1 ? ` (${index + 1})` : ''}`} />
            </figure>
          ))}
        </div>
      )}

      {hasStderr && !hasError && (
        <details className="run-stderr">
          <summary>Warnings ({result.stderr.split('\n').length} lines)</summary>
          <pre>{result.stderr}</pre>
        </details>
      )}

      {!hasError && !hasStdout && !hasFigures && (
        <div className="run-panel run-panel-empty">
          <div className="run-panel-head">
            <span>
              <Terminal size={14} aria-hidden="true" /> Output
            </span>
            <span className="run-time">{formatDuration(result.durationMs)}</span>
          </div>
          <p>Code ran with no printed output or chart. Use print(...) or draw a plot to see a result.</p>
        </div>
      )}
    </div>
  );
}

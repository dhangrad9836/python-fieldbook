import { useState, type KeyboardEvent } from 'react';
import SimpleCodeEditor from 'react-simple-code-editor';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Database,
  Lightbulb,
  Loader2,
  Play,
  RotateCcw,
  Sparkles,
  TriangleAlert,
} from 'lucide-react';
import expectedJson from '../data/expected.json';
import type { Exercise } from '../data/types';
import { CodeBlock, highlightCode } from './CodeBlock';
import { RichText } from './RichText';
import { RunOutput } from './RunOutput';
import { useProgress } from '../lib/progress';
import { normalizeOutput, runPython, stripComments, type RunResult } from '../lib/pythonRunner';

// Vite's dev pre-bundle can hand back the CommonJS module object instead of the component.
const Editor = ((SimpleCodeEditor as unknown as { default?: typeof SimpleCodeEditor }).default ??
  SimpleCodeEditor) as typeof SimpleCodeEditor;

const EXPECTED = expectedJson as Record<string, string>;

const LEVEL_LABELS: Record<number, string> = {
  1: 'Warm-up',
  2: 'Core',
  3: 'Stretch',
};

interface Feedback {
  kind: 'pass' | 'fail';
  text: string;
}

interface ExerciseLabProps {
  exercise: Exercise;
  chapterContext?: string;
  chapterContextLabel?: string;
}

interface DraftStorage {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
}

function draftStorage(): DraftStorage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function ExerciseLab({ exercise, chapterContext, chapterContextLabel }: ExerciseLabProps) {
  const { isLabDone, markLabDone } = useProgress();
  const [code, setCode] = useState(() => {
    const storage = draftStorage();
    const key = `fieldbook.draft.v1:${exercise.id}`;
    try {
      return storage?.getItem(key) ?? exercise.starter;
    } catch {
      return exercise.starter;
    }
  });
  const [result, setResult] = useState<RunResult | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [checkState, setCheckState] = useState<'idle' | 'passed' | 'failed'>('idle');
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [revealedHints, setRevealedHints] = useState(0);
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);

  const context = exercise.context ?? chapterContext ?? '';
  const contextLabel = exercise.contextLabel ?? chapterContextLabel ?? 'Lab data is preloaded.';
  const expected = EXPECTED[exercise.id];
  const hasOutputCheck = !exercise.checks?.length && expected !== undefined;
  const isPlotLab = /plt\.|matplotlib|sns\./.test(exercise.solution);
  const done = isLabDone(exercise.id);
  const draftKey = `fieldbook.draft.v1:${exercise.id}`;

  const updateCode = (next: string) => {
    setCode(next);
    const storage = draftStorage();
    try {
      if (next === exercise.starter) storage?.removeItem(draftKey);
      else storage?.setItem(draftKey, next);
    } catch {
      // Draft saving is a convenience, not a requirement.
    }
    if (checkState !== 'idle') {
      setCheckState('idle');
      setFeedback(null);
    }
  };

  const resetCode = () => {
    if (code === exercise.starter) return;
    setCode(exercise.starter);
    try {
      draftStorage()?.removeItem(draftKey);
    } catch {
      // Ignore storage errors.
    }
    setCheckState('idle');
    setFeedback(null);
    setResult(null);
  };

  const execute = async (): Promise<RunResult> => {
    setIsRunning(true);
    setResult(null);
    setStatus('Starting Python…');
    try {
      const output = await runPython(code, { context, onStatus: setStatus });
      setResult(output);
      return output;
    } catch (error) {
      const failure: RunResult = {
        stdout: '',
        stderr: '',
        error: `Could not start the Python runtime.\n${String(error)}`,
        figures: [],
        durationMs: 0,
      };
      setResult(failure);
      return failure;
    } finally {
      setIsRunning(false);
      setStatus(null);
    }
  };

  const handleRun = async () => {
    if (isRunning) return;
    await execute();
  };

  const handleCheck = async () => {
    if (isRunning) return;
    setCheckState('idle');
    setFeedback(null);
    const output = await execute();

    if (output.error) {
      setCheckState('failed');
      setFeedback({
        kind: 'fail',
        text: 'The code stopped with an error. Read the last line, fix it, and run your check again.',
      });
      return;
    }

    const problems: string[] = [];

    if (exercise.checks?.length) {
      const stripped = stripComments(code);
      const missingPattern = exercise.checks.some((pattern) => {
        try {
          return !new RegExp(pattern, 'm').test(stripped);
        } catch {
          return true;
        }
      });
      if (missingPattern) {
        problems.push('The code runs, but it is missing part of the task. Re-read the prompt and check each method call.');
      }
      if (isPlotLab && output.figures.length === 0) {
        problems.push('No chart was drawn. Make sure your code creates a figure and ends with plt.show().');
      }
    } else if (expected !== undefined) {
      if (normalizeOutput(output.stdout) !== normalizeOutput(expected)) {
        problems.push('Your output does not match the target yet. Compare both line by line: spelling, spacing, and number formatting all count.');
      }
    }

    if (problems.length > 0) {
      setCheckState('failed');
      setFeedback({ kind: 'fail', text: problems[0] });
      return;
    }

    markLabDone(exercise.id);
    setCheckState('passed');
    setFeedback({
      kind: 'pass',
      text:
        exercise.checks?.length && isPlotLab
          ? 'The code runs and draws the chart. Lab complete!'
          : 'Your output matches. Lab complete!',
    });
  };

  const handleEditorKeyDown = (event: KeyboardEvent<HTMLTextAreaElement | HTMLDivElement>) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      const target = event.currentTarget as HTMLTextAreaElement;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const next = `${code.slice(0, start)}    ${code.slice(end)}`;
      updateCode(next);
      window.requestAnimationFrame(() => {
        target.selectionStart = start + 4;
        target.selectionEnd = start + 4;
      });
      return;
    }
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      void handleCheck();
    }
  };

  const hasMoreHints = revealedHints < exercise.hints.length;

  return (
    <article className={`lab-card${done ? ' is-done' : ''}`} id={`lab-${exercise.id}`}>
      <header className="lab-head">
        <div className="lab-kicker">
          <span className={`level-badge level-${exercise.level}`}>
            <i aria-hidden="true" />
            {LEVEL_LABELS[exercise.level]}
          </span>
          <span className="lab-number">Lab {exercise.id}</span>
          {done && (
            <span className="lab-done-chip">
              <CheckCircle2 size={13} aria-hidden="true" /> Passed
            </span>
          )}
        </div>
        <h3 className="lab-title">{exercise.title}</h3>
      </header>

      <div className="lab-prompt">
        <RichText text={exercise.prompt} />
      </div>

      {context && (
        <details className="lab-context">
          <summary>
            <Database size={14} aria-hidden="true" />
            <span>{contextLabel}</span>
            <span className="lab-context-cta">View setup</span>
          </summary>
          <CodeBlock code={context} lang="python" caption="Preloaded for this lab" compact />
        </details>
      )}

      {exercise.note && <p className="lab-note">{exercise.note}</p>}

      {hasOutputCheck && expected !== undefined && expected.trim().length > 0 && (
        <div className="target-output">
          <div className="target-head">
            <span>Target output</span>
            <span className="target-note">Your printed output must match this</span>
          </div>
          <pre>{expected}</pre>
        </div>
      )}

      {exercise.checks?.length && isPlotLab && (
        <p className="lab-plot-hint">
          Chart lab: your result is drawn below the editor. Check answer checks that the right plotting calls are present and that a figure is produced.
        </p>
      )}

      <div className="editor-shell">
        <div className="editor-bar">
          <span className="editor-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="editor-file">lab_{exercise.id}.py</span>
          <span className="editor-runtime">Python · runs in your browser</span>
        </div>
        <Editor
          value={code}
          onValueChange={updateCode}
          highlight={(value) => highlightCode(value, 'python')}
          padding={18}
          textareaId={`code-${exercise.id}`}
          onKeyDown={handleEditorKeyDown}
          className="code-editor"
          textareaClassName="code-editor-textarea"
          preClassName="code-editor-pre"
          style={{
            fontFamily: "'DM Mono', ui-monospace, 'SFMono-Regular', Consolas, monospace",
            fontSize: '13.5px',
            lineHeight: 1.65,
            minHeight: '156px',
          }}
        />
      </div>

      <div className="lab-actions">
        <button type="button" className="btn btn-primary" onClick={() => void handleCheck()} disabled={isRunning}>
          {isRunning ? <Loader2 size={16} className="spin" aria-hidden="true" /> : <CheckCircle2 size={16} aria-hidden="true" />}
          {isRunning ? 'Running…' : 'Check answer'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => void handleRun()} disabled={isRunning}>
          {isRunning ? <Loader2 size={16} className="spin" aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          Run code
        </button>
        <button
          type="button"
          className="icon-btn"
          onClick={resetCode}
          disabled={isRunning || code === exercise.starter}
          aria-label="Reset code to the starter"
          title="Reset code to the starter"
        >
          <RotateCcw size={16} aria-hidden="true" />
        </button>
        <span className="lab-shortcut">Ctrl/⌘ + Enter checks your answer</span>
      </div>

      {feedback && (
        <div className={`check-feedback ${feedback.kind === 'pass' ? 'is-pass' : 'is-fail'}`} role="status">
          {feedback.kind === 'pass' ? (
            <Sparkles size={17} aria-hidden="true" />
          ) : (
            <TriangleAlert size={17} aria-hidden="true" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {status && <RunOutput status={status} />}
      {result && !status && <RunOutput result={result} />}

      <div className="lab-helpers">
        <div className="hints-area">
          {hasMoreHints && (
            <button
              type="button"
              className="text-btn hint-btn"
              onClick={() => setRevealedHints((count) => Math.min(count + 1, exercise.hints.length))}
            >
              <Lightbulb size={15} aria-hidden="true" />
              {revealedHints === 0 ? 'Need a hint?' : 'Another hint'}
            </button>
          )}
          {revealedHints > 0 && (
            <ul className="hint-list">
              {exercise.hints.slice(0, revealedHints).map((hint, index) => (
                <li key={index}>
                  <strong>Hint {index + 1}:</strong> <RichText text={hint} />
                </li>
              ))}
            </ul>
          )}
        </div>
        <button
          type="button"
          className="walkthrough-toggle"
          onClick={() => setWalkthroughOpen((open) => !open)}
          aria-expanded={walkthroughOpen}
          aria-controls={`walkthrough-${exercise.id}`}
        >
          <BookOpen size={16} aria-hidden="true" />
          {walkthroughOpen ? 'Hide walkthrough' : 'Show walkthrough'}
          <ChevronDown size={16} aria-hidden="true" className={walkthroughOpen ? 'rotated' : ''} />
        </button>
      </div>

      {walkthroughOpen && (
        <div className="walkthrough" id={`walkthrough-${exercise.id}`}>
          <div className="walkthrough-head">
            <span className="eyebrow">Walkthrough</span>
            <h4>How to think about it</h4>
          </div>
          <ol className="walkthrough-steps">
            {exercise.steps.map((step, index) => (
              <li key={index}>
                <span className="step-number">{index + 1}</span>
                <p>
                  <RichText text={step} />
                </p>
              </li>
            ))}
          </ol>
          <CodeBlock code={exercise.solution} lang="python" caption="Reference solution" />
          <p className="walkthrough-foot">
            Compare the approach, not just the text. Could you explain each line to someone else?
          </p>
        </div>
      )}
    </article>
  );
}

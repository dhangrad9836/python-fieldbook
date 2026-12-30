import { useEffect, useRef, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-bash';
import { Check, Copy } from 'lucide-react';

const LANGUAGE_LABELS: Record<string, string> = {
  python: 'Python',
  py: 'Python',
  bash: 'Terminal',
  sh: 'Terminal',
  shell: 'Terminal',
  markdown: 'Markdown',
  md: 'Markdown',
  text: 'Text',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function highlightCode(code: string, lang = 'python'): string {
  const key = lang.toLowerCase();
  const grammarKey = key === 'py' ? 'python' : ['bash', 'sh', 'shell'].includes(key) ? 'bash' : key;
  const grammar = Prism.languages[grammarKey];
  if (grammar) {
    return Prism.highlight(code, grammar, grammarKey);
  }
  return escapeHtml(code);
}

interface CodeBlockProps {
  code: string;
  lang?: string;
  caption?: string;
  compact?: boolean;
}

export function CodeBlock({ code, lang = 'python', caption, compact = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const label = LANGUAGE_LABELS[lang.toLowerCase()] ?? lang;

  return (
    <figure className={`code-block${compact ? ' code-block-compact' : ''}`}>
      <figcaption className="code-head">
        <span className="code-head-left">
          {!compact && (
            <span className="code-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          )}
          <span className="code-caption">{caption ?? label}</span>
        </span>
        <button type="button" className="code-copy" onClick={copy} aria-label={copied ? 'Copied' : 'Copy code'}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </figcaption>
      <pre className="code-pre" tabIndex={0}>
        <code
          className={`language-${lang}`}
          // The HTML comes from Prism highlighting local book content.
          dangerouslySetInnerHTML={{ __html: highlightCode(code, lang) }}
        />
      </pre>
    </figure>
  );
}

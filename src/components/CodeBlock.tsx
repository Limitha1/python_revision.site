import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  title?: string;
  highlightLine?: number;
  showLineNumbers?: boolean;
  compact?: boolean;
}

const KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await', 'break',
  'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally',
  'for', 'from', 'global', 'if', 'import', 'in', 'is', 'lambda', 'nonlocal',
  'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield',
]);

const BUILTINS = new Set([
  'print', 'input', 'len', 'range', 'int', 'float', 'str', 'bool', 'list',
  'tuple', 'set', 'dict', 'type', 'isinstance', 'id', 'sum', 'min', 'max',
  'sorted', 'reversed', 'enumerate', 'zip', 'map', 'filter', 'any', 'all',
  'abs', 'round', 'pow', 'ord', 'chr', 'bin', 'hex', 'oct', 'open', 'dir',
]);

function tokenizeLine(line: string): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < line.length) {
    // Comment
    if (line[i] === '#') {
      tokens.push(
        <span key={key++} className="text-slate-400 dark:text-slate-500 italic">
          {line.slice(i)}
        </span>
      );
      break;
    }

    // String literals (single/double/triple)
    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let j = i + 1;
      while (j < line.length) {
        if (line[j] === '\\') {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j++;
          break;
        }
        j++;
      }
      tokens.push(
        <span key={key++} className="text-emerald-600 dark:text-emerald-400">
          {line.slice(i, j)}
        </span>
      );
      i = j;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
      let j = i;
      while (j < line.length && /[0-9._xXoObB]/.test(line[j])) j++;
      tokens.push(
        <span key={key++} className="text-amber-600 dark:text-amber-400">
          {line.slice(i, j)}
        </span>
      );
      i = j;
      continue;
    }

    // Identifiers / keywords / builtins
    if (/[A-Za-z_]/.test(line[i])) {
      let j = i;
      while (j < line.length && /[A-Za-z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (KEYWORDS.has(word)) {
        tokens.push(
          <span key={key++} className="text-violet-600 dark:text-violet-400 font-semibold">
            {word}
          </span>
        );
      } else if (BUILTINS.has(word)) {
        tokens.push(
          <span key={key++} className="text-sky-600 dark:text-sky-400">
            {word}
          </span>
        );
      } else {
        tokens.push(<span key={key++}>{word}</span>);
      }
      i = j;
      continue;
    }

    // Other punctuation / whitespace
    let j = i + 1;
    while (
      j < line.length &&
      line[j] !== '#' &&
      line[j] !== '"' &&
      line[j] !== "'" &&
      !/[A-Za-z0-9_]/.test(line[j])
    ) {
      j++;
    }
    tokens.push(<span key={key++}>{line.slice(i, j)}</span>);
    i = j;
  }

  return tokens;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  title,
  highlightLine,
  showLineNumbers = true,
  compact = false,
}) => {
  const [copied, setCopied] = useState(false);
  const lines = code.replace(/\r\n/g, '\n').split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore clipboard restrictions
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-900/95 overflow-hidden text-left shadow-xs">
      {title && (
        <div className="flex items-center justify-between px-3.5 py-2 border-b border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-800/70">
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{title}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      )}
      <div className="relative overflow-x-auto">
        {!title && (
          <button
            type="button"
            onClick={handleCopy}
            title="Copy code"
            className="absolute top-2 right-2 p-1.5 rounded-md bg-slate-200/70 dark:bg-slate-800/80 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        )}
        <pre className={`${compact ? 'p-3 text-xs' : 'p-4 text-[13px]'} leading-relaxed text-slate-800 dark:text-slate-100 m-0`}>
          <code>
            {lines.map((line, idx) => {
              const lineNum = idx + 1;
              const isHighlighted = highlightLine === lineNum;
              return (
                <div
                  key={idx}
                  className={`flex ${
                    isHighlighted
                      ? 'bg-indigo-500/15 dark:bg-indigo-500/25 -mx-4 px-4 border-l-2 border-indigo-500'
                      : ''
                  }`}
                >
                  {showLineNumbers && (
                    <span className="select-none w-7 shrink-0 text-right pr-3 text-slate-400 dark:text-slate-600 text-xs leading-relaxed">
                      {lineNum}
                    </span>
                  )}
                  <span className="whitespace-pre flex-1">{line.length ? tokenizeLine(line) : ' '}</span>
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
};

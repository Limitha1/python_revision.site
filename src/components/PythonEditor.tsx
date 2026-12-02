import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Play,
  RotateCcw,
  Terminal,
  XCircle,
} from 'lucide-react';
import {
  getSandboxStatus,
  runPythonInSandbox,
  subscribeSandboxStatus,
  type PythonRunResult,
  type SandboxStatus,
} from '../engine/pythonSandbox';
import type { CodingTestCase } from '../types/syllabus';

export interface TestCaseResult {
  index: number;
  input: string;
  expected: string;
  actual: string;
  passed: boolean;
  error?: string;
  isHidden?: boolean;
}

interface PythonEditorProps {
  code: string;
  onChange: (nextCode: string) => void;
  starterCode: string;
  testCases?: CodingTestCase[];
  onSubmitResults?: (allPassed: boolean, results: TestCaseResult[]) => void;
  heightClass?: string;
}

export const PythonEditor: React.FC<PythonEditorProps> = ({
  code,
  onChange,
  starterCode,
  testCases,
  onSubmitResults,
  heightClass = 'h-64',
}) => {
  const [stdinText, setStdinText] = useState(testCases?.[0]?.input ?? '');
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [runResult, setRunResult] = useState<PythonRunResult | null>(null);
  const [caseResults, setCaseResults] = useState<TestCaseResult[] | null>(null);
  const [sandboxStatus, setSandboxStatus] = useState<SandboxStatus>(getSandboxStatus());

  useEffect(() => {
    return subscribeSandboxStatus(setSandboxStatus);
  }, []);

  useEffect(() => {
    setStdinText(testCases?.[0]?.input ?? '');
    setRunResult(null);
    setCaseResults(null);
  }, [starterCode, testCases]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = code.substring(0, start) + '    ' + code.substring(end);
      onChange(updated);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  const handleRun = async () => {
    setRunning(true);
    setCaseResults(null);
    const result = await runPythonInSandbox(code, stdinText);
    setRunResult(result);
    setRunning(false);
  };

  const handleSubmitTestCases = async () => {
    if (!testCases || testCases.length === 0) return;
    setSubmitting(true);
    setRunResult(null);
    const results: TestCaseResult[] = [];
    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const res = await runPythonInSandbox(code, tc.input);
      if (res.engine === 'unavailable') {
        setRunResult(res);
        setSubmitting(false);
        return;
      }
      const normalizedActual = res.stdout.trimEnd();
      const normalizedExpected = tc.expectedOutput.trimEnd();
      results.push({
        index: i + 1,
        input: tc.input,
        expected: normalizedExpected,
        actual: normalizedActual,
        passed: res.success && normalizedActual === normalizedExpected,
        error: res.error,
        isHidden: tc.isHidden,
      });
    }
    setCaseResults(results);
    const allPassed = results.every((r) => r.passed);
    onSubmitResults?.(allPassed, results);
    setSubmitting(false);
  };

  const handleReset = () => {
    onChange(starterCode);
    setRunResult(null);
    setCaseResults(null);
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2 text-xs">
          <Terminal className="w-4 h-4 text-indigo-500" />
          <span className="font-semibold text-slate-700 dark:text-slate-200">Python 3 Editor</span>
          <span
            className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
              sandboxStatus === 'ready'
                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                : sandboxStatus === 'loading'
                ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                : sandboxStatus === 'unavailable'
                ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                : 'bg-slate-500/10 text-slate-600 dark:text-slate-400'
            }`}
          >
            {sandboxStatus === 'ready'
              ? 'Pyodide WASM Sandbox Ready'
              : sandboxStatus === 'loading'
              ? 'Loading Python 3 WASM...'
              : sandboxStatus === 'unavailable'
              ? 'Sandbox Offline'
              : 'Sandbox Ready on Run'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={handleRun}
            disabled={running || submitting}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 text-white disabled:opacity-50 transition-colors cursor-pointer"
          >
            {running ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
            Run Code
          </button>
          {testCases && testCases.length > 0 && (
            <button
              type="button"
              onClick={handleSubmitTestCases}
              disabled={running || submitting}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white disabled:opacity-50 transition-colors cursor-pointer"
            >
              {submitting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5" />
              )}
              Submit &amp; Test ({testCases.length})
            </button>
          )}
        </div>
      </div>

      {/* Code Textarea */}
      <textarea
        value={code}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        spellCheck={false}
        className={`code-editor w-full ${heightClass} p-4 bg-slate-950 text-slate-100 text-[13px] leading-relaxed resize-y focus:outline-none border-b border-slate-800`}
        placeholder="# Write your Python 3 solution here..."
      />

      {/* Custom Input */}
      <div className="p-3 bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800">
        <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
          Custom Input (stdin — one line per <code>input()</code> call)
        </label>
        <textarea
          value={stdinText}
          onChange={(e) => setStdinText(e.target.value)}
          rows={2}
          spellCheck={false}
          className="code-editor w-full p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          placeholder="Enter custom input lines..."
        />
      </div>

      {/* Run Output */}
      {runResult && (
        <div className="p-4 bg-slate-50/70 dark:bg-slate-950/60 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {runResult.engine === 'unavailable'
                ? 'Python Execution Engine Notice'
                : runResult.success
                ? 'Program Output'
                : 'Execution Error'}
            </span>
            <span className="text-slate-500">{runResult.executionMs} ms</span>
          </div>

          {runResult.engine === 'unavailable' ? (
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <p>{runResult.error}</p>
            </div>
          ) : runResult.success ? (
            <pre className="p-3 rounded-lg bg-slate-900 text-emerald-300 text-xs overflow-x-auto whitespace-pre-wrap">
              {runResult.stdout === '' ? '(no output printed)' : runResult.stdout}
            </pre>
          ) : (
            <pre className="p-3 rounded-lg bg-rose-950/80 text-rose-200 text-xs overflow-x-auto whitespace-pre-wrap">
              {runResult.error}
            </pre>
          )}
        </div>
      )}

      {/* Test Case Results */}
      {caseResults && (
        <div className="p-4 bg-slate-50/70 dark:bg-slate-950/60 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Test Case Results: {caseResults.filter((r) => r.passed).length} / {caseResults.length} Passed
            </span>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            {caseResults.map((res) => (
              <div
                key={res.index}
                className={`p-3 rounded-lg border text-xs ${
                  res.passed
                    ? 'bg-emerald-500/5 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                    : 'bg-rose-500/5 border-rose-500/30 text-rose-800 dark:text-rose-200'
                }`}
              >
                <div className="flex items-center gap-1.5 font-semibold mb-1.5">
                  {res.passed ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-500" />
                  )}
                  <span>
                    Test Case #{res.index} {res.isHidden ? '(Hidden)' : ''}
                  </span>
                </div>
                {!res.isHidden ? (
                  <div className="space-y-1 text-[11px] opacity-90">
                    <div>
                      <span className="font-semibold">Input:</span>{' '}
                      <code>{res.input || '(none)'}</code>
                    </div>
                    <div>
                      <span className="font-semibold">Expected:</span>{' '}
                      <code>{res.expected}</code>
                    </div>
                    <div>
                      <span className="font-semibold">Actual:</span>{' '}
                      <code>{res.error ? 'Error' : res.actual || '(empty)'}</code>
                    </div>
                    {res.error && (
                      <pre className="mt-1 p-1.5 rounded bg-rose-950/60 text-rose-200 whitespace-pre-wrap">
                        {res.error}
                      </pre>
                    )}
                  </div>
                ) : (
                  <p className="text-[11px] opacity-80">
                    {res.passed ? 'Hidden test case passed.' : 'Hidden test case failed — check edge cases!'}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

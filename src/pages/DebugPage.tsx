import React, { useState } from 'react';
import { Bug, CheckCircle2, ChevronRight, XCircle } from 'lucide-react';
import { DifficultyBadge } from '../components/Badges';
import { CodeBlock } from '../components/CodeBlock';
import { PythonEditor } from '../components/PythonEditor';
import { useApp } from '../context/AppContext';
import { DEBUG_PROBLEMS } from '../data/banks';
import { getTopicName } from '../data/syllabusMeta';

const ERROR_CATEGORIES = [
  'SyntaxError',
  'IndentationError',
  'LogicError',
  'TypeError',
  'IndexError',
  'ValueError',
  'KeyError',
  'AttributeError',
  'NameError',
] as const;

export const DebugPage: React.FC = () => {
  const { state, logAttempt } = useApp();
  const [idx, setIdx] = useState(0);
  const problem = DEBUG_PROBLEMS[idx] ?? DEBUG_PROBLEMS[0];

  const [selectedCategory, setSelectedCategory] = useState<string>('LogicError');
  const [userReason, setUserReason] = useState('');
  const [fixedCode, setFixedCode] = useState(problem.buggyCode);
  const [submitted, setSubmitted] = useState(false);

  const selectProblem = (nextIdx: number) => {
    const next = DEBUG_PROBLEMS[nextIdx] ?? DEBUG_PROBLEMS[0];
    setIdx(nextIdx);
    setSelectedCategory('LogicError');
    setUserReason('');
    setFixedCode(next.buggyCode);
    setSubmitted(false);
  };

  const normalizeCode = (c: string) => c.replace(/\r\n/g, '\n').replace(/\s+/g, ' ').trim();

  const handleSubmit = () => {
    const categoryCorrect = selectedCategory === problem.errorCategory;
    const lowerReason = userReason.toLowerCase();
    const matchedKeywords = problem.keywords.filter((k) => lowerReason.includes(k.toLowerCase())).length;
    const codeChanged = normalizeCode(fixedCode) !== normalizeCode(problem.buggyCode);
    const passed = categoryCorrect && (matchedKeywords >= 1 || codeChanged);

    setSubmitted(true);
    logAttempt({
      questionId: problem.id,
      chapterId: problem.chapterId,
      topicId: problem.topicId,
      skill: 'debugging',
      difficulty: problem.difficulty,
      correct: passed,
    });
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bug className="w-5 h-5 text-rose-500" />
            Find the Error — Debugging Lab ({DEBUG_PROBLEMS.length} Bugs)
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Identify the error type, explain why it happens, and repair the Python code in the sandbox.
          </p>
        </div>
        <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
          Debugged: {state.solvedDebugIds.length} / {DEBUG_PROBLEMS.length}
        </span>
      </div>

      <div className="grid lg:grid-cols-4 gap-5">
        <div className="lg:col-span-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1.5 max-h-[600px] overflow-y-auto">
          {DEBUG_PROBLEMS.map((dp, dIdx) => (
            <button
              key={dp.id}
              type="button"
              onClick={() => selectProblem(dIdx)}
              className={`w-full text-left p-3 rounded-xl text-xs transition-all cursor-pointer border ${
                dp.id === problem.id
                  ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/30'
                  : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-rose-600 dark:text-rose-400">Ch {dp.chapterId}</span>
                {state.solvedDebugIds.includes(dp.id) && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                )}
              </div>
              <div className="font-semibold text-slate-900 dark:text-white mt-0.5 line-clamp-1">
                {dp.title}
              </div>
              <div className="mt-1">
                <DifficultyBadge level={dp.difficulty} />
              </div>
            </button>
          ))}
        </div>

        <div className="lg:col-span-3 space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  Chapter {problem.chapterId} • {getTopicName(problem.topicId)}
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">{problem.title}</h2>
              </div>
              <DifficultyBadge level={problem.difficulty} />
            </div>

            <CodeBlock code={problem.buggyCode} title="Buggy Python Program" />

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  1. Identify Error Category
                </label>
                <select
                  value={selectedCategory}
                  disabled={submitted}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
                >
                  {ERROR_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  2. Explain Why This Error Occurs
                </label>
                <input
                  type="text"
                  disabled={submitted}
                  value={userReason}
                  onChange={(e) => setUserReason(e.target.value)}
                  placeholder="Briefly explain the root cause..."
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                3. Fix the Code Below (Run it in Python 3 Sandbox to Verify!)
              </label>
              <PythonEditor
                code={fixedCode}
                onChange={setFixedCode}
                starterCode={problem.buggyCode}
                heightClass="h-40"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              {!submitted ? (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold cursor-pointer"
                >
                  Submit Diagnosis &amp; Fix
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => selectProblem((idx + 1) % DEBUG_PROBLEMS.length)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold cursor-pointer"
                >
                  Next Debug Challenge
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {submitted && (
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <div
                  className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                    selectedCategory === problem.errorCategory
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                      : 'bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-200'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm">
                    {selectedCategory === problem.errorCategory ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <XCircle className="w-4 h-4 text-amber-500" />
                    )}
                    Actual Error: {problem.errorCategory} (Line {problem.errorLine})
                  </div>
                  <p>{problem.whyItOccurs}</p>
                  <p className="font-medium pt-1">Fix: {problem.explanation}</p>
                </div>
                <CodeBlock code={problem.correctedCode} title="Model Corrected Program" compact />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

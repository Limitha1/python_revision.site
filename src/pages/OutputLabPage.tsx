import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Play,
  Terminal,
  XCircle,
} from 'lucide-react';
import { DifficultyBadge } from '../components/Badges';
import { CodeBlock } from '../components/CodeBlock';
import { useApp } from '../context/AppContext';
import { OUTPUT_QUESTIONS } from '../data/banks';
import { CHAPTER_SEED_META, getTopicName } from '../data/syllabusMeta';

interface OutputLabPageProps {
  initialChapterId?: number;
}

export const OutputLabPage: React.FC<OutputLabPageProps> = ({ initialChapterId }) => {
  const { state, logAttempt } = useApp();
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>(initialChapterId ?? 'all');
  const [idx, setIdx] = useState(0);
  const [prediction, setPrediction] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [traceMode, setTraceMode] = useState(false);
  const [traceStepIdx, setTraceStepIdx] = useState(0);

  const pool = useMemo(() => {
    if (chapterFilter === 'all') return OUTPUT_QUESTIONS;
    return OUTPUT_QUESTIONS.filter((q) => q.chapterId === chapterFilter);
  }, [chapterFilter]);

  const question = pool[idx % Math.max(1, pool.length)] ?? OUTPUT_QUESTIONS[0];

  const normalize = (s: string) => s.replace(/\r\n/g, '\n').trimEnd();
  const isCorrect = normalize(prediction) === normalize(question.expectedOutput);

  const handleSelectQuestion = (nextIdx: number) => {
    setIdx(nextIdx);
    setPrediction('');
    setSubmitted(false);
    setTraceMode(false);
    setTraceStepIdx(0);
  };

  const handleSubmit = () => {
    if (submitted) return;
    setSubmitted(true);
    setTraceMode(true);
    setTraceStepIdx(0);
    logAttempt({
      questionId: question.id,
      chapterId: question.chapterId,
      topicId: question.topicId,
      skill: 'output',
      difficulty: question.difficulty,
      correct: normalize(prediction) === normalize(question.expectedOutput),
    });
  };

  const activeTrace = question.traceSteps[traceStepIdx];

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Terminal className="w-5 h-5 text-amber-500" />
            Predict the Output Laboratory
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Predict exact stdout before revealing the answer, then step through variable states line by line.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <select
            value={chapterFilter}
            onChange={(e) => {
              const val = e.target.value === 'all' ? 'all' : Number(e.target.value);
              setChapterFilter(val);
              handleSelectQuestion(0);
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-medium"
          >
            <option value="all">All Chapters ({OUTPUT_QUESTIONS.length})</option>
            {CHAPTER_SEED_META.map((c) => (
              <option key={c.id} value={c.id}>
                Ch {c.id}: {c.title}
              </option>
            ))}
          </select>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">
            Solved: {state.solvedOutputIds.length} / {OUTPUT_QUESTIONS.length}
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-5">
        {/* Question List Sidebar */}
        <div className="lg:col-span-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1.5 max-h-[540px] overflow-y-auto">
          {pool.map((q, qIdx) => {
            const solved = state.solvedOutputIds.includes(q.id);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => handleSelectQuestion(qIdx)}
                className={`w-full text-left p-3 rounded-xl text-xs transition-all cursor-pointer border ${
                  q.id === question.id
                    ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/30'
                    : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">Ch {q.chapterId}</span>
                  {solved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                </div>
                <div className="font-semibold text-slate-800 dark:text-slate-100 mt-0.5 line-clamp-1">
                  {q.title}
                </div>
                <div className="mt-1">
                  <DifficultyBadge level={q.difficulty} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Workspace */}
        <div className="lg:col-span-3 space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  Chapter {question.chapterId} • {getTopicName(question.topicId)}
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">{question.title}</h2>
              </div>
              <DifficultyBadge level={question.difficulty} />
            </div>

            <CodeBlock
              code={question.code}
              title="Python Snippet to Trace"
              highlightLine={traceMode && activeTrace ? activeTrace.line : undefined}
            />

            {/* Prediction Input */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                Your Predicted Output (exact characters &amp; lines):
              </label>
              <textarea
                rows={3}
                value={prediction}
                disabled={submitted}
                onChange={(e) => setPrediction(e.target.value)}
                spellCheck={false}
                placeholder="Type exact output line by line..."
                className="code-editor w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {!submitted ? (
                <>
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold cursor-pointer"
                  >
                    <Play className="w-4 h-4" />
                    Submit Prediction &amp; Reveal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTraceMode((v) => !v);
                      setTraceStepIdx(0);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    {traceMode ? 'Hide Trace Guide' : 'Trace Code Step-by-Step'}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => handleSelectQuestion((idx + 1) % pool.length)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold cursor-pointer"
                >
                  Next Output Problem
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Result after submission */}
            {submitted && (
              <div className="space-y-4 pt-3 border-t border-slate-200 dark:border-slate-800">
                <div
                  className={`p-4 rounded-xl border ${
                    isCorrect
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm mb-2">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-500" />
                    )}
                    {isCorrect ? 'Exact Output Match!' : 'Output Mismatch'}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <div className="font-semibold mb-1">Expected Output:</div>
                      <pre className="p-2.5 rounded-lg bg-slate-900 text-emerald-300 font-mono whitespace-pre-wrap">
                        {question.expectedOutput}
                      </pre>
                    </div>
                    <div>
                      <div className="font-semibold mb-1">Your Prediction:</div>
                      <pre className="p-2.5 rounded-lg bg-slate-900 text-slate-200 font-mono whitespace-pre-wrap">
                        {prediction || '(empty)'}
                      </pre>
                    </div>
                  </div>
                  <p className="text-xs mt-3 leading-relaxed">{question.explanation}</p>
                </div>
              </div>
            )}

            {/* Line-by-Line Trace Code Inspector */}
            {traceMode && question.traceSteps.length > 0 && (
              <div className="rounded-xl border border-indigo-200 dark:border-indigo-800/60 bg-indigo-50/40 dark:bg-indigo-950/20 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                    Line-by-Line Trace Mode (Step {traceStepIdx + 1} of {question.traceSteps.length})
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={traceStepIdx === 0}
                      onClick={() => setTraceStepIdx((s) => Math.max(0, s - 1))}
                      className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={traceStepIdx >= question.traceSteps.length - 1}
                      onClick={() =>
                        setTraceStepIdx((s) => Math.min(question.traceSteps.length - 1, s + 1))
                      }
                      className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {activeTrace && (
                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
                      <div className="font-semibold text-indigo-600 dark:text-indigo-400">
                        Line {activeTrace.line}: <code>{activeTrace.codeLine}</code>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300">{activeTrace.explanation}</p>
                      {submitted && activeTrace.outputSoFar !== undefined && (
                        <div className="pt-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                          stdout so far: {JSON.stringify(activeTrace.outputSoFar)}
                        </div>
                      )}
                    </div>
                    <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <div className="font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Variables State
                      </div>
                      {Object.keys(activeTrace.variables).length === 0 ? (
                        <span className="text-slate-400">No variable changes on this line</span>
                      ) : (
                        <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px]">
                          {Object.entries(activeTrace.variables).map(([k, v]) => (
                            <div
                              key={k}
                              className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 flex justify-between"
                            >
                              <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{k}</span>
                              <span className="text-slate-800 dark:text-slate-200">{v}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

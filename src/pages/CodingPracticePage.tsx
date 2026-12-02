import React, { useMemo, useState } from 'react';
import { CheckCircle2, Code2, Eye, Filter, HelpCircle, Lightbulb } from 'lucide-react';
import { DifficultyBadge } from '../components/Badges';
import { CodeBlock } from '../components/CodeBlock';
import { PythonEditor } from '../components/PythonEditor';
import { useApp } from '../context/AppContext';
import { CODING_PROBLEMS } from '../data/banks';
import { CHAPTER_SEED_META, getTopicName } from '../data/syllabusMeta';

interface CodingPracticePageProps {
  initialChapterId?: number;
}

export const CodingPracticePage: React.FC<CodingPracticePageProps> = ({ initialChapterId }) => {
  const { state, logAttempt } = useApp();
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>(initialChapterId ?? 'all');
  const [diffFilter, setDiffFilter] = useState<'All' | 'Easy' | 'Medium' | 'Difficult'>('All');
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (initialChapterId) {
      return CODING_PROBLEMS.find((p) => p.chapterId === initialChapterId)?.id ?? CODING_PROBLEMS[0].id;
    }
    return CODING_PROBLEMS[0].id;
  });

  const filtered = useMemo(() => {
    return CODING_PROBLEMS.filter((p) => {
      if (chapterFilter !== 'all' && p.chapterId !== chapterFilter) return false;
      if (diffFilter !== 'All' && p.categoryDifficulty !== diffFilter) return false;
      return true;
    });
  }, [chapterFilter, diffFilter]);

  const problem =
    filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? CODING_PROBLEMS[0];

  const [codeByProblem, setCodeByProblem] = useState<Record<string, string>>({});
  const [hintsShown, setHintsShown] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  const currentCode = codeByProblem[problem.id] ?? problem.starterCode;

  const handleSelectProblem = (id: string) => {
    setSelectedId(id);
    setHintsShown(0);
    setShowSolution(false);
  };

  return (
    <div className="space-y-5">
      {/* Header & Filters */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Code2 className="w-5 h-5 text-sky-500" />
              Interactive Coding Practice Platform ({CODING_PROBLEMS.length} Problems)
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Write, run with custom stdin, and grade against automated test cases inside an isolated Python 3 WebAssembly sandbox.
            </p>
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
            Solved: {state.solvedCodingIds.length} / {CODING_PROBLEMS.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1 font-semibold text-slate-500">
            <Filter className="w-3.5 h-3.5" />
            Filters:
          </span>
          <select
            value={chapterFilter}
            onChange={(e) => {
              const v = e.target.value === 'all' ? 'all' : Number(e.target.value);
              setChapterFilter(v);
              setHintsShown(0);
              setShowSolution(false);
            }}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-medium"
          >
            <option value="all">All 17 Chapters</option>
            {CHAPTER_SEED_META.map((c) => (
              <option key={c.id} value={c.id}>
                Ch {c.id}: {c.title}
              </option>
            ))}
          </select>

          <div className="flex gap-1.5">
            {(['All', 'Easy', 'Medium', 'Difficult'] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDiffFilter(d)}
                className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                  diffFilter === d
                    ? 'bg-sky-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
          No coding problems match this filter combination. Switch difficulty filter to &ldquo;All&rdquo;.
        </div>
      ) : (
        <div className="grid lg:grid-cols-4 gap-5">
          {/* Problem Selector List */}
          <div className="lg:col-span-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1.5 max-h-[680px] overflow-y-auto">
            {filtered.map((p) => {
              const solved = state.solvedCodingIds.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectProblem(p.id)}
                  className={`w-full text-left p-3 rounded-xl text-xs transition-all cursor-pointer border ${
                    p.id === problem.id
                      ? 'border-sky-500 bg-sky-50/70 dark:bg-sky-950/30'
                      : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sky-600 dark:text-sky-400">
                      Ch {p.chapterId} • {p.categoryDifficulty}
                    </span>
                    {solved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                  </div>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5 line-clamp-1">
                    {p.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Problem Description + Sandbox Editor */}
          <div className="lg:col-span-3 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                    Chapter {problem.chapterId} • {getTopicName(problem.topicId)} • {problem.categoryDifficulty}
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">{problem.title}</h2>
                </div>
                <DifficultyBadge level={problem.difficulty} />
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {problem.description}
              </p>

              <div className="grid sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="font-semibold text-slate-500">Input Format</div>
                  <p className="mt-1 text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
                    {problem.inputFormat}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="font-semibold text-slate-500">Output Format</div>
                  <p className="mt-1 text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
                    {problem.outputFormat}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="font-semibold text-slate-500">Constraints</div>
                  <p className="mt-1 text-slate-800 dark:text-slate-200">{problem.constraints}</p>
                </div>
              </div>

              {problem.examples.map((ex, i) => (
                <div
                  key={i}
                  className="grid sm:grid-cols-2 gap-3 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/30 text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-500 mb-1">Example Input</div>
                    <pre className="p-2 rounded bg-slate-900 text-slate-100 font-mono whitespace-pre-wrap">
                      {ex.input}
                    </pre>
                  </div>
                  <div>
                    <div className="font-semibold text-slate-500 mb-1">Example Output</div>
                    <pre className="p-2 rounded bg-slate-900 text-emerald-300 font-mono whitespace-pre-wrap">
                      {ex.output}
                    </pre>
                    <p className="text-[11px] text-slate-500 mt-1">{ex.explanation}</p>
                  </div>
                </div>
              ))}

              {/* Hints & Solution Controls */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={hintsShown >= problem.hints.length}
                  onClick={() => setHintsShown((h) => Math.min(problem.hints.length, h + 1))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  Hint ({hintsShown}/{problem.hints.length})
                </button>
                <button
                  type="button"
                  onClick={() => setShowSolution((s) => !s)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  {showSolution ? 'Hide Model Solution' : 'Reveal Model Solution'}
                </button>
              </div>

              {hintsShown > 0 && (
                <div className="space-y-2">
                  {problem.hints.slice(0, hintsShown).map((h, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200"
                    >
                      <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                      <span>
                        <strong>Hint {i + 1}:</strong> {h}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Live Python 3 Sandbox Editor */}
            <PythonEditor
              code={currentCode}
              onChange={(next) => setCodeByProblem((prev) => ({ ...prev, [problem.id]: next }))}
              starterCode={problem.starterCode}
              testCases={problem.testCases}
              onSubmitResults={(allPassed) => {
                logAttempt({
                  questionId: problem.id,
                  chapterId: problem.chapterId,
                  topicId: problem.topicId,
                  skill: 'coding',
                  difficulty: problem.difficulty,
                  correct: allPassed,
                  hintsUsed: hintsShown,
                });
                if (allPassed) setShowSolution(true);
              }}
            />

            {showSolution && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
                <CodeBlock code={problem.solutionCode} title="Model Solution & Explanation" compact />
                <p className="text-xs text-slate-600 dark:text-slate-400">{problem.solutionExplanation}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

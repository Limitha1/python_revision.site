import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, FileText, Sparkles } from 'lucide-react';
import { DifficultyBadge } from '../components/Badges';
import { CodeBlock } from '../components/CodeBlock';
import { useApp } from '../context/AppContext';
import { DESCRIPTIVE_QUESTIONS } from '../data/banks';
import { CHAPTER_SEED_META, getTopicName } from '../data/syllabusMeta';
import { evaluateDescriptiveAnswer, type DescriptiveEvaluation } from '../engine/adaptiveEngine';

export const DescriptivePage: React.FC = () => {
  const { state, logAttempt } = useApp();
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>('all');
  const [marksFilter, setMarksFilter] = useState<number | 'all'>('all');
  const [selectedId, setSelectedId] = useState(DESCRIPTIVE_QUESTIONS[0].id);
  const [userAnswer, setUserAnswer] = useState('');
  const [evaluation, setEvaluation] = useState<DescriptiveEvaluation | null>(null);
  const [showModel, setShowModel] = useState(false);

  const filtered = useMemo(() => {
    return DESCRIPTIVE_QUESTIONS.filter((q) => {
      if (chapterFilter !== 'all' && q.chapterId !== chapterFilter) return false;
      if (marksFilter !== 'all' && q.marks !== marksFilter) return false;
      return true;
    });
  }, [chapterFilter, marksFilter]);

  const question = filtered.find((q) => q.id === selectedId) ?? filtered[0] ?? DESCRIPTIVE_QUESTIONS[0];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setUserAnswer('');
    setEvaluation(null);
    setShowModel(false);
  };

  const handleEvaluate = () => {
    const res = evaluateDescriptiveAnswer(question, userAnswer);
    setEvaluation(res);
    setShowModel(true);
    logAttempt({
      questionId: question.id,
      chapterId: question.chapterId,
      topicId: question.topicId,
      skill: 'descriptive',
      difficulty: question.difficulty,
      correct: res.scorePercent >= 65,
    });
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-teal-500" />
              Descriptive Examination Answer Lab
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Write structured 2, 3, 5 &amp; 8-mark university answers before revealing model solutions. Evaluated on conceptual keywords, completeness &amp; clarity.
            </p>
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
            Practised: {state.solvedDescriptiveIds.length} / {DESCRIPTIVE_QUESTIONS.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <select
            value={chapterFilter}
            onChange={(e) => {
              setChapterFilter(e.target.value === 'all' ? 'all' : Number(e.target.value));
              setEvaluation(null);
              setShowModel(false);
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
            {(['all', 2, 3, 5, 8] as const).map((m) => (
              <button
                key={String(m)}
                type="button"
                onClick={() => setMarksFilter(m)}
                className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                  marksFilter === m
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {m === 'all' ? 'All Marks' : `${m} Marks`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
          No descriptive questions match this marks/chapter filter.
        </div>
      ) : (
        <div className="grid lg:grid-cols-4 gap-5">
          <div className="lg:col-span-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1.5 max-h-[600px] overflow-y-auto">
            {filtered.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => handleSelect(q.id)}
                className={`w-full text-left p-3 rounded-xl text-xs transition-all cursor-pointer border ${
                  q.id === question.id
                    ? 'border-teal-500 bg-teal-50/70 dark:bg-teal-950/30'
                    : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-teal-600 dark:text-teal-400">
                    Ch {q.chapterId} • {q.marks}M
                  </span>
                  {state.solvedDescriptiveIds.includes(q.id) && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  )}
                </div>
                <div className="font-semibold text-slate-900 dark:text-white mt-0.5 line-clamp-2">
                  {q.question}
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-3 space-y-5">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-700 dark:text-teal-300 font-bold">
                    {question.marks} Marks • {question.questionType}
                  </span>
                  <span className="text-slate-500">
                    Ch {question.chapterId} ({getTopicName(question.topicId)})
                  </span>
                  <DifficultyBadge level={question.difficulty} />
                </div>
                <span className="text-xs text-slate-500">Target length: {question.expectedLength}</span>
              </div>

              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                {question.question}
              </h2>

              {question.code && <CodeBlock code={question.code} compact />}

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Write Your Exam Answer (in your own words — exact wording is NOT required):
                </label>
                <textarea
                  rows={7}
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Include clear definitions, key concepts, syntax, and a brief Python example..."
                  className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500/40"
                />
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleEvaluate}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  Evaluate Answer &amp; Show Model Answer
                </button>
                <button
                  type="button"
                  onClick={() => setShowModel((v) => !v)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer"
                >
                  {showModel ? 'Hide Model Answer' : 'View Model Structure Only'}
                </button>
              </div>

              {evaluation && (
                <div className="p-4 rounded-xl border border-teal-500/30 bg-teal-500/5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-bold text-teal-700 dark:text-teal-300">
                      <Award className="w-5 h-5" />
                      Estimated Score: {evaluation.estimatedMarks} / {question.marks} Marks ({evaluation.scorePercent}%)
                    </div>
                    <div className="flex gap-3 text-xs text-slate-600 dark:text-slate-300">
                      <span>Concepts: <strong>{evaluation.conceptScore}%</strong></span>
                      <span>Completeness: <strong>{evaluation.completenessScore}%</strong></span>
                      <span>Clarity: <strong>{evaluation.clarityScore}%</strong></span>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        Keywords Covered ({evaluation.matchedKeywords.length}):
                      </span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {evaluation.matchedKeywords.map((k) => (
                          <span key={k} className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="font-semibold text-amber-600 dark:text-amber-400">
                        Missing Key Terms ({evaluation.missingKeywords.length}):
                      </span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {evaluation.missingKeywords.map((k) => (
                          <span key={k} className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300">
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <ul className="list-disc pl-4 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                    {evaluation.feedback.map((f, i) => (
                      <li key={i}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}

              {showModel && (
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Exam-Ready Model Answer
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-sm text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                    {question.modelAnswer}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                      <div className="font-semibold text-slate-600 dark:text-slate-300 mb-1">
                        Recommended Answer Structure
                      </div>
                      <ol className="list-decimal pl-4 space-y-1 text-slate-600 dark:text-slate-400">
                        {question.structure.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ol>
                    </div>
                    {question.syntax || question.example ? (
                      <CodeBlock
                        code={question.example ?? question.syntax ?? ''}
                        title="Key Syntax / Example"
                        compact
                      />
                    ) : null}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

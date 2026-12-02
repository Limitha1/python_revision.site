import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Filter,
  Lightbulb,
  Plus,
  RefreshCw,
  Shuffle,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { DifficultyBadge } from '../components/Badges';
import { CodeBlock } from '../components/CodeBlock';
import { useApp } from '../context/AppContext';
import { ALL_MCQS } from '../data/mcqs';
import { CHAPTER_SEED_META, getTopicName } from '../data/syllabusMeta';
import { selectAdaptiveQuestion, skillKey } from '../engine/adaptiveEngine';
import {
  DIFFICULTY_ORDER,
  type DifficultyLevel,
  type MCQQuestion,
  type MCQStyle,
  type TopicId,
} from '../types/syllabus';

interface MCQPracticePageProps {
  initialChapterId?: number;
}

type PracticeMode =
  | 'adaptive'
  | 'chapter-test'
  | 'random'
  | 'difficult'
  | 'incorrect'
  | 'mixed';

export const MCQPracticePage: React.FC<MCQPracticePageProps> = ({ initialChapterId }) => {
  const { state, logAttempt, addCustomMcq } = useApp();

  const [mode, setMode] = useState<PracticeMode>('adaptive');
  const [chapterFilter, setChapterFilter] = useState<number | 'all'>(initialChapterId ?? 12);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [seenIds, setSeenIds] = useState<string[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  // Full chapter / multi-question session state
  const [sessionIdx, setSessionIdx] = useState(0);
  const [sessionScore, setSessionScore] = useState({ correct: 0, total: 0 });
  const [startTime, setStartTime] = useState<number>(() => Date.now());

  // Add custom MCQ form state
  const [newQ, setNewQ] = useState({
    chapterId: typeof chapterFilter === 'number' ? chapterFilter : 12,
    topicId: 'functions' as TopicId,
    difficulty: 'Intermediate' as DifficultyLevel,
    style: 'Conceptual' as MCQStyle,
    question: '',
    code: '',
    opt0: '',
    opt1: '',
    opt2: '',
    opt3: '',
    correctIndex: 0 as 0 | 1 | 2 | 3,
    explanation: '',
    memoryTip: '',
  });

  const combinedBank = useMemo(() => [...state.customMcqs, ...ALL_MCQS], [state.customMcqs]);

  const filteredPool = useMemo(() => {
    let pool = combinedBank;
    if (mode === 'incorrect') {
      const wrongSet = new Set(state.wrongQuestionIds);
      pool = pool.filter((q) => wrongSet.has(q.id));
    } else if (mode === 'difficult') {
      pool = pool.filter((q) => q.difficulty === 'Advanced' || q.difficulty === 'Expert');
    }

    if (mode !== 'mixed' && chapterFilter !== 'all') {
      pool = pool.filter((q) => q.chapterId === chapterFilter);
    }
    return pool;
  }, [combinedBank, mode, chapterFilter, state.wrongQuestionIds]);

  const currentQuestion: MCQQuestion | null = useMemo(() => {
    if (filteredPool.length === 0) return null;

    if (mode === 'adaptive') {
      const ch = typeof chapterFilter === 'number' ? chapterFilter : 12;
      const chTopics = CHAPTER_SEED_META.find((c) => c.id === ch)?.topics ?? ['functions'];
      const targetTopic = chTopics[seenIds.length % chTopics.length];
      const topicPool = filteredPool.filter((q) => q.topicId === targetTopic);
      return selectAdaptiveQuestion(
        topicPool.length > 0 ? topicPool : filteredPool,
        state,
        targetTopic,
        'mcq',
        seenIds
      );
    }

    if (mode === 'chapter-test') {
      return filteredPool[sessionIdx % filteredPool.length];
    }

    const unseen = filteredPool.filter((q) => !seenIds.includes(q.id));
    const source = unseen.length > 0 ? unseen : filteredPool;
    return source[sessionIdx % source.length];
  }, [filteredPool, mode, chapterFilter, state, seenIds, sessionIdx]);

  const handleModeChange = (nextMode: PracticeMode) => {
    setMode(nextMode);
    setSelectedOption(null);
    setSubmitted(false);
    setSessionIdx(0);
    setSeenIds([]);
    setSessionScore({ correct: 0, total: 0 });
    setStartTime(Date.now());
  };

  const handleSubmit = () => {
    if (!currentQuestion || selectedOption === null || submitted) return;
    const isCorrect = selectedOption === currentQuestion.correctIndex;
    const elapsed = Math.max(1, Math.round((Date.now() - startTime) / 1000));
    logAttempt({
      questionId: currentQuestion.id,
      chapterId: currentQuestion.chapterId,
      topicId: currentQuestion.topicId,
      skill: 'mcq',
      difficulty: currentQuestion.difficulty,
      correct: isCorrect,
      timeSeconds: elapsed,
    });
    setSubmitted(true);
    setSessionScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const handleNext = () => {
    if (currentQuestion) {
      setSeenIds((prev) => [...prev, currentQuestion.id]);
    }
    if (mode === 'random' || mode === 'mixed') {
      setSessionIdx(Math.floor(Math.random() * Math.max(1, filteredPool.length)));
    } else {
      setSessionIdx((prev) => prev + 1);
    }
    setSelectedOption(null);
    setSubmitted(false);
    setStartTime(Date.now());
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQ.question.trim() || !newQ.opt0.trim() || !newQ.opt1.trim()) return;
    const chMeta = CHAPTER_SEED_META.find((c) => c.id === newQ.chapterId);
    addCustomMcq({
      chapterId: newQ.chapterId,
      topicId: chMeta?.topics[0] ?? newQ.topicId,
      difficulty: newQ.difficulty,
      style: newQ.style,
      question: newQ.question.trim(),
      code: newQ.code.trim() || undefined,
      options: [
        newQ.opt0.trim(),
        newQ.opt1.trim(),
        newQ.opt2.trim() || 'None of the above',
        newQ.opt3.trim() || 'All of the above',
      ],
      correctIndex: newQ.correctIndex,
      explanation: newQ.explanation.trim() || 'Custom question explanation.',
      wrongOptionReasons: [
        'Incorrect choice.',
        'Incorrect choice.',
        'Incorrect choice.',
        'Incorrect choice.',
      ],
      concept: 'Custom Question',
      memoryTip: newQ.memoryTip.trim() || 'Review the chapter short notes.',
      tags: ['custom'],
    });
    setShowAddForm(false);
    setNewQ({
      ...newQ,
      question: '',
      code: '',
      opt0: '',
      opt1: '',
      opt2: '',
      opt3: '',
      explanation: '',
      memoryTip: '',
    });
  };

  const activeTopicLevel = currentQuestion
    ? state.topicSkillStates[skillKey(currentQuestion.topicId, 'mcq')]?.level ?? 'Beginner'
    : 'Beginner';

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              Adaptive MCQ Practice System ({combinedBank.length} Questions)
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              30+ verified MCQs per chapter across all 5 difficulty tiers. Answers stay hidden until submission.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200">
              Session: {sessionScore.correct}/{sessionScore.total}
            </div>
            <button
              type="button"
              onClick={() => setShowAddForm((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add Custom MCQ
            </button>
          </div>
        </div>

        {/* Mode Buttons */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['adaptive', 'Adaptive Single Q'],
              ['chapter-test', 'Full Chapter Bank'],
              ['random', 'Random MCQs'],
              ['difficult', 'Difficult Only (Adv/Exp)'],
              ['incorrect', `Previously Incorrect (${state.wrongQuestionIds.length})`],
              ['mixed', 'Mixed All Chapters'],
            ] as [PracticeMode, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => handleModeChange(id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                mode === id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Chapter Filter */}
        {mode !== 'mixed' && (
          <div className="flex flex-wrap items-center gap-3 text-xs pt-1">
            <span className="inline-flex items-center gap-1 font-semibold text-slate-500">
              <Filter className="w-3.5 h-3.5" />
              Chapter Filter:
            </span>
            <select
              value={chapterFilter}
              onChange={(e) => {
                const v = e.target.value === 'all' ? 'all' : Number(e.target.value);
                setChapterFilter(v);
                setSelectedOption(null);
                setSubmitted(false);
                setSessionIdx(0);
                setSeenIds([]);
              }}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-medium"
            >
              {mode !== 'adaptive' && <option value="all">All 17 Chapters</option>}
              {CHAPTER_SEED_META.map((c) => (
                <option key={c.id} value={c.id}>
                  Ch {c.id}: {c.title}
                </option>
              ))}
            </select>
            <span className="text-slate-500">Matching pool: {filteredPool.length} questions</span>
          </div>
        )}
      </div>

      {/* Add Custom MCQ Drawer */}
      {showAddForm && (
        <form
          onSubmit={handleAddCustom}
          className="rounded-2xl border border-indigo-300 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/20 p-5 space-y-3"
        >
          <div className="font-bold text-sm text-slate-900 dark:text-white">Create Custom MCQ</div>
          <div className="grid sm:grid-cols-3 gap-3 text-xs">
            <select
              value={newQ.chapterId}
              onChange={(e) => setNewQ({ ...newQ, chapterId: Number(e.target.value) })}
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
            >
              {CHAPTER_SEED_META.map((c) => (
                <option key={c.id} value={c.id}>
                  Ch {c.id}: {c.title}
                </option>
              ))}
            </select>
            <select
              value={newQ.difficulty}
              onChange={(e) => setNewQ({ ...newQ, difficulty: e.target.value as DifficultyLevel })}
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
            >
              {DIFFICULTY_ORDER.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <select
              value={newQ.correctIndex}
              onChange={(e) => setNewQ({ ...newQ, correctIndex: Number(e.target.value) as 0 | 1 | 2 | 3 })}
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
            >
              <option value={0}>Correct: Option A</option>
              <option value={1}>Correct: Option B</option>
              <option value={2}>Correct: Option C</option>
              <option value={3}>Correct: Option D</option>
            </select>
          </div>
          <input
            type="text"
            required
            placeholder="Question text..."
            value={newQ.question}
            onChange={(e) => setNewQ({ ...newQ, question: e.target.value })}
            className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
          />
          <textarea
            rows={2}
            placeholder="Optional Python code snippet..."
            value={newQ.code}
            onChange={(e) => setNewQ({ ...newQ, code: e.target.value })}
            className="code-editor w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
          />
          <div className="grid sm:grid-cols-2 gap-2 text-xs">
            <input required placeholder="Option A" value={newQ.opt0} onChange={(e) => setNewQ({ ...newQ, opt0: e.target.value })} className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            <input required placeholder="Option B" value={newQ.opt1} onChange={(e) => setNewQ({ ...newQ, opt1: e.target.value })} className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            <input placeholder="Option C" value={newQ.opt2} onChange={(e) => setNewQ({ ...newQ, opt2: e.target.value })} className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            <input placeholder="Option D" value={newQ.opt3} onChange={(e) => setNewQ({ ...newQ, opt3: e.target.value })} className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </div>
          <input
            placeholder="Explanation..."
            value={newQ.explanation}
            onChange={(e) => setNewQ({ ...newQ, explanation: e.target.value })}
            className="w-full p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowAddForm(false)} className="px-3 py-1.5 rounded-lg text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
              Cancel
            </button>
            <button type="submit" className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white cursor-pointer">
              Save Question
            </button>
          </div>
        </form>
      )}

      {/* Question Card */}
      {!currentQuestion ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-2">
          <Sparkles className="w-8 h-8 text-emerald-500 mx-auto" />
          <div className="font-bold text-slate-900 dark:text-white">
            {mode === 'incorrect'
              ? 'Zero missed MCQs in this filter — great job!'
              : 'No questions matched this filter.'}
          </div>
          <p className="text-xs text-slate-500">Switch mode or chapter filter to continue practising.</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          {/* Meta Tags */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-semibold">
                Ch {currentQuestion.chapterId} • {getTopicName(currentQuestion.topicId)}
              </span>
              <DifficultyBadge level={currentQuestion.difficulty} />
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
                {currentQuestion.style}
              </span>
              {currentQuestion.isAdditionalKnowledge && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-medium">
                  Additional Knowledge
                </span>
              )}
              {currentQuestion.isCustom && (
                <span className="px-2.5 py-0.5 rounded-full bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400 font-medium">
                  Custom
                </span>
              )}
            </div>

            {mode === 'adaptive' && (
              <div className="text-[11px] text-slate-500">
                Your {getTopicName(currentQuestion.topicId)} MCQ Level: <strong>{activeTopicLevel}</strong>
              </div>
            )}
          </div>

          {/* Question Text & Optional Code */}
          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-snug">
              {currentQuestion.question}
            </h2>
            {currentQuestion.code && <CodeBlock code={currentQuestion.code} compact />}
          </div>

          {/* Options */}
          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectOption = currentQuestion.correctIndex === idx;

              let btnStyle =
                'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 hover:border-indigo-500/60';
              if (!submitted && isSelected) {
                btnStyle = 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 ring-2 ring-indigo-500/30';
              } else if (submitted) {
                if (isCorrectOption) {
                  btnStyle = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30';
                } else if (isSelected && !isCorrectOption) {
                  btnStyle = 'border-rose-500 bg-rose-50 dark:bg-rose-950/30';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={submitted}
                  onClick={() => setSelectedOption(idx)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3 cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <span className="w-6 h-6 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 flex items-center justify-center text-xs font-bold shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm text-slate-800 dark:text-slate-100 flex-1 whitespace-pre-wrap font-mono sm:font-sans">
                    {opt}
                  </span>
                  {submitted && isCorrectOption && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  )}
                  {submitted && isSelected && !isCorrectOption && (
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Submit / Next */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {!submitted ? (
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleSubmit}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Submit Answer
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {mode === 'random' || mode === 'mixed' ? (
                  <Shuffle className="w-4 h-4" />
                ) : (
                  <RefreshCw className="w-4 h-4" />
                )}
                Next Question
              </button>
            )}
            <span className="text-xs text-slate-500">
              Concept tested: <strong>{currentQuestion.concept}</strong>
            </span>
          </div>

          {/* Post-Submission Detailed Breakdown */}
          {submitted && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
              <div
                className={`p-4 rounded-xl border text-sm ${
                  selectedOption === currentQuestion.correctIndex
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                    : 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200'
                }`}
              >
                <div className="font-bold mb-1">
                  {selectedOption === currentQuestion.correctIndex
                    ? 'Correct!'
                    : `Incorrect — Correct Option is ${String.fromCharCode(65 + currentQuestion.correctIndex)}`}
                </div>
                <p className="text-xs sm:text-sm leading-relaxed">{currentQuestion.explanation}</p>
                {selectedOption !== null &&
                  selectedOption !== currentQuestion.correctIndex &&
                  currentQuestion.wrongOptionReasons[selectedOption] && (
                    <p className="text-xs mt-2 pt-2 border-t border-rose-500/20">
                      <strong>Why Option {String.fromCharCode(65 + selectedOption)} was wrong:</strong>{' '}
                      {currentQuestion.wrongOptionReasons[selectedOption]}
                    </p>
                  )}
              </div>

              {/* All Options Breakdown */}
              <div className="grid sm:grid-cols-2 gap-2 text-xs">
                {currentQuestion.wrongOptionReasons.map((reason, rIdx) => (
                  <div
                    key={rIdx}
                    className={`p-2.5 rounded-lg border ${
                      rIdx === currentQuestion.correctIndex
                        ? 'border-emerald-500/30 bg-emerald-500/5 text-emerald-700 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <strong>Option {String.fromCharCode(65 + rIdx)}:</strong> {reason}
                  </div>
                ))}
              </div>

              {/* Memory Tip */}
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200">
                <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                <div>
                  <strong>Memory Tip:</strong> {currentQuestion.memoryTip}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

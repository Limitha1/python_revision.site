import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  RefreshCw,
  XCircle,
} from 'lucide-react';
import { DifficultyBadge } from '../components/Badges';
import { CodeBlock } from '../components/CodeBlock';
import { PythonEditor } from '../components/PythonEditor';
import { useApp } from '../context/AppContext';
import {
  CODING_PROBLEMS,
  DEBUG_PROBLEMS,
  DESCRIPTIVE_QUESTIONS,
  OUTPUT_QUESTIONS,
} from '../data/banks';
import { ALL_MCQS } from '../data/mcqs';
import { CHAPTER_SEED_META, getTopicName } from '../data/syllabusMeta';
import { evaluateDescriptiveAnswer } from '../engine/adaptiveEngine';
import type {
  CodingProblem,
  DebugProblem,
  DescriptiveQuestion,
  DifficultyLevel,
  MCQQuestion,
  NavSection,
  OutputQuestion,
  TopicId,
} from '../types/syllabus';

interface ChapterTestPageProps {
  initialChapterId?: number;
  onNavigate: (section: NavSection, chapterId?: number) => void;
}

type TestItem =
  | { kind: 'mcq'; data: MCQQuestion; marks: number }
  | { kind: 'output'; data: OutputQuestion; marks: number }
  | { kind: 'descriptive'; data: DescriptiveQuestion; marks: number }
  | { kind: 'debug'; data: DebugProblem; marks: number }
  | { kind: 'coding'; data: CodingProblem; marks: number };

export const ChapterTestPage: React.FC<ChapterTestPageProps> = ({
  initialChapterId,
  onNavigate,
}) => {
  const { recordTestResult, logAttempt } = useApp();

  const [chapterId, setChapterId] = useState(initialChapterId ?? 12);
  const [questionCount, setQuestionCount] = useState(10);
  const [difficultyFilter, setDifficultyFilter] = useState<'Mixed' | DifficultyLevel>('Mixed');
  const [timeLimitMins, setTimeLimitMins] = useState(15);
  const [includeTypes, setIncludeTypes] = useState({
    mcq: true,
    output: true,
    descriptive: true,
    debug: true,
    coding: true,
  });

  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [attemptSeed, setAttemptSeed] = useState(1);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [startTimestamp, setStartTimestamp] = useState(0);

  // Answers state
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [outputAnswers, setOutputAnswers] = useState<Record<string, string>>({});
  const [descAnswers, setDescAnswers] = useState<Record<string, string>>({});
  const [debugAnswers, setDebugAnswers] = useState<Record<string, string>>({});
  const [codingPassed, setCodingPassed] = useState<Record<string, boolean>>({});
  const [codingCode, setCodingCode] = useState<Record<string, string>>({});

  const testItems: TestItem[] = useMemo(() => {
    const items: TestItem[] = [];
    const shuffle = <T,>(arr: T[]) => [...arr].sort(() => Math.random() - 0.5);

    const chMcqs = shuffle(
      ALL_MCQS.filter(
        (q) =>
          q.chapterId === chapterId &&
          (difficultyFilter === 'Mixed' || q.difficulty === difficultyFilter)
      )
    );
    const chOut = shuffle(OUTPUT_QUESTIONS.filter((q) => q.chapterId === chapterId));
    const chDesc = shuffle(DESCRIPTIVE_QUESTIONS.filter((q) => q.chapterId === chapterId));
    const chDbg = shuffle(DEBUG_PROBLEMS.filter((q) => q.chapterId === chapterId));
    const chCode = shuffle(CODING_PROBLEMS.filter((q) => q.chapterId === chapterId));

    if (includeTypes.output && chOut[0]) items.push({ kind: 'output', data: chOut[0], marks: 2 });
    if (includeTypes.descriptive && chDesc[0]) items.push({ kind: 'descriptive', data: chDesc[0], marks: 3 });
    if (includeTypes.debug && chDbg[0]) items.push({ kind: 'debug', data: chDbg[0], marks: 2 });
    if (includeTypes.coding && chCode[0]) items.push({ kind: 'coding', data: chCode[0], marks: 5 });

    if (includeTypes.mcq) {
      for (const q of chMcqs) {
        if (items.length >= questionCount) break;
        items.push({ kind: 'mcq', data: q, marks: 1 });
      }
    }

    return items.slice(0, questionCount);
  }, [chapterId, questionCount, difficultyFilter, includeTypes, attemptSeed]);

  useEffect(() => {
    if (!started || submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, submitted]);

  const submitRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (started && !submitted && secondsLeft === 0) {
      submitRef.current();
    }
  }, [secondsLeft, started, submitted]);

  const startTest = (newSeed = false) => {
    if (newSeed) setAttemptSeed((s) => s + 1);
    setMcqAnswers({});
    setOutputAnswers({});
    setDescAnswers({});
    setDebugAnswers({});
    setCodingPassed({});
    setCodingCode({});
    setSecondsLeft(timeLimitMins * 60);
    setStartTimestamp(Date.now());
    setSubmitted(false);
    setStarted(true);
  };

  const results = useMemo(() => {
    if (!submitted) return null;
    let earned = 0;
    let maxScore = 0;
    let correctCount = 0;
    const topicStats: Record<string, { ok: number; tot: number }> = {};

    const track = (tid: TopicId, ok: boolean) => {
      if (!topicStats[tid]) topicStats[tid] = { ok: 0, tot: 0 };
      topicStats[tid].tot += 1;
      if (ok) topicStats[tid].ok += 1;
    };

    const itemFeedback = testItems.map((item) => {
      maxScore += item.marks;
      if (item.kind === 'mcq') {
        const chosen = mcqAnswers[item.data.id];
        const ok = chosen === item.data.correctIndex;
        if (ok) {
          earned += item.marks;
          correctCount++;
        }
        track(item.data.topicId, ok);
        return { ok, earned: ok ? item.marks : 0, note: item.data.explanation };
      }
      if (item.kind === 'output') {
        const pred = (outputAnswers[item.data.id] ?? '').trimEnd();
        const ok = pred === item.data.expectedOutput.trimEnd();
        if (ok) {
          earned += item.marks;
          correctCount++;
        }
        track(item.data.topicId, ok);
        return { ok, earned: ok ? item.marks : 0, note: `Expected: ${item.data.expectedOutput}` };
      }
      if (item.kind === 'descriptive') {
        const ev = evaluateDescriptiveAnswer(item.data, descAnswers[item.data.id] ?? '');
        const marks = Number(((ev.scorePercent / 100) * item.marks).toFixed(1));
        const ok = ev.scorePercent >= 60;
        earned += marks;
        if (ok) correctCount++;
        track(item.data.topicId, ok);
        return { ok, earned: marks, note: ev.feedback.join(' ') };
      }
      if (item.kind === 'debug') {
        const ans = (debugAnswers[item.data.id] ?? '').toLowerCase();
        const ok =
          ans.includes(item.data.errorCategory.toLowerCase()) ||
          item.data.keywords.some((k) => ans.includes(k.toLowerCase()));
        if (ok) {
          earned += item.marks;
          correctCount++;
        }
        track(item.data.topicId, ok);
        return { ok, earned: ok ? item.marks : 0, note: item.data.whyItOccurs };
      }
      // coding
      const ok = Boolean(codingPassed[item.data.id]);
      if (ok) {
        earned += item.marks;
        correctCount++;
      }
      track(item.data.topicId, ok);
      return {
        ok,
        earned: ok ? item.marks : 0,
        note: ok ? 'All coding test cases passed.' : 'Use "Submit & Test" in editor to grade code.',
      };
    });

    const weakTopics = Object.entries(topicStats)
      .filter(([, v]) => v.ok / v.tot < 0.7)
      .map(([k]) => k as TopicId);

    const accuracy = maxScore > 0 ? Math.round((earned / maxScore) * 100) : 0;
    return {
      earned: Number(earned.toFixed(1)),
      maxScore,
      correctCount,
      incorrectCount: testItems.length - correctCount,
      accuracy,
      weakTopics,
      itemFeedback,
      topicAccuracies: Object.entries(topicStats).map(([tid, v]) => ({
        topicId: tid as TopicId,
        accuracy: Math.round((v.ok / v.tot) * 100),
      })),
    };
  }, [submitted, testItems, mcqAnswers, outputAnswers, descAnswers, debugAnswers, codingPassed]);

  const handleSubmitTest = () => {
    if (submitted) return;
    const elapsed = Math.max(1, Math.round((Date.now() - startTimestamp) / 1000));
    setSubmitted(true);

    // Log individual MCQ & output attempts to adaptive engine
    let earned = 0;
    let maxScore = 0;
    const tStats: Record<string, { ok: number; tot: number }> = {};

    for (const item of testItems) {
      maxScore += item.marks;
      let ok = false;
      if (item.kind === 'mcq') {
        ok = mcqAnswers[item.data.id] === item.data.correctIndex;
        if (ok) earned += item.marks;
        logAttempt({
          questionId: item.data.id,
          chapterId: item.data.chapterId,
          topicId: item.data.topicId,
          skill: 'mcq',
          difficulty: item.data.difficulty,
          correct: ok,
        });
      } else if (item.kind === 'output') {
        ok = (outputAnswers[item.data.id] ?? '').trimEnd() === item.data.expectedOutput.trimEnd();
        if (ok) earned += item.marks;
        logAttempt({
          questionId: item.data.id,
          chapterId: item.data.chapterId,
          topicId: item.data.topicId,
          skill: 'output',
          difficulty: item.data.difficulty,
          correct: ok,
        });
      } else if (item.kind === 'descriptive') {
        const ev = evaluateDescriptiveAnswer(item.data, descAnswers[item.data.id] ?? '');
        ok = ev.scorePercent >= 60;
        earned += (ev.scorePercent / 100) * item.marks;
      } else if (item.kind === 'debug') {
        const ans = (debugAnswers[item.data.id] ?? '').toLowerCase();
        ok =
          ans.includes(item.data.errorCategory.toLowerCase()) ||
          item.data.keywords.some((k) => ans.includes(k.toLowerCase()));
        if (ok) earned += item.marks;
      } else if (item.kind === 'coding') {
        ok = Boolean(codingPassed[item.data.id]);
        if (ok) earned += item.marks;
      }

      const tid = item.data.topicId;
      if (!tStats[tid]) tStats[tid] = { ok: 0, tot: 0 };
      tStats[tid].tot += 1;
      if (ok) tStats[tid].ok += 1;
    }

    const accuracy = maxScore > 0 ? Math.round((earned / maxScore) * 100) : 0;
    const weakTopics = Object.entries(tStats)
      .filter(([, v]) => v.ok / v.tot < 0.7)
      .map(([k]) => k as TopicId);

    const chMeta = CHAPTER_SEED_META.find((c) => c.id === chapterId);
    recordTestResult(
      {
        kind: 'chapter',
        chapterId,
        title: `Ch ${chapterId}: ${chMeta?.title ?? ''} Test`,
        score: Number(earned.toFixed(1)),
        maxScore,
        accuracy,
        timeSeconds: elapsed,
        weakTopics,
      },
      Object.entries(tStats).map(([tid, v]) => ({
        topicId: tid as TopicId,
        accuracy: Math.round((v.ok / v.tot) * 100),
      }))
    );
  };

  useEffect(() => {
    submitRef.current = handleSubmitTest;
  });

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-indigo-500" />
            Configurable Chapter-Wise Test
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Balanced mix of MCQs, Output Prediction, Descriptive, Error Identification &amp; Coding.
          </p>
        </div>

        {started && !submitted && (
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 font-mono font-bold text-sm">
            <Clock className="w-4 h-4" />
            {formatTimer(secondsLeft)}
          </div>
        )}
      </div>

      {/* Configuration Panel */}
      {!started && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 max-w-3xl">
          <h2 className="font-bold text-slate-900 dark:text-white">Configure Test Settings</h2>
          <div className="grid sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-600 dark:text-slate-300">Select Chapter</label>
              <select
                value={chapterId}
                onChange={(e) => setChapterId(Number(e.target.value))}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-medium"
              >
                {CHAPTER_SEED_META.map((c) => (
                  <option key={c.id} value={c.id}>
                    Ch {c.id}: {c.title}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-600 dark:text-slate-300">Difficulty Filter</label>
              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value as 'Mixed' | DifficultyLevel)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-medium"
              >
                <option value="Mixed">Balanced Mix (All Levels)</option>
                <option value="Beginner">Beginner</option>
                <option value="Easy">Easy</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-600 dark:text-slate-300">Number of Questions</label>
              <input
                type="number"
                min={5}
                max={25}
                value={questionCount}
                onChange={(e) => setQuestionCount(Math.max(5, Math.min(25, Number(e.target.value))))}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-medium"
              />
            </div>
            <div className="space-y-1.5">
              <label className="font-semibold text-slate-600 dark:text-slate-300">Time Limit (Minutes)</label>
              <input
                type="number"
                min={5}
                max={60}
                value={timeLimitMins}
                onChange={(e) => setTimeLimitMins(Math.max(5, Math.min(60, Number(e.target.value))))}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-medium"
              />
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="font-semibold text-slate-600 dark:text-slate-300">Include Question Types:</div>
            <div className="flex flex-wrap gap-3">
              {(
                [
                  ['mcq', 'MCQs'],
                  ['output', 'Output Prediction'],
                  ['descriptive', 'Conceptual / Descriptive'],
                  ['debug', 'Error Identification'],
                  ['coding', 'Coding Problem'],
                ] as const
              ).map(([k, label]) => (
                <label key={k} className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeTypes[k]}
                    onChange={(e) => setIncludeTypes({ ...includeTypes, [k]: e.target.checked })}
                    className="accent-indigo-600"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => startTest(false)}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm cursor-pointer"
          >
            Start Chapter {chapterId} Test ({testItems.length} Questions)
          </button>
        </div>
      )}

      {/* Results Banner */}
      {submitted && results && (
        <div className="rounded-2xl border border-indigo-500/30 bg-indigo-50/60 dark:bg-indigo-950/20 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Award className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Test Report: {results.earned} / {results.maxScore} Marks ({results.accuracy}%)
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Correct: {results.correctCount} • Incorrect: {results.incorrectCount} • Time taken:{' '}
                  {formatTimer(Math.max(0, timeLimitMins * 60 - secondsLeft))}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => startTest(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                Retake with New Questions
              </button>
              <button
                type="button"
                onClick={() => onNavigate('chapters', chapterId)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Revise Chapter Notes
              </button>
            </div>
          </div>

          {results.weakTopics.length > 0 && (
            <div className="text-xs text-rose-700 dark:text-rose-300 bg-rose-500/10 border border-rose-500/20 rounded-xl p-3">
              <strong>Recommended Revision Topics:</strong>{' '}
              {results.weakTopics.map(getTopicName).join(', ')}
            </div>
          )}
        </div>
      )}

      {/* Test Questions List */}
      {started && (
        <div className="space-y-4">
          {testItems.map((item, idx) => {
            const fb = results?.itemFeedback[idx];
            return (
              <div
                key={`${item.kind}_${item.data.id}`}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">
                    Q{idx + 1} • {item.kind.toUpperCase()} ({item.marks} Marks)
                  </span>
                  <DifficultyBadge level={item.data.difficulty} />
                </div>

                {item.kind === 'mcq' && (
                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {item.data.question}
                    </p>
                    {item.data.code && <CodeBlock code={item.data.code} compact />}
                    <div className="grid sm:grid-cols-2 gap-2">
                      {item.data.options.map((opt, oIdx) => {
                        const selected = mcqAnswers[item.data.id] === oIdx;
                        const correct = submitted && item.data.correctIndex === oIdx;
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={submitted}
                            onClick={() => setMcqAnswers({ ...mcqAnswers, [item.data.id]: oIdx })}
                            className={`text-left p-3 rounded-xl border text-xs cursor-pointer ${
                              correct
                                ? 'border-emerald-500 bg-emerald-500/10'
                                : selected
                                ? 'border-indigo-600 bg-indigo-500/10'
                                : 'border-slate-200 dark:border-slate-700'
                            }`}
                          >
                            <strong>{String.fromCharCode(65 + oIdx)}.</strong> {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {item.kind === 'output' && (
                  <div className="space-y-2.5">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Predict the exact output: {item.data.title}
                    </p>
                    <CodeBlock code={item.data.code} compact />
                    <textarea
                      rows={2}
                      disabled={submitted}
                      value={outputAnswers[item.data.id] ?? ''}
                      onChange={(e) =>
                        setOutputAnswers({ ...outputAnswers, [item.data.id]: e.target.value })
                      }
                      placeholder="Type expected stdout..."
                      className="code-editor w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                    />
                  </div>
                )}

                {item.kind === 'descriptive' && (
                  <div className="space-y-2.5">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {item.data.question}
                    </p>
                    <textarea
                      rows={4}
                      disabled={submitted}
                      value={descAnswers[item.data.id] ?? ''}
                      onChange={(e) =>
                        setDescAnswers({ ...descAnswers, [item.data.id]: e.target.value })
                      }
                      placeholder="Write your concise structured answer..."
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                    />
                  </div>
                )}

                {item.kind === 'debug' && (
                  <div className="space-y-2.5">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Identify the error and explain how to fix: {item.data.title}
                    </p>
                    <CodeBlock code={item.data.buggyCode} compact />
                    <input
                      type="text"
                      disabled={submitted}
                      value={debugAnswers[item.data.id] ?? ''}
                      onChange={(e) =>
                        setDebugAnswers({ ...debugAnswers, [item.data.id]: e.target.value })
                      }
                      placeholder="Error type (e.g., LogicError, TypeError) & fix..."
                      className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                    />
                  </div>
                )}

                {item.kind === 'coding' && (
                  <div className="space-y-2.5">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {item.data.title}: {item.data.description}
                    </p>
                    <PythonEditor
                      code={codingCode[item.data.id] ?? item.data.starterCode}
                      onChange={(val) => setCodingCode({ ...codingCode, [item.data.id]: val })}
                      starterCode={item.data.starterCode}
                      testCases={item.data.testCases}
                      onSubmitResults={(allPassed) =>
                        setCodingPassed({ ...codingPassed, [item.data.id]: allPassed })
                      }
                      heightClass="h-44"
                    />
                  </div>
                )}

                {fb && (
                  <div
                    className={`p-3 rounded-xl text-xs flex items-start gap-2 ${
                      fb.ok
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        : 'bg-rose-500/10 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {fb.ok ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <strong>
                        {fb.earned}/{item.marks} Marks:
                      </strong>{' '}
                      {fb.note}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {!submitted && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSubmitTest}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm cursor-pointer"
              >
                Submit Chapter Test
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

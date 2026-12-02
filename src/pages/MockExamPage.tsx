import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Bookmark,
  CheckCircle2,
  Clock,
  GraduationCap,
  RefreshCw,
} from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { PythonEditor } from '../components/PythonEditor';
import { useApp } from '../context/AppContext';
import { CODING_PROBLEMS, DESCRIPTIVE_QUESTIONS, OUTPUT_QUESTIONS } from '../data/banks';
import { ALL_MCQS } from '../data/mcqs';
import { getTopicName } from '../data/syllabusMeta';
import { evaluateDescriptiveAnswer } from '../engine/adaptiveEngine';
import type {
  CodingProblem,
  DescriptiveQuestion,
  MCQQuestion,
  OutputQuestion,
  TopicId,
} from '../types/syllabus';

interface ExamConfig {
  durationMinutes: number;
  mcqCount: number;
  mcqMarksEach: number;
  shortCount: number;
  shortMarksEach: number;
  descriptiveCount: number;
  descriptiveMarksEach: number;
  outputCount: number;
  outputMarksEach: number;
  codingCount: number;
  codingMarksEach: number;
}

type ExamItem =
  | { id: string; section: 'MCQ'; data: MCQQuestion; marks: number }
  | { id: string; section: 'Output Prediction'; data: OutputQuestion; marks: number }
  | { id: string; section: 'Short Answer'; data: DescriptiveQuestion; marks: number }
  | { id: string; section: 'Descriptive'; data: DescriptiveQuestion; marks: number }
  | { id: string; section: 'Coding'; data: CodingProblem; marks: number };

const DRAFT_KEY = 'pymaster_mock_exam_draft_v1';

export const MockExamPage: React.FC = () => {
  const { recordTestResult } = useApp();

  const [config, setConfig] = useState<ExamConfig>({
    durationMinutes: 90,
    mcqCount: 15,
    mcqMarksEach: 1,
    shortCount: 3,
    shortMarksEach: 3,
    descriptiveCount: 2,
    descriptiveMarksEach: 5,
    outputCount: 4,
    outputMarksEach: 2,
    codingCount: 2,
    codingMarksEach: 8,
  });

  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [examSeed, setExamSeed] = useState(1);
  const [activeIdx, setActiveIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(90 * 60);
  const [markedForReview, setMarkedForReview] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, string | number | boolean>>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Auto-save answers during the exam
  useEffect(() => {
    if (started && !submitted) {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(answers));
      } catch {
        // ignore
      }
    }
  }, [answers, started, submitted]);

  const examItems: ExamItem[] = useMemo(() => {
    const pick = <T,>(arr: T[], count: number) =>
      [...arr].sort(() => Math.random() - 0.5).slice(0, count);

    const items: ExamItem[] = [];
    // Spread MCQs across all 17 chapters
    const mcqs = pick(ALL_MCQS, config.mcqCount);
    mcqs.forEach((q, i) => items.push({ id: `ex_mcq_${i}`, section: 'MCQ', data: q, marks: config.mcqMarksEach }));

    const outs = pick(OUTPUT_QUESTIONS, config.outputCount);
    outs.forEach((q, i) =>
      items.push({ id: `ex_out_${i}`, section: 'Output Prediction', data: q, marks: config.outputMarksEach })
    );

    const shorts = pick(
      DESCRIPTIVE_QUESTIONS.filter((d) => d.marks <= 3),
      config.shortCount
    );
    const fallbackShorts =
      shorts.length < config.shortCount
        ? pick(DESCRIPTIVE_QUESTIONS, config.shortCount)
        : shorts;
    fallbackShorts.forEach((q, i) =>
      items.push({ id: `ex_short_${i}`, section: 'Short Answer', data: q, marks: config.shortMarksEach })
    );

    const longs = pick(
      DESCRIPTIVE_QUESTIONS.filter((d) => d.marks >= 5),
      config.descriptiveCount
    );
    longs.forEach((q, i) =>
      items.push({ id: `ex_desc_${i}`, section: 'Descriptive', data: q, marks: config.descriptiveMarksEach })
    );

    const codes = pick(CODING_PROBLEMS, config.codingCount);
    codes.forEach((q, i) =>
      items.push({ id: `ex_code_${i}`, section: 'Coding', data: q, marks: config.codingMarksEach })
    );

    return items;
  }, [config, examSeed]);

  const totalConfiguredMarks =
    config.mcqCount * config.mcqMarksEach +
    config.outputCount * config.outputMarksEach +
    config.shortCount * config.shortMarksEach +
    config.descriptiveCount * config.descriptiveMarksEach +
    config.codingCount * config.codingMarksEach;

  useEffect(() => {
    if (!started || submitted) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => clearInterval(t);
  }, [started, submitted]);

  const submitExamRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (started && !submitted && secondsLeft === 0) {
      submitExamRef.current();
    }
  }, [secondsLeft, started, submitted]);

  const startExam = (fresh = true) => {
    if (fresh) {
      setExamSeed((s) => s + 1);
      setAnswers({});
      setMarkedForReview({});
      localStorage.removeItem(DRAFT_KEY);
    }
    setActiveIdx(0);
    setSecondsLeft(config.durationMinutes * 60);
    setSubmitted(false);
    setStarted(true);
  };

  const report = useMemo(() => {
    if (!submitted) return null;
    const sections: Record<string, { score: number; maxScore: number }> = {};
    const topicMap: Record<string, { ok: number; tot: number }> = {};
    let totalScore = 0;
    let maxScore = 0;

    for (const item of examItems) {
      if (!sections[item.section]) sections[item.section] = { score: 0, maxScore: 0 };
      sections[item.section].maxScore += item.marks;
      maxScore += item.marks;

      let earned = 0;
      let ok = false;
      const ans = answers[item.id];

      if (item.section === 'MCQ') {
        ok = ans === item.data.correctIndex;
        earned = ok ? item.marks : 0;
      } else if (item.section === 'Output Prediction') {
        ok = String(ans ?? '').trimEnd() === item.data.expectedOutput.trimEnd();
        earned = ok ? item.marks : 0;
      } else if (item.section === 'Short Answer' || item.section === 'Descriptive') {
        const ev = evaluateDescriptiveAnswer(item.data, String(ans ?? ''));
        earned = Number(((ev.scorePercent / 100) * item.marks).toFixed(1));
        ok = ev.scorePercent >= 60;
      } else if (item.section === 'Coding') {
        ok = answers[`${item.id}_passed`] === true;
        earned = ok ? item.marks : 0;
      }

      sections[item.section].score = Number((sections[item.section].score + earned).toFixed(1));
      totalScore += earned;

      const tid = item.data.topicId;
      if (!topicMap[tid]) topicMap[tid] = { ok: 0, tot: 0 };
      topicMap[tid].tot += 1;
      if (ok) topicMap[tid].ok += 1;
    }

    const accuracy = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
    const weakTopics = Object.entries(topicMap)
      .filter(([, v]) => v.ok / v.tot < 0.65)
      .map(([k]) => k as TopicId);

    return {
      totalScore: Number(totalScore.toFixed(1)),
      maxScore,
      accuracy,
      weakTopics,
      sectionBreakdown: Object.entries(sections).map(([name, v]) => ({
        name,
        score: v.score,
        maxScore: v.maxScore,
      })),
    };
  }, [submitted, examItems, answers]);

  const handleSubmitExam = () => {
    if (submitted) return;
    setSubmitted(true);
    localStorage.removeItem(DRAFT_KEY);

    // Calculate summary for history
    let totalScore = 0;
    let maxScore = 0;
    const sections: Record<string, { score: number; maxScore: number }> = {};
    const topicMap: Record<string, { ok: number; tot: number }> = {};

    for (const item of examItems) {
      if (!sections[item.section]) sections[item.section] = { score: 0, maxScore: 0 };
      sections[item.section].maxScore += item.marks;
      maxScore += item.marks;

      let earned = 0;
      let ok = false;
      const ans = answers[item.id];
      if (item.section === 'MCQ') {
        ok = ans === item.data.correctIndex;
        earned = ok ? item.marks : 0;
      } else if (item.section === 'Output Prediction') {
        ok = String(ans ?? '').trimEnd() === item.data.expectedOutput.trimEnd();
        earned = ok ? item.marks : 0;
      } else if (item.section === 'Short Answer' || item.section === 'Descriptive') {
        const ev = evaluateDescriptiveAnswer(item.data, String(ans ?? ''));
        earned = Number(((ev.scorePercent / 100) * item.marks).toFixed(1));
        ok = ev.scorePercent >= 60;
      } else if (item.section === 'Coding') {
        ok = answers[`${item.id}_passed`] === true;
        earned = ok ? item.marks : 0;
      }
      sections[item.section].score += earned;
      totalScore += earned;

      const tid = item.data.topicId;
      if (!topicMap[tid]) topicMap[tid] = { ok: 0, tot: 0 };
      topicMap[tid].tot += 1;
      if (ok) topicMap[tid].ok += 1;
    }

    const accuracy = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
    const weakTopics = Object.entries(topicMap)
      .filter(([, v]) => v.ok / v.tot < 0.65)
      .map(([k]) => k as TopicId);

    recordTestResult({
      kind: 'mock',
      title: `Full Semester Mock Exam (${maxScore} Marks)`,
      score: Number(totalScore.toFixed(1)),
      maxScore,
      accuracy,
      timeSeconds: Math.max(1, config.durationMinutes * 60 - secondsLeft),
      weakTopics,
      sectionBreakdown: Object.entries(sections).map(([name, v]) => ({
        name,
        score: Number(v.score.toFixed(1)),
        maxScore: v.maxScore,
      })),
    });
  };

  useEffect(() => {
    submitExamRef.current = handleSubmitExam;
  });

  const formatTimer = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return h > 0
      ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const currentItem = examItems[activeIdx];

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-fuchsia-500" />
            Semester Mock Examination Mode (All 17 Chapters)
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Configure your university&rsquo;s exact exam pattern (sections, question counts, marks &amp; timer). Answers auto-save during the test.
          </p>
        </div>

        {started && !submitted && (
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 font-mono font-bold text-sm">
              <Clock className="w-4 h-4" />
              {formatTimer(secondsLeft)}
            </div>
            <button
              type="button"
              onClick={handleSubmitExam}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer"
            >
              Submit Exam
            </button>
          </div>
        )}
      </div>

      {/* Configurable University Pattern */}
      {!started && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5 max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-bold text-slate-900 dark:text-white">
              Configure Your University Exam Pattern
            </h2>
            <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold">
              Total Marks: {totalConfiguredMarks}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="font-bold text-slate-800 dark:text-slate-200">Exam Duration (mins)</div>
              <input
                type="number"
                min={15}
                max={240}
                value={config.durationMinutes}
                onChange={(e) => setConfig({ ...config, durationMinutes: Math.max(15, Number(e.target.value)) })}
                className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>

            {(
              [
                ['MCQs', 'mcqCount', 'mcqMarksEach', 40],
                ['Output Prediction', 'outputCount', 'outputMarksEach', OUTPUT_QUESTIONS.length],
                ['Short-Answer', 'shortCount', 'shortMarksEach', DESCRIPTIVE_QUESTIONS.length],
                ['Descriptive', 'descriptiveCount', 'descriptiveMarksEach', 10],
                ['Coding Problems', 'codingCount', 'codingMarksEach', CODING_PROBLEMS.length],
              ] as const
            ).map(([label, countKey, marksKey, maxAvail]) => (
              <div key={label} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="font-bold text-slate-800 dark:text-slate-200">{label}</div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[11px] text-slate-500">Questions (max {maxAvail})</span>
                    <input
                      type="number"
                      min={0}
                      max={maxAvail}
                      value={config[countKey]}
                      onChange={(e) =>
                        setConfig({ ...config, [countKey]: Math.max(0, Math.min(maxAvail, Number(e.target.value))) })
                      }
                      className="w-full mt-0.5 p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500">Marks each</span>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={config[marksKey]}
                      onChange={(e) =>
                        setConfig({ ...config, [marksKey]: Math.max(1, Number(e.target.value)) })
                      }
                      className="w-full mt-0.5 p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={examItems.length === 0}
            onClick={() => startExam(true)}
            className="px-6 py-3 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 disabled:opacity-40 text-white font-semibold text-sm cursor-pointer"
          >
            Begin Mock Examination ({examItems.length} Questions • {totalConfiguredMarks} Marks)
          </button>
        </div>
      )}

      {/* Post-Exam Report */}
      {submitted && report && (
        <div className="rounded-2xl border border-fuchsia-500/30 bg-fuchsia-50/40 dark:bg-fuchsia-950/20 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Award className="w-8 h-8 text-fuchsia-600 dark:text-fuchsia-400" />
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Mock Examination Report: {report.totalScore} / {report.maxScore} ({report.accuracy}%)
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Objective &amp; Coding sections graded automatically; Descriptive answers evaluated on conceptual coverage.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setStarted(false);
                setSubmitted(false);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Configure New Mock Exam
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {report.sectionBreakdown.map((sec) => (
              <div key={sec.name} className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
                <div className="font-semibold text-slate-500">{sec.name}</div>
                <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  {sec.score} / {sec.maxScore}
                </div>
              </div>
            ))}
          </div>

          {report.weakTopics.length > 0 && (
            <div className="text-xs text-rose-700 dark:text-rose-300 bg-rose-500/10 border border-rose-500/20 rounded-xl p-3">
              <strong>Topics Needing Revision:</strong> {report.weakTopics.map(getTopicName).join(', ')}
            </div>
          )}
        </div>
      )}

      {/* Active Exam Navigation & Question View */}
      {started && currentItem && (
        <div className="grid lg:grid-cols-4 gap-5">
          {/* Question Palette */}
          <div className="lg:col-span-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3 h-fit">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Question Palette ({examItems.length})
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {examItems.map((it, i) => {
                const answered =
                  answers[it.id] !== undefined && answers[it.id] !== '' ||
                  answers[`${it.id}_passed`] === true;
                const flagged = markedForReview[it.id];
                return (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => setActiveIdx(i)}
                    className={`h-8 rounded-lg text-xs font-bold cursor-pointer border transition-all ${
                      i === activeIdx
                        ? 'ring-2 ring-indigo-500 border-indigo-600'
                        : 'border-slate-200 dark:border-slate-700'
                    } ${
                      flagged
                        ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                        : answered
                        ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
            <div className="text-[11px] text-slate-500 space-y-1 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div>Green = Answered • Amber = Review</div>
              <div>Auto-saved locally during exam</div>
            </div>
          </div>

          {/* Active Question Panel */}
          <div className="lg:col-span-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-bold text-fuchsia-600 dark:text-fuchsia-400">
                Question {activeIdx + 1} of {examItems.length} • {currentItem.section} ({currentItem.marks} Marks) • Ch{' '}
                {currentItem.data.chapterId}
              </div>
              {!submitted && (
                <button
                  type="button"
                  onClick={() =>
                    setMarkedForReview({
                      ...markedForReview,
                      [currentItem.id]: !markedForReview[currentItem.id],
                    })
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                    markedForReview[currentItem.id]
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                  {markedForReview[currentItem.id] ? 'Marked for Review' : 'Mark for Review'}
                </button>
              )}
            </div>

            {currentItem.section === 'MCQ' && (
              <div className="space-y-3">
                <p className="text-base font-semibold text-slate-900 dark:text-white">
                  {currentItem.data.question}
                </p>
                {currentItem.data.code && <CodeBlock code={currentItem.data.code} compact />}
                <div className="space-y-2">
                  {currentItem.data.options.map((opt, oIdx) => {
                    const selected = answers[currentItem.id] === oIdx;
                    const isRight = submitted && currentItem.data.correctIndex === oIdx;
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers({ ...answers, [currentItem.id]: oIdx })}
                        className={`w-full text-left p-3 rounded-xl border text-sm cursor-pointer ${
                          isRight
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
                {submitted && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl">
                    <strong>Explanation:</strong> {currentItem.data.explanation}
                  </p>
                )}
              </div>
            )}

            {currentItem.section === 'Output Prediction' && (
              <div className="space-y-3">
                <p className="text-base font-semibold text-slate-900 dark:text-white">
                  Predict exact output: {currentItem.data.title}
                </p>
                <CodeBlock code={currentItem.data.code} compact />
                <textarea
                  rows={3}
                  disabled={submitted}
                  value={String(answers[currentItem.id] ?? '')}
                  onChange={(e) => setAnswers({ ...answers, [currentItem.id]: e.target.value })}
                  placeholder="Enter exact predicted output..."
                  className="code-editor w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
                />
                {submitted && (
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-xs space-y-1">
                    <div>
                      <strong>Expected Output:</strong> <code>{currentItem.data.expectedOutput}</code>
                    </div>
                    <p>{currentItem.data.explanation}</p>
                  </div>
                )}
              </div>
            )}

            {(currentItem.section === 'Short Answer' || currentItem.section === 'Descriptive') && (
              <div className="space-y-3">
                <p className="text-base font-semibold text-slate-900 dark:text-white">
                  {currentItem.data.question}
                </p>
                {currentItem.data.code && <CodeBlock code={currentItem.data.code} compact />}
                <textarea
                  rows={6}
                  disabled={submitted}
                  value={String(answers[currentItem.id] ?? '')}
                  onChange={(e) => setAnswers({ ...answers, [currentItem.id]: e.target.value })}
                  placeholder={`Write your ${currentItem.marks}-mark answer...`}
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
                />
                {submitted && (
                  <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-xs space-y-1.5">
                    <div className="font-bold text-emerald-700 dark:text-emerald-300">Model Answer:</div>
                    <p className="whitespace-pre-wrap text-slate-700 dark:text-slate-300">
                      {currentItem.data.modelAnswer}
                    </p>
                  </div>
                )}
              </div>
            )}

            {currentItem.section === 'Coding' && (
              <div className="space-y-3">
                <p className="text-base font-semibold text-slate-900 dark:text-white">
                  {currentItem.data.title}: {currentItem.data.description}
                </p>
                <p className="text-xs text-slate-500">
                  Input: {currentItem.data.inputFormat} | Output: {currentItem.data.outputFormat}
                </p>
                <PythonEditor
                  code={String(answers[currentItem.id] ?? currentItem.data.starterCode)}
                  onChange={(val) => setAnswers({ ...answers, [currentItem.id]: val })}
                  starterCode={currentItem.data.starterCode}
                  testCases={currentItem.data.testCases}
                  onSubmitResults={(allPassed) =>
                    setAnswers({ ...answers, [`${currentItem.id}_passed`]: allPassed })
                  }
                  heightClass="h-48"
                />
                {submitted && (
                  <div className="space-y-2">
                    <CodeBlock code={currentItem.data.solutionCode} title="Model Coding Solution" compact />
                  </div>
                )}
              </div>
            )}

            {/* Next/Prev navigation */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                disabled={activeIdx === 0}
                onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer"
              >
                ← Previous
              </button>
              <div className="flex items-center gap-2">
                {activeIdx < examItems.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setActiveIdx((i) => Math.min(examItems.length - 1, i + 1))}
                    className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
                  >
                    Next →
                  </button>
                ) : (
                  !submitted && (
                    <button
                      type="button"
                      onClick={handleSubmitExam}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      Finish &amp; Submit Exam
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

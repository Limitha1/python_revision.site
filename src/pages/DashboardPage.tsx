import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Bug,
  CheckCircle2,
  Code2,
  FileText,
  Flame,
  GraduationCap,
  Layers,
  Sparkles,
  Target,
  Terminal,
  TrendingUp,
} from 'lucide-react';
import { DifficultyBadge, ProgressRing, StatusBadge } from '../components/Badges';
import { useApp } from '../context/AppContext';
import { CHAPTER_SEED_META, TOPICS_META } from '../data/syllabusMeta';
import { computeTopicMastery } from '../engine/adaptiveEngine';
import type { NavSection } from '../types/syllabus';

interface DashboardPageProps {
  onNavigate: (section: NavSection, chapterId?: number) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const { state } = useApp();

  const chapterValues = Object.values(state.chapters);
  const avgProgress = Math.round(
    chapterValues.reduce((acc, ch) => acc + ch.progressPercent, 0) / chapterValues.length
  );

  const mcqAttempts = Object.entries(state.topicSkillStates)
    .filter(([k]) => k.endsWith(':mcq'))
    .flatMap(([, st]) => st.attempts);
  const mcqAcc =
    mcqAttempts.length > 0
      ? Math.round((mcqAttempts.filter((a) => a.correct).length / mcqAttempts.length) * 100)
      : null;

  const outputAttempts = Object.entries(state.topicSkillStates)
    .filter(([k]) => k.endsWith(':output'))
    .flatMap(([, st]) => st.attempts);
  const outputAcc =
    outputAttempts.length > 0
      ? Math.round((outputAttempts.filter((a) => a.correct).length / outputAttempts.length) * 100)
      : null;

  const topicMasteries = TOPICS_META.map((t) => computeTopicMastery(state, t.id));
  const verifiedMasteryAvg = Math.round(
    topicMasteries.reduce((sum, m) => sum + m.masteryPercent, 0) / topicMasteries.length
  );

  // Priority chapters (Chapters 12, 14, 17, 13 or lowest progress)
  const priorityChapters = [...CHAPTER_SEED_META]
    .sort((a, b) => {
      const pA = state.chapters[a.id]?.progressPercent ?? a.initialProgress;
      const pB = state.chapters[b.id]?.progressPercent ?? b.initialProgress;
      return pA - pB;
    })
    .slice(0, 4);

  const completedOrMastered = chapterValues.filter(
    (c) => c.status === 'Revision completed' || c.status === 'Mastered'
  ).length;

  const quickTools: {
    id: NavSection;
    label: string;
    desc: string;
    icon: React.ReactNode;
    accent: string;
  }[] = [
    {
      id: 'chapters',
      label: 'Learn Chapters',
      desc: 'Concepts, examples, short notes & comparisons',
      icon: <BookOpen className="w-5 h-5" />,
      accent: 'text-indigo-500 bg-indigo-500/10',
    },
    {
      id: 'mcq',
      label: 'MCQ Practice (510+)',
      desc: 'Adaptive, chapter-wise, random & missed retries',
      icon: <CheckCircle2 className="w-5 h-5" />,
      accent: 'text-emerald-500 bg-emerald-500/10',
    },
    {
      id: 'output',
      label: 'Predict the Output',
      desc: 'Predict stdout & trace variables line by line',
      icon: <Terminal className="w-5 h-5" />,
      accent: 'text-amber-500 bg-amber-500/10',
    },
    {
      id: 'logic',
      label: 'Logic Builder',
      desc: '9-step thinking framework + 3-level hints',
      icon: <Brain className="w-5 h-5" />,
      accent: 'text-violet-500 bg-violet-500/10',
    },
    {
      id: 'coding',
      label: 'Coding Practice',
      desc: 'Live Python 3 WASM sandbox & test cases',
      icon: <Code2 className="w-5 h-5" />,
      accent: 'text-sky-500 bg-sky-500/10',
    },
    {
      id: 'debug',
      label: 'Find the Error',
      desc: 'Diagnose & fix syntax, logic & runtime bugs',
      icon: <Bug className="w-5 h-5" />,
      accent: 'text-rose-500 bg-rose-500/10',
    },
    {
      id: 'descriptive',
      label: 'Descriptive Q&A',
      desc: '2/3/5/8-mark answers with keyword evaluator',
      icon: <FileText className="w-5 h-5" />,
      accent: 'text-teal-500 bg-teal-500/10',
    },
    {
      id: 'mock-exam',
      label: 'Semester Mock Exam',
      desc: 'Configurable full-syllabus timed paper',
      icon: <GraduationCap className="w-5 h-5" />,
      accent: 'text-fuchsia-500 bg-fuchsia-500/10',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-6 text-white shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-medium backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>First-Year CSE (AI) • Complete 17-Chapter Python Exam Platform</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Master Python Concepts, Output Tracing &amp; Semester Exams
            </h1>
            <p className="text-indigo-100 text-sm leading-relaxed">
              Your baseline programming foundations start at <strong>~64% verified mastery</strong> (weighted across
              theory, coding &amp; practice). Focus first on <strong>Functions (51%)</strong>,{' '}
              <strong>List Methods &amp; Tuples (52%)</strong>, <strong>Python Standard Library (56%)</strong>, and{' '}
              <strong>Built-in Functions (58%)</strong>, while verifying stronger chapters with timed tests.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('chapters', 12)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-indigo-700 font-semibold text-sm hover:bg-indigo-50 transition-colors cursor-pointer"
              >
                Start Priority Chapter: Functions
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('revision')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Open Adaptive Revision Center
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 shrink-0">
            <div className="rounded-xl bg-white/12 backdrop-blur-xs p-3.5 text-center">
              <div className="text-2xl font-bold">{avgProgress}%</div>
              <div className="text-[11px] text-indigo-100">Syllabus Progress</div>
            </div>
            <div className="rounded-xl bg-white/12 backdrop-blur-xs p-3.5 text-center">
              <div className="text-2xl font-bold">{verifiedMasteryAvg}%</div>
              <div className="text-[11px] text-indigo-100">Verified Mastery</div>
            </div>
            <div className="rounded-xl bg-white/12 backdrop-blur-xs p-3.5 text-center">
              <div className="flex items-center justify-center gap-1 text-2xl font-bold">
                <Flame className="w-5 h-5 text-amber-300" />
                {state.streakDays}
              </div>
              <div className="text-[11px] text-indigo-100">Day Streak</div>
            </div>
            <div className="rounded-xl bg-white/12 backdrop-blur-xs p-3.5 text-center">
              <div className="text-2xl font-bold">{completedOrMastered}/17</div>
              <div className="text-[11px] text-indigo-100">Chapters Revised</div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">
            <span>MCQ Accuracy</span>
            <Target className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {mcqAcc !== null ? `${mcqAcc}%` : '—'}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {mcqAttempts.length} attempted • {state.wrongQuestionIds.length} to retry
          </div>
        </div>

        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">
            <span>Output Prediction</span>
            <Terminal className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {outputAcc !== null ? `${outputAcc}%` : '—'}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {state.solvedOutputIds.length} traced correctly
          </div>
        </div>

        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">
            <span>Coding Solved</span>
            <Code2 className="w-4 h-4 text-sky-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {state.solvedCodingIds.length} / 34
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {state.solvedDebugIds.length} debugged • {state.solvedLogicIds.length} logic
          </div>
        </div>

        <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium mb-1">
            <span>Tests &amp; Mocks</span>
            <Award className="w-4 h-4 text-violet-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {state.testHistory.length}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            {state.testHistory[0] ? `Latest: ${state.testHistory[0].accuracy}%` : 'Take your first chapter test'}
          </div>
        </div>
      </div>

      {/* Priority Chapters + Practice Modules */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Priority Focus */}
        <div className="lg:col-span-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-rose-500" />
              <h2 className="font-bold text-slate-900 dark:text-white">Priority Chapters</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('progress')}
              className="text-xs text-indigo-600 dark:text-indigo-400 font-medium hover:underline cursor-pointer"
            >
              View all 17
            </button>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Ranked by lowest current progress so you close exam gaps fastest.
          </p>
          <div className="space-y-3">
            {priorityChapters.map((ch) => {
              const prog = state.chapters[ch.id];
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onNavigate('chapters', ch.id)}
                  className="w-full text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 bg-slate-50/70 dark:bg-slate-800/40 transition-all flex items-center gap-3 cursor-pointer"
                >
                  <ProgressRing
                    percent={prog?.progressPercent ?? ch.initialProgress}
                    size={46}
                    strokeWidth={4}
                    colorClass="text-rose-500"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-rose-600 dark:text-rose-400 font-semibold">
                      Chapter {ch.id} • High Priority
                    </div>
                    <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                      {ch.title}
                    </div>
                    <div className="mt-1">
                      <StatusBadge status={prog?.status ?? 'Learning'} />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Learning & Practice Hub */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-500" />
              <h2 className="font-bold text-slate-900 dark:text-white">Study &amp; Practice Modules</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('flashcards')}
              className="text-xs text-indigo-600 dark:text-indigo-400 font-medium hover:underline cursor-pointer"
            >
              Quick Flashcards →
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {quickTools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => onNavigate(tool.id)}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 bg-slate-50/60 dark:bg-slate-800/30 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20 text-left transition-all flex items-start gap-3.5 cursor-pointer group"
              >
                <div className={`p-2.5 rounded-xl shrink-0 ${tool.accent}`}>{tool.icon}</div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {tool.label}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{tool.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Topic Adaptive Snapshot & Recent Difficulty Changes */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              <h2 className="font-bold text-slate-900 dark:text-white">Topic-Wise Adaptive Levels</h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('revision')}
              className="text-xs text-indigo-600 dark:text-indigo-400 font-medium hover:underline cursor-pointer"
            >
              Adaptive Settings &amp; Details →
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-2.5 max-h-72 overflow-y-auto pr-1">
            {topicMasteries.map((tm) => (
              <div
                key={tm.topicId}
                className="p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                    {tm.topicName}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    MCQ: <DifficultyBadge level={tm.skillLevels.mcq} /> • Code:{' '}
                    <DifficultyBadge level={tm.skillLevels.coding} />
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 shrink-0">
                  {tm.totalAttempts > 0 ? `${tm.overallAccuracy}%` : 'New'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h2 className="font-bold text-slate-900 dark:text-white">Adaptive Difficulty Log</h2>
          {state.progressionHistory.length === 0 ? (
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Answer at least 10 questions in any topic or complete consecutive assessments at 90%+ to unlock
              automatic topic-skill difficulty progression with personalized explanations.
            </div>
          ) : (
            <div className="space-y-2.5 max-h-64 overflow-y-auto">
              {state.progressionHistory.slice(0, 6).map((ev) => (
                <div
                  key={ev.id}
                  className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/60 dark:border-indigo-800/40 text-xs"
                >
                  <div className="font-semibold text-indigo-700 dark:text-indigo-300">
                    {ev.fromLevel} → {ev.toLevel}
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 mt-1">{ev.reason}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* All 17 Syllabus Chapters Quick Grid */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold text-slate-900 dark:text-white">All 17 Syllabus Chapters</h2>
          <span className="text-xs text-slate-500">Click any chapter to open its full learning module</span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {CHAPTER_SEED_META.map((ch) => {
            const prog = state.chapters[ch.id];
            const pct = prog?.progressPercent ?? ch.initialProgress;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onNavigate('chapters', ch.id)}
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500/60 bg-slate-50/60 dark:bg-slate-800/30 text-left transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    Ch {ch.id}
                  </span>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{pct}%</span>
                </div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 line-clamp-1">
                  {ch.title}
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 mt-2.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      pct >= 85 ? 'bg-emerald-500' : pct >= 65 ? 'bg-amber-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <StatusBadge status={prog?.status ?? 'Learning'} />
                  {ch.priority === 'High' && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500">
                      Priority
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

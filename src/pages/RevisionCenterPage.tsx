import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Flame,
  Sliders,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { DifficultyBadge } from '../components/Badges';
import { useApp } from '../context/AppContext';
import { CHAPTER_SEED_META, TOPICS_META } from '../data/syllabusMeta';
import {
  ALL_SKILLS,
  computeTopicMastery,
  getNextDifficulty,
  getSkillLabel,
} from '../engine/adaptiveEngine';
import type { NavSection } from '../types/syllabus';

interface RevisionCenterPageProps {
  onNavigate: (section: NavSection, chapterId?: number) => void;
}

export const RevisionCenterPage: React.FC<RevisionCenterPageProps> = ({ onNavigate }) => {
  const { state, updateThresholds } = useApp();

  const masteries = TOPICS_META.map((t) => computeTopicMastery(state, t.id));

  // Weak topics: either struggling, low accuracy (<70% with attempts), or linked to low-progress chapters
  const weakTopics = [...masteries]
    .filter((m) => {
      const chProg = state.chapters[m.chapterId]?.progressPercent ?? 60;
      return (m.totalAttempts > 0 && m.overallAccuracy < 75) || chProg < 65 || m.trend === 'Struggling';
    })
    .sort((a, b) => a.masteryPercent - b.masteryPercent);

  const recommendedChapters = [...CHAPTER_SEED_META]
    .map((ch) => ({
      ...ch,
      currentProgress: state.chapters[ch.id]?.progressPercent ?? ch.initialProgress,
      status: state.chapters[ch.id]?.status ?? 'Learning',
    }))
    .sort((a, b) => a.currentProgress - b.currentProgress)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-500" />
            Adaptive Revision Center &amp; Topic Difficulty Engine
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Independent difficulty progression per topic and per skill (MCQ, Output, Coding, Debugging, Descriptive, Logic).
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('mcq')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
        >
          Retry {state.wrongQuestionIds.length} Missed MCQs
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Weak Topics & Recommended Actions */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-rose-500/30 bg-rose-50/40 dark:bg-rose-950/15 p-5 space-y-3">
          <div className="flex items-center gap-2 font-bold text-rose-700 dark:text-rose-300">
            <Flame className="w-5 h-5" />
            Weak Topics &amp; Priority Revision Queue
          </div>
          {weakTopics.length === 0 ? (
            <p className="text-xs text-slate-600 dark:text-slate-300">
              No struggling topics detected yet! Keep practising across all chapters to verify mastery.
            </p>
          ) : (
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {weakTopics.map((tm) => (
                <div
                  key={tm.topicId}
                  className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-semibold text-sm text-slate-900 dark:text-white">
                      {tm.topicName} <span className="text-xs text-slate-500">(Ch {tm.chapterId})</span>
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Mastery: {tm.masteryPercent}% •{' '}
                      {tm.totalAttempts > 0 ? `Accuracy: ${tm.overallAccuracy}%` : 'Needs verification practice'}
                      {tm.weakSkills.length > 0 && (
                        <span className="text-rose-500">
                          {' '}
                          • Weak in: {tm.weakSkills.map(getSkillLabel).join(', ')}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onNavigate('chapters', tm.chapterId)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
                    >
                      Notes
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('mcq', tm.chapterId)}
                      className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
                    >
                      Practise
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Recommended Chapters to Revise Next
          </div>
          <div className="space-y-2.5">
            {recommendedChapters.map((ch) => (
              <div
                key={ch.id}
                className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    Chapter {ch.id} • {ch.currentProgress}% Progress
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">{ch.title}</div>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('flashcards', ch.id)}
                    className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    Cards
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('chapter-test', ch.id)}
                    className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
                  >
                    Test
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Topic-Wise Skill Matrix */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
            Topic-Wise Difficulty &amp; Mastery Matrix
          </div>
          <span className="text-xs text-slate-500">
            Mastered requires 90%+ MCQs, 85%+ Output, 80%+ Coding &amp; Chapter Assessment
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
                <th className="p-3 font-semibold">Topic</th>
                <th className="p-3 font-semibold">Status</th>
                <th className="p-3 font-semibold">Accuracy</th>
                <th className="p-3 font-semibold">Attempts</th>
                <th className="p-3 font-semibold">Mastery</th>
                {ALL_SKILLS.map((sk) => (
                  <th key={sk} className="p-3 font-semibold capitalize">
                    {sk}
                  </th>
                ))}
                <th className="p-3 font-semibold">Next Level</th>
              </tr>
            </thead>
            <tbody>
              {masteries.map((tm) => {
                const nextMcq = getNextDifficulty(tm.skillLevels.mcq);
                return (
                  <tr
                    key={tm.topicId}
                    className="border-b border-slate-100 dark:border-slate-800/70 hover:bg-slate-50/70 dark:hover:bg-slate-800/30"
                  >
                    <td className="p-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                      {tm.topicName}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          tm.isMastered
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            : tm.trend === 'Struggling'
                            ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                            : tm.trend === 'Ready to advance'
                            ? 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'
                            : 'bg-slate-500/10 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {tm.isMastered ? 'Mastered' : tm.trend}
                      </span>
                    </td>
                    <td className="p-3 font-bold">
                      {tm.totalAttempts > 0 ? `${tm.overallAccuracy}%` : '—'}
                    </td>
                    <td className="p-3">{tm.totalAttempts}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <div className="w-14 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                          <div
                            className="h-full bg-indigo-500 rounded-full"
                            style={{ width: `${tm.masteryPercent}%` }}
                          />
                        </div>
                        <span>{tm.masteryPercent}%</span>
                      </div>
                    </td>
                    {ALL_SKILLS.map((sk) => (
                      <td key={sk} className="p-3">
                        <DifficultyBadge level={tm.skillLevels[sk]} />
                      </td>
                    ))}
                    <td className="p-3 text-slate-500">{nextMcq ?? 'Max (Expert)'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Configurable Adaptive Thresholds & History */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            <Sliders className="w-5 h-5 text-indigo-500" />
            Configurable Adaptive Progression Rules
          </div>
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                Promote Threshold (% over window)
              </span>
              <input
                type="number"
                min={70}
                max={100}
                value={state.thresholds.upAccuracyPercent}
                onChange={(e) =>
                  updateThresholds({ ...state.thresholds, upAccuracyPercent: Number(e.target.value) })
                }
                className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                Consecutive Assessments (%)
              </span>
              <input
                type="number"
                min={75}
                max={100}
                value={state.thresholds.consecutiveAssessmentThreshold}
                onChange={(e) =>
                  updateThresholds({
                    ...state.thresholds,
                    consecutiveAssessmentThreshold: Number(e.target.value),
                  })
                }
                className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                Support / Step-Down Below (%)
              </span>
              <input
                type="number"
                min={30}
                max={75}
                value={state.thresholds.downAccuracyPercent}
                onChange={(e) =>
                  updateThresholds({
                    ...state.thresholds,
                    downAccuracyPercent: Number(e.target.value),
                  })
                }
                className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-slate-600 dark:text-slate-300">
                Minimum Attempts Window
              </span>
              <input
                type="number"
                min={5}
                max={20}
                value={state.thresholds.evaluationWindow}
                onChange={(e) =>
                  updateThresholds({ ...state.thresholds, evaluationWindow: Number(e.target.value) })
                }
                className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
            <Award className="w-5 h-5 text-violet-500" />
            Difficulty Progression History
          </div>
          {state.progressionHistory.length === 0 ? (
            <p className="text-xs text-slate-500">
              No automatic difficulty transitions triggered yet. Complete {state.thresholds.evaluationWindow} questions
              in any topic skill to trigger evaluation.
            </p>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {state.progressionHistory.map((ev) => (
                <div
                  key={ev.id}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs"
                >
                  <div className="font-semibold text-indigo-600 dark:text-indigo-400">
                    {ev.fromLevel} → {ev.toLevel} ({new Date(ev.timestamp).toLocaleTimeString()})
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 mt-0.5">{ev.reason}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

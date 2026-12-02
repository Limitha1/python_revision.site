import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  GitCompare,
  GraduationCap,
  Layers,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { StatusBadge } from '../components/Badges';
import { CodeBlock } from '../components/CodeBlock';
import { useApp } from '../context/AppContext';
import { ALL_CHAPTERS, getChapterContent } from '../data/chapters';
import type { ChapterStatus, NavSection } from '../types/syllabus';

interface ChapterLearnPageProps {
  selectedChapterId: number;
  onSelectChapter: (chapterId: number) => void;
  onNavigate: (section: NavSection, chapterId?: number) => void;
}

type ChapterTab = 'concepts' | 'examples' | 'short-notes' | 'important' | 'comparisons';

const STATUS_OPTIONS: ChapterStatus[] = [
  'Not started',
  'Learning',
  'Practising',
  'Revision completed',
  'Mastered',
];

export const ChapterLearnPage: React.FC<ChapterLearnPageProps> = ({
  selectedChapterId,
  onSelectChapter,
  onNavigate,
}) => {
  const { state, updateChapterStatus, markChapterNotesRead } = useApp();
  const [activeTab, setActiveTab] = useState<ChapterTab>('concepts');

  const chapter = getChapterContent(selectedChapterId);
  const progress = state.chapters[chapter.id];

  useEffect(() => {
    if (activeTab === 'concepts') markChapterNotesRead(chapter.id, 'notes');
    if (activeTab === 'short-notes') markChapterNotesRead(chapter.id, 'shortNotes');
  }, [chapter.id, activeTab]);

  const tabs: { id: ChapterTab; label: string; icon: React.ReactNode }[] = [
    { id: 'concepts', label: 'A. Conceptual Learning', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'examples', label: 'B. Detailed Examples', icon: <Code2 className="w-4 h-4" /> },
    { id: 'short-notes', label: 'C. Short Notes & Quick Revision', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'important', label: 'D. Important Points for Exams', icon: <AlertTriangle className="w-4 h-4" /> },
    { id: 'comparisons', label: 'E. Concept Comparisons', icon: <GitCompare className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-5">
      {/* Chapter Selector Strip */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Chapter
            </label>
            <select
              value={chapter.id}
              onChange={(e) => onSelectChapter(Number(e.target.value))}
              className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            >
              {ALL_CHAPTERS.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  Ch {ch.id}: {ch.title} ({state.chapters[ch.id]?.progressPercent ?? ch.initialProgress}%)
                </option>
              ))}
            </select>

            <StatusBadge status={progress?.status ?? 'Learning'} />
            {chapter.priority === 'High' && (
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/30">
                High Priority
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500">Status:</span>
              <select
                value={progress?.status ?? 'Learning'}
                onChange={(e) => updateChapterStatus(chapter.id, e.target.value as ChapterStatus)}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-100"
              >
                {STATUS_OPTIONS.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-slate-500">Progress:</span>
              <input
                type="range"
                min={0}
                max={100}
                value={progress?.progressPercent ?? chapter.initialProgress}
                onChange={(e) =>
                  updateChapterStatus(
                    chapter.id,
                    progress?.status ?? 'Learning',
                    Number(e.target.value)
                  )
                }
                className="w-24 accent-indigo-600 cursor-pointer"
              />
              <span className="font-bold w-9 text-slate-800 dark:text-slate-200">
                {progress?.progressPercent ?? chapter.initialProgress}%
              </span>
            </div>
          </div>
        </div>

        {/* Chapter Header Summary & Action Buttons */}
        <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              Chapter {chapter.id}: {chapter.title}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{chapter.summary}</p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('mcq', chapter.id)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              30+ Chapter MCQs
            </button>
            <button
              type="button"
              onClick={() => onNavigate('coding', chapter.id)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-500 text-white transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <Code2 className="w-3.5 h-3.5" />
              Coding Practice
            </button>
            <button
              type="button"
              onClick={() => onNavigate('flashcards', chapter.id)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-600 hover:bg-violet-500 text-white transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <Layers className="w-3.5 h-3.5" />
              Flashcards
            </button>
            <button
              type="button"
              onClick={() => onNavigate('chapter-test', chapter.id)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors cursor-pointer inline-flex items-center gap-1.5"
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              Chapter Test
            </button>
          </div>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-500/50'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB A: CONCEPTUAL LEARNING */}
      {activeTab === 'concepts' && (
        <div className="space-y-6">
          {chapter.concepts.map((c, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">{c.title}</h2>
                {c.isAdditionalKnowledge && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                    Additional Knowledge
                  </span>
                )}
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    What It Means
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{c.meaning}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    Why It Is Used
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{c.whyUsed}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    How It Works Internally
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{c.howItWorks}</p>
                </div>
              </div>

              {/* Syntax & Anatomy */}
              <div className="space-y-3">
                <div className="text-sm font-bold text-slate-900 dark:text-white">Python Syntax &amp; Breakdown</div>
                <CodeBlock code={c.syntax} title="Syntax Pattern" compact />
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {c.syntaxAnatomy.map((part, pIdx) => (
                    <div
                      key={pIdx}
                      className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 text-xs"
                    >
                      <code className="font-bold text-indigo-600 dark:text-indigo-400">{part.part}</code>
                      <p className="text-slate-600 dark:text-slate-300 mt-1">{part.role}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Simple & Real Examples */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                    Simple Example
                  </div>
                  <CodeBlock code={c.simpleExample.code} compact />
                  <div className="text-xs bg-slate-900 text-emerald-300 rounded-lg p-2.5 font-mono whitespace-pre-wrap">
                    Output: {c.simpleExample.output}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{c.simpleExample.explanation}</p>
                </div>

                <div className="space-y-2 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                    Real Programming Example: {c.realExample.title}
                  </div>
                  <CodeBlock code={c.realExample.code} compact />
                  <div className="text-xs bg-slate-900 text-emerald-300 rounded-lg p-2.5 font-mono whitespace-pre-wrap">
                    Output: {c.realExample.output}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">{c.realExample.explanation}</p>
                </div>
              </div>

              {/* Common Mistakes */}
              <div className="space-y-2">
                <div className="text-sm font-bold text-rose-600 dark:text-rose-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  Common Mistakes to Avoid
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  {c.commonMistakes.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/40 text-xs space-y-1"
                    >
                      <div className="font-semibold text-rose-700 dark:text-rose-300">
                        Mistake: <code>{m.mistake}</code>
                      </div>
                      <p className="text-slate-600 dark:text-slate-300">{m.whyWrong}</p>
                      <div className="font-medium text-emerald-700 dark:text-emerald-400">
                        Fix: <code>{m.fix}</code>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rules & Exam Appearance */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    Important Rules &amp; Exceptions
                  </div>
                  <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {c.rulesAndExceptions.map((r, rIdx) => (
                      <li key={rIdx}>{r}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/20 border border-indigo-200/70 dark:border-indigo-900/40 space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4" />
                    How This Appears in Semester Exams
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{c.examAppearance}</p>
                  {c.similarConceptDiff && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 pt-1 border-t border-indigo-200/60 dark:border-indigo-800/40">
                      <strong>Note:</strong> {c.similarConceptDiff}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB B: DETAILED EXAMPLES */}
      {activeTab === 'examples' && (
        <div className="grid md:grid-cols-2 gap-5">
          {chapter.detailedExamples.map((ex, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    ex.level === 'Basic'
                      ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                      : ex.level === 'Intermediate'
                      ? 'bg-sky-500/10 text-sky-600 dark:text-sky-400'
                      : ex.level === 'Tricky'
                      ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                      : 'bg-violet-500/10 text-violet-600 dark:text-violet-400'
                  }`}
                >
                  {ex.level} Example
                </span>
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white">{ex.title}</h3>
              <CodeBlock code={ex.code} compact />
              <div className="rounded-lg bg-slate-900 text-emerald-300 p-3 text-xs font-mono whitespace-pre-wrap">
                Output:\n{ex.output}
              </div>
              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">Step-by-step Trace:</div>
                <ol className="list-decimal pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                  {ex.stepByStep.map((s, sIdx) => (
                    <li key={sIdx}>{s}</li>
                  ))}
                </ol>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB C: SHORT NOTES & QUICK REVISION */}
      {activeTab === 'short-notes' && (
        <div className="space-y-5">
          {/* Quick Revision Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white p-5 space-y-2">
            <div className="flex items-center gap-2 font-bold">
              <Lightbulb className="w-5 h-5 text-amber-300" />
              Last-Minute Quick Revision Sheet — Chapter {chapter.id}
            </div>
            <ul className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-indigo-50 pt-1">
              {chapter.quickRevisionBullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-amber-300 font-bold">•</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white">Key Definitions</h3>
              <div className="space-y-2">
                {chapter.shortNotes.definitions.map((d, i) => (
                  <div key={i} className="text-xs p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                    <span className="font-bold text-indigo-600 dark:text-indigo-400">{d.term}: </span>
                    <span className="text-slate-700 dark:text-slate-300">{d.def}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white">Core Syntax Cheat-Sheet</h3>
              <div className="space-y-2.5">
                {chapter.shortNotes.syntax.map((s, i) => (
                  <div key={i}>
                    <div className="text-[11px] font-semibold text-slate-500 mb-1">{s.label}</div>
                    <CodeBlock code={s.code} showLineNumbers={false} compact />
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white">Important Rules &amp; Key Differences</h3>
              <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {chapter.shortNotes.rules.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
                {chapter.shortNotes.keyDifferences.map((kd, i) => (
                  <li key={`kd_${i}`} className="font-medium text-indigo-700 dark:text-indigo-300">
                    {kd}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white">Frequently Tested &amp; Common Errors</h3>
              <div className="text-xs space-y-2">
                <div className="font-semibold text-emerald-600 dark:text-emerald-400">Frequently Tested:</div>
                <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                  {chapter.shortNotes.frequentlyTested.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
                <div className="font-semibold text-rose-600 dark:text-rose-400 pt-2">Common Errors:</div>
                <ul className="list-disc pl-4 space-y-1 text-slate-700 dark:text-slate-300">
                  {chapter.shortNotes.commonErrors.map((e, i) => (
                    <li key={i}>{e}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {chapter.shortNotes.commonMethods.length > 0 && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white">Commonly Used Methods / Functions</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {chapter.shortNotes.commonMethods.map((cm, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-xs">
                    <code className="font-bold text-indigo-600 dark:text-indigo-400">{cm.name}</code>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">{cm.usage}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB D: IMPORTANT POINTS FOR EXAMS */}
      {activeTab === 'important' && (
        <div className="grid md:grid-cols-2 gap-5">
          {[
            { title: 'Frequently Tested Concepts', items: chapter.importantPoints.frequentlyTested, tone: 'indigo' },
            { title: 'Important Python Rules', items: chapter.importantPoints.pythonRules, tone: 'emerald' },
            { title: 'Tricky Behavior', items: chapter.importantPoints.trickyBehavior, tone: 'amber' },
            { title: 'Common MCQ Traps', items: chapter.importantPoints.mcqTraps, tone: 'rose' },
            { title: 'Important Syntax Snippets', items: chapter.importantPoints.importantSyntax, tone: 'sky' },
            { title: 'Common Student Misconceptions', items: chapter.importantPoints.misconceptions, tone: 'violet' },
          ].map((sec, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2.5"
            >
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm">
                <Award className="w-4 h-4 text-indigo-500" />
                {sec.title}
              </div>
              <ul className="list-disc pl-4 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                {sec.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}

          {chapter.importantPoints.optionalAdditional.length > 0 && (
            <div className="md:col-span-2 rounded-2xl border border-amber-300/60 dark:border-amber-800/50 bg-amber-50/50 dark:bg-amber-950/20 p-5 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                Optional Additional Knowledge (Beyond Core Exam Scope)
              </div>
              <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                {chapter.importantPoints.optionalAdditional.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* TAB E: CONCEPT COMPARISONS */}
      {activeTab === 'comparisons' && (
        <div className="space-y-5">
          {chapter.comparisons.map((comp, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4"
            >
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{comp.title}</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
                      <th className="p-3 font-semibold text-slate-600 dark:text-slate-300">Aspect</th>
                      <th className="p-3 font-semibold text-indigo-600 dark:text-indigo-400">{comp.leftLabel}</th>
                      <th className="p-3 font-semibold text-emerald-600 dark:text-emerald-400">{comp.rightLabel}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comp.rows.map((r, rIdx) => (
                      <tr key={rIdx} className="border-b border-slate-100 dark:border-slate-800/70">
                        <td className="p-3 font-medium text-slate-800 dark:text-slate-200">{r.aspect}</td>
                        <td className="p-3 text-slate-600 dark:text-slate-300">{r.left}</td>
                        <td className="p-3 text-slate-600 dark:text-slate-300">{r.right}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <CodeBlock code={comp.exampleCode} title="Comparison Example" compact />
              <p className="text-xs text-slate-600 dark:text-slate-400">{comp.explanation}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

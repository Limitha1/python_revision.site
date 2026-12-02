import React, { useState } from 'react';
import { BarChart3, Download, RotateCcw, Upload } from 'lucide-react';
import { StatusBadge } from '../components/Badges';
import { useApp } from '../context/AppContext';
import { CHAPTER_SEED_META } from '../data/syllabusMeta';
import type { ChapterStatus, NavSection } from '../types/syllabus';

interface ProgressReportPageProps {
  onNavigate: (section: NavSection, chapterId?: number) => void;
}

const STATUSES: ChapterStatus[] = [
  'Not started',
  'Learning',
  'Practising',
  'Revision completed',
  'Mastered',
];

export const ProgressReportPage: React.FC<ProgressReportPageProps> = ({ onNavigate }) => {
  const {
    state,
    updateChapterStatus,
    exportProgressJson,
    importProgressJson,
    resetAllProgress,
  } = useApp();
  const [importText, setImportText] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleDownloadBackup = () => {
    const data = exportProgressJson();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pymaster-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const ok = importProgressJson(importText);
    setStatusMsg(ok ? 'Progress restored successfully!' : 'Invalid JSON backup.');
    if (ok) setImportText('');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-500" />
            Complete Syllabus Progress Report &amp; Data Persistence
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Track and update all 17 chapters, review test history, and export/import progress backups.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all progress back to initial baseline values?')) {
                resetAllProgress();
                setStatusMsg('Progress reset to initial baseline.');
              }
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-500/40 text-rose-600 dark:text-rose-400 text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Baseline
          </button>
        </div>
      </div>

      {/* All 17 Chapters Table */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
              <th className="p-3 font-semibold">#</th>
              <th className="p-3 font-semibold">Chapter Title</th>
              <th className="p-3 font-semibold">Priority</th>
              <th className="p-3 font-semibold">Progress</th>
              <th className="p-3 font-semibold">Status</th>
              <th className="p-3 font-semibold">Notes / Short Notes</th>
              <th className="p-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {CHAPTER_SEED_META.map((ch) => {
              const prog = state.chapters[ch.id];
              const pct = prog?.progressPercent ?? ch.initialProgress;
              return (
                <tr key={ch.id} className="border-b border-slate-100 dark:border-slate-800/70">
                  <td className="p-3 font-bold text-indigo-600 dark:text-indigo-400">{ch.id}</td>
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">{ch.title}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        ch.priority === 'High'
                          ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                          : ch.priority === 'Medium'
                          ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                          : 'bg-slate-500/10 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {ch.priority}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={pct}
                        onChange={(e) =>
                          updateChapterStatus(ch.id, prog?.status ?? 'Learning', Number(e.target.value))
                        }
                        className="w-24 accent-indigo-600 cursor-pointer"
                      />
                      <span className="font-bold w-8">{pct}%</span>
                    </div>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <select
                        value={prog?.status ?? 'Learning'}
                        onChange={(e) => updateChapterStatus(ch.id, e.target.value as ChapterStatus)}
                        className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <StatusBadge status={prog?.status ?? 'Learning'} />
                    </div>
                  </td>
                  <td className="p-3 text-slate-500">
                    {prog?.notesRead ? 'Notes ✓' : 'Notes —'} •{' '}
                    {prog?.shortNotesRead ? 'Short ✓' : 'Short —'}
                  </td>
                  <td className="p-3">
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => onNavigate('chapters', ch.id)}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold cursor-pointer"
                      >
                        Study
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('chapter-test', ch.id)}
                        className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white font-semibold cursor-pointer"
                      >
                        Test
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Test History & JSON Import */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h2 className="font-bold text-slate-900 dark:text-white">Chapter &amp; Mock Exam History</h2>
          {state.testHistory.length === 0 ? (
            <p className="text-xs text-slate-500">No completed tests yet.</p>
          ) : (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {state.testHistory.map((t) => (
                <div
                  key={t.id}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">{t.title}</div>
                    <div className="text-slate-500">
                      {new Date(t.timestamp).toLocaleString()} • {Math.round(t.timeSeconds / 60)}m{' '}
                      {t.timeSeconds % 60}s
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-indigo-600 dark:text-indigo-400">
                      {t.score} / {t.maxScore}
                    </div>
                    <div className="text-slate-500">{t.accuracy}%</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <h2 className="font-bold text-slate-900 dark:text-white">Restore Progress from JSON Backup</h2>
          <textarea
            rows={4}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Paste exported JSON progress here..."
            className="code-editor w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
          />
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleImport}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              Import JSON
            </button>
            {statusMsg && <span className="text-xs font-medium text-indigo-500">{statusMsg}</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

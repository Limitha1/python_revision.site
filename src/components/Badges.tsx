import React from 'react';
import type { ChapterStatus, DifficultyLevel } from '../types/syllabus';

export const DifficultyBadge: React.FC<{ level: DifficultyLevel }> = ({ level }) => {
  const styles: Record<DifficultyLevel, string> = {
    Beginner: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    Easy: 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/30',
    Intermediate: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30',
    Advanced: 'bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-500/30',
    Expert: 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30',
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${styles[level]}`}>
      {level}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: ChapterStatus }> = ({ status }) => {
  const styles: Record<ChapterStatus, string> = {
    'Not started': 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/30',
    Learning: 'bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/30',
    Practising: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30',
    'Revision completed': 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/30',
    Mastered: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}>
      {status}
    </span>
  );
};

export const ProgressRing: React.FC<{
  percent: number;
  size?: number;
  strokeWidth?: number;
  colorClass?: string;
}> = ({ percent, size = 54, strokeWidth = 5, colorClass = 'text-indigo-500' }) => {
  const clamped = Math.max(0, Math.min(100, percent));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-slate-200 dark:text-slate-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={`${colorClass} transition-all duration-500`}
        />
      </svg>
      <span className="absolute text-xs font-bold text-slate-800 dark:text-slate-100">{clamped}%</span>
    </div>
  );
};

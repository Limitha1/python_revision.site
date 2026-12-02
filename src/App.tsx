import React, { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Brain,
  Bug,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  FileText,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Menu,
  Moon,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { ChapterLearnPage } from './pages/ChapterLearnPage';
import { ChapterTestPage } from './pages/ChapterTestPage';
import { CodingPracticePage } from './pages/CodingPracticePage';
import { DashboardPage } from './pages/DashboardPage';
import { DebugPage } from './pages/DebugPage';
import { DescriptivePage } from './pages/DescriptivePage';
import { FlashcardsPage } from './pages/FlashcardsPage';
import { LogicBuilderPage } from './pages/LogicBuilderPage';
import { MCQPracticePage } from './pages/MCQPracticePage';
import { MockExamPage } from './pages/MockExamPage';
import { OutputLabPage } from './pages/OutputLabPage';
import { ProgressReportPage } from './pages/ProgressReportPage';
import { RevisionCenterPage } from './pages/RevisionCenterPage';
import type { NavSection } from './types/syllabus';

const NAV_ITEMS: { id: NavSection; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'chapters', label: 'Learn Chapters', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'mcq', label: 'MCQ Practice', icon: <CheckCircle2 className="w-4 h-4" /> },
  { id: 'output', label: 'Predict the Output', icon: <Terminal className="w-4 h-4" /> },
  { id: 'logic', label: 'Logic Builder', icon: <Brain className="w-4 h-4" /> },
  { id: 'coding', label: 'Coding Practice', icon: <Code2 className="w-4 h-4" /> },
  { id: 'debug', label: 'Find the Error', icon: <Bug className="w-4 h-4" /> },
  { id: 'descriptive', label: 'Descriptive Questions', icon: <FileText className="w-4 h-4" /> },
  { id: 'flashcards', label: 'Flashcards', icon: <Layers className="w-4 h-4" /> },
  { id: 'chapter-test', label: 'Chapter Tests', icon: <ClipboardCheck className="w-4 h-4" /> },
  { id: 'mock-exam', label: 'Mock Examination', icon: <GraduationCap className="w-4 h-4" /> },
  { id: 'revision', label: 'Revision Center', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'progress', label: 'Progress Report', icon: <BarChart3 className="w-4 h-4" /> },
];

const AppShell: React.FC = () => {
  const { state, toggleTheme, latestProgression, dismissProgression } = useApp();
  const [section, setSection] = useState<NavSection>('dashboard');
  const [selectedChapterId, setSelectedChapterId] = useState<number>(12);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavigate = (nextSection: NavSection, chapterId?: number) => {
    if (chapterId !== undefined) {
      setSelectedChapterId(chapterId);
    }
    setSection(nextSection);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-100/80 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 z-30">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center font-extrabold text-sm shadow-sm">
              Py
            </div>
            <div>
              <div className="font-bold text-sm text-slate-900 dark:text-white leading-tight">
                PyMaster CSE(AI)
              </div>
              <div className="text-[11px] text-slate-500">Semester Exam Prep</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={toggleTheme}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <span>{state.theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
            {state.theme === 'dark' ? <Moon className="w-4 h-4 text-indigo-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white dark:bg-slate-900 h-full flex flex-col border-r border-slate-200 dark:border-slate-800 z-10">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="font-bold text-sm">PyMaster CSE(AI)</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold cursor-pointer ${
                    section === item.id
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Mobile Header */}
        <header className="lg:hidden sticky top-0 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-bold text-sm">
            {NAV_ITEMS.find((n) => n.id === section)?.label ?? 'PyMaster'}
          </span>
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700"
          >
            {state.theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {/* Adaptive Difficulty Toast */}
          {latestProgression && (
            <div className="mb-5 p-4 rounded-2xl bg-indigo-600 text-white shadow-lg flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <Sparkles className="w-5 h-5 shrink-0 mt-0.5 text-amber-300" />
                <div className="text-xs sm:text-sm">
                  <div className="font-bold">
                    Adaptive Difficulty Update: {latestProgression.fromLevel} → {latestProgression.toLevel}
                  </div>
                  <p className="text-indigo-100 mt-0.5">{latestProgression.reason}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={dismissProgression}
                className="p-1 rounded-lg hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {section === 'dashboard' && <DashboardPage onNavigate={handleNavigate} />}
          {section === 'chapters' && (
            <ChapterLearnPage
              selectedChapterId={selectedChapterId}
              onSelectChapter={setSelectedChapterId}
              onNavigate={handleNavigate}
            />
          )}
          {section === 'mcq' && <MCQPracticePage initialChapterId={selectedChapterId} />}
          {section === 'output' && <OutputLabPage />}
          {section === 'logic' && <LogicBuilderPage />}
          {section === 'coding' && <CodingPracticePage />}
          {section === 'debug' && <DebugPage />}
          {section === 'descriptive' && <DescriptivePage />}
          {section === 'flashcards' && <FlashcardsPage />}
          {section === 'chapter-test' && (
            <ChapterTestPage initialChapterId={selectedChapterId} onNavigate={handleNavigate} />
          )}
          {section === 'mock-exam' && <MockExamPage />}
          {section === 'revision' && <RevisionCenterPage onNavigate={handleNavigate} />}
          {section === 'progress' && <ProgressReportPage onNavigate={handleNavigate} />}
        </main>
      </div>
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;

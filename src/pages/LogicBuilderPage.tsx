import React, { useState } from 'react';
import { Brain, CheckCircle2, Eye, HelpCircle, Lightbulb } from 'lucide-react';
import { DifficultyBadge } from '../components/Badges';
import { CodeBlock } from '../components/CodeBlock';
import { PythonEditor } from '../components/PythonEditor';
import { useApp } from '../context/AppContext';
import { LOGIC_PROBLEMS } from '../data/banks';
import { getTopicName } from '../data/syllabusMeta';

export const LogicBuilderPage: React.FC = () => {
  const { state, logAttempt } = useApp();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [revealedHints, setRevealedHints] = useState(0);
  const [userPseudocode, setUserPseudocode] = useState('');
  const [userCode, setUserCode] = useState('');
  const [showSolution, setShowSolution] = useState(false);

  const problem = LOGIC_PROBLEMS[selectedIdx] ?? LOGIC_PROBLEMS[0];

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    setRevealedHints(0);
    setUserPseudocode('');
    setUserCode('');
    setShowSolution(false);
  };

  const handleAttemptSubmit = (passed: boolean) => {
    logAttempt({
      questionId: problem.id,
      chapterId: problem.chapterId,
      topicId: problem.topicId,
      skill: 'logic',
      difficulty: problem.difficulty,
      correct: passed,
      hintsUsed: revealedHints,
    });
  };

  const structuredChecklist = [
    { num: 1, title: 'Understand the Problem', body: problem.steps.understand },
    { num: 2, title: 'Identify the Input', body: problem.steps.identifyInput },
    { num: 3, title: 'Identify the Expected Output', body: problem.steps.identifyOutput },
    { num: 4, title: 'Work Through a Sample Manually', body: problem.steps.manualSample },
    { num: 5, title: 'Develop the Logic', body: problem.steps.developLogic },
    { num: 9, title: 'Review Edge Cases', body: problem.steps.edgeCases },
  ];

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Brain className="w-5 h-5 text-violet-500" />
            Programming Logic Builder
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Develop algorithmic thinking step by step with 3-level progressive hints before writing Python code.
          </p>
        </div>
        <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
          Completed: {state.solvedLogicIds.length} / {LOGIC_PROBLEMS.length}
        </span>
      </div>

      <div className="grid lg:grid-cols-4 gap-5">
        {/* Problem List */}
        <div className="lg:col-span-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1.5">
          {LOGIC_PROBLEMS.map((lp, idx) => (
            <button
              key={lp.id}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`w-full text-left p-3 rounded-xl text-xs transition-all cursor-pointer border ${
                lp.id === problem.id
                  ? 'border-violet-500 bg-violet-50/70 dark:bg-violet-950/30'
                  : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-violet-600 dark:text-violet-400">Ch {lp.chapterId}</span>
                {state.solvedLogicIds.includes(lp.id) && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                )}
              </div>
              <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{lp.title}</div>
              <div className="mt-1">
                <DifficultyBadge level={lp.difficulty} />
              </div>
            </button>
          ))}
        </div>

        {/* Main Logic Workspace */}
        <div className="lg:col-span-3 space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-violet-600 dark:text-violet-400">
                  Chapter {problem.chapterId} • {getTopicName(problem.topicId)} • Concept: {problem.conceptRequired}
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">{problem.title}</h2>
              </div>
              <DifficultyBadge level={problem.difficulty} />
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {problem.problemStatement}
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <div className="font-semibold text-slate-500">Input Format</div>
                <div className="mt-1 text-slate-800 dark:text-slate-200">{problem.inputFormat}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <div className="font-semibold text-slate-500">Output Format</div>
                <div className="mt-1 text-slate-800 dark:text-slate-200">{problem.outputFormat}</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <div className="font-semibold text-slate-500">Sample Input</div>
                <pre className="mt-1 font-mono text-slate-800 dark:text-slate-200 whitespace-pre-wrap">
                  {problem.sampleInput}
                </pre>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <div className="font-semibold text-slate-500">Sample Output</div>
                <pre className="mt-1 font-mono text-emerald-600 dark:text-emerald-400 whitespace-pre-wrap">
                  {problem.sampleOutput}
                </pre>
              </div>
            </div>

            {/* 9-Step Guided Problem Solving Framework */}
            <div className="space-y-2.5 pt-2">
              <div className="text-sm font-bold text-slate-900 dark:text-white">
                Guided Logic Steps (1–5 &amp; Edge Cases)
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {structuredChecklist.map((st) => (
                  <div
                    key={st.num}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 text-xs"
                  >
                    <div className="font-bold text-indigo-600 dark:text-indigo-400">
                      Step {st.num}: {st.title}
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 mt-1">{st.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 6: Pseudocode Scratchpad */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Step 6: Draft Your Pseudocode Before Coding
              </label>
              <textarea
                rows={3}
                value={userPseudocode}
                onChange={(e) => setUserPseudocode(e.target.value)}
                placeholder="Write plain-English steps or pseudocode here..."
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-slate-800 dark:text-slate-100"
              />
            </div>

            {/* 3-Level Hint System */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={revealedHints >= 3}
                  onClick={() => setRevealedHints((h) => Math.min(3, h + 1))}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4" />
                  {revealedHints === 0
                    ? 'Reveal Hint 1 (Approach)'
                    : revealedHints === 1
                    ? 'Reveal Hint 2 (Logic / Condition)'
                    : revealedHints === 2
                    ? 'Reveal Hint 3 (Pseudocode / Partial)'
                    : 'All 3 Hints Revealed'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSolution((s) => !s)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  {showSolution ? 'Hide Full Solution' : 'Show Full Solution'}
                </button>
              </div>

              {revealedHints > 0 && (
                <div className="space-y-2">
                  {problem.hints.slice(0, revealedHints).map((hint, hIdx) => (
                    <div
                      key={hIdx}
                      className="flex items-start gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200"
                    >
                      <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                      <div>
                        <strong>Hint {hIdx + 1}:</strong> {hint}
                      </div>
                    </div>
                  ))}
                  {revealedHints >= 3 && (
                    <CodeBlock code={problem.steps.pseudocode} title="Reference Pseudocode" showLineNumbers={false} compact />
                  )}
                </div>
              )}
            </div>

            {/* Step 7 & 8: Convert to Python & Test */}
            <div className="space-y-2 pt-2">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Step 7 &amp; 8: Convert Logic into Python &amp; Test Against Sample
              </div>
              <PythonEditor
                code={userCode}
                onChange={setUserCode}
                starterCode=""
                testCases={[{ input: problem.sampleInput, expectedOutput: problem.sampleOutput }]}
                onSubmitResults={(allPassed) => {
                  handleAttemptSubmit(allPassed);
                  if (allPassed) setShowSolution(true);
                }}
                heightClass="h-44"
              />
            </div>

            {showSolution && (
              <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <CodeBlock code={problem.solutionCode} title="Model Python Solution" compact />
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  {problem.solutionExplanation}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

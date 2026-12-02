import { CHAPTER_SEED_META, getTopicName, TOPICS_META } from '../data/syllabusMeta';
import {
  DIFFICULTY_ORDER,
  type AdaptiveThresholds,
  type AttemptRecord,
  type ChapterProgressState,
  type DescriptiveQuestion,
  type DifficultyLevel,
  type ProgressionEvent,
  type SkillType,
  type TopicId,
  type TopicSkillState,
  type UserState,
} from '../types/syllabus';

export const DEFAULT_THRESHOLDS: AdaptiveThresholds = {
  upAccuracyPercent: 85,
  consecutiveAssessmentThreshold: 90,
  downAccuracyPercent: 60,
  evaluationWindow: 10,
};

export const ALL_SKILLS: SkillType[] = [
  'mcq',
  'output',
  'coding',
  'debugging',
  'descriptive',
  'logic',
];

export function skillKey(topicId: TopicId, skill: SkillType): string {
  return `${topicId}:${skill}`;
}

export function getInitialDifficultyForTopic(topicId: TopicId, skill: SkillType): DifficultyLevel {
  const meta = TOPICS_META.find((t) => t.id === topicId);
  const ch = CHAPTER_SEED_META.find((c) => c.id === meta?.chapterId);
  const init = ch?.initialProgress ?? 60;

  // Keep coding & output slightly more conservative than conceptual MCQ as required by section 20.E
  if (init <= 60) {
    return 'Beginner';
  }
  if (init <= 82) {
    return skill === 'mcq' ? 'Easy' : 'Beginner';
  }
  return skill === 'mcq' ? 'Intermediate' : 'Easy';
}

export function createInitialUserState(): UserState {
  const chapters: Record<number, ChapterProgressState> = {};
  for (const ch of CHAPTER_SEED_META) {
    let status: ChapterProgressState['status'] = 'Learning';
    if (ch.initialProgress >= 95) status = 'Revision completed';
    else if (ch.initialProgress >= 75) status = 'Practising';
    else status = 'Learning';

    chapters[ch.id] = {
      chapterId: ch.id,
      progressPercent: ch.initialProgress,
      status,
      notesRead: ch.initialProgress >= 80,
      shortNotesRead: ch.initialProgress >= 85,
      timeSpentSeconds: 0,
    };
  }

  const topicSkillStates: Record<string, TopicSkillState> = {};
  for (const topic of TOPICS_META) {
    for (const skill of ALL_SKILLS) {
      topicSkillStates[skillKey(topic.id, skill)] = {
        level: getInitialDifficultyForTopic(topic.id, skill),
        attempts: [],
        consecutiveHighAssessments: 0,
      };
    }
  }

  const today = new Date().toISOString().slice(0, 10);

  return {
    theme: 'dark',
    chapters,
    topicSkillStates,
    wrongQuestionIds: [],
    solvedCodingIds: [],
    solvedDebugIds: [],
    solvedLogicIds: [],
    solvedOutputIds: [],
    solvedDescriptiveIds: [],
    flashcardStatus: {},
    progressionHistory: [],
    testHistory: [],
    customMcqs: [],
    thresholds: { ...DEFAULT_THRESHOLDS },
    streakDays: 1,
    lastActiveDate: today,
  };
}

export function getSkillLabel(skill: SkillType): string {
  switch (skill) {
    case 'mcq':
      return 'Conceptual MCQs';
    case 'output':
      return 'Output Prediction';
    case 'coding':
      return 'Coding Practice';
    case 'debugging':
      return 'Debugging';
    case 'descriptive':
      return 'Descriptive Answers';
    case 'logic':
      return 'Logical Reasoning';
  }
}

export function getNextDifficulty(level: DifficultyLevel): DifficultyLevel | null {
  const idx = DIFFICULTY_ORDER.indexOf(level);
  return idx < DIFFICULTY_ORDER.length - 1 ? DIFFICULTY_ORDER[idx + 1] : null;
}

export function getPrevDifficulty(level: DifficultyLevel): DifficultyLevel | null {
  const idx = DIFFICULTY_ORDER.indexOf(level);
  return idx > 0 ? DIFFICULTY_ORDER[idx - 1] : null;
}

export interface EvaluateAttemptOutput {
  updatedSkillState: TopicSkillState;
  progressionEvent: ProgressionEvent | null;
}

/**
 * Evaluates a new attempt for a specific (topicId, skill) and applies
 * adaptive progression/regression only when the window threshold is reached.
 */
export function recordSkillAttempt(
  currentState: TopicSkillState | undefined,
  attempt: AttemptRecord,
  thresholds: AdaptiveThresholds
): EvaluateAttemptOutput {
  const base: TopicSkillState = currentState ?? {
    level: getInitialDifficultyForTopic(attempt.topicId, attempt.skill),
    attempts: [],
    consecutiveHighAssessments: 0,
  };

  const attempts = [...base.attempts, attempt];
  const windowSize = Math.max(5, thresholds.evaluationWindow);
  const attemptsAtLevel = attempts.filter((a) => a.difficulty === base.level);
  const recentWindow = attemptsAtLevel.slice(-windowSize);

  let nextLevel = base.level;
  let progressionEvent: ProgressionEvent | null = null;
  let consecutiveHigh = base.consecutiveHighAssessments;

  // Evaluate only once at least `windowSize` attempts exist at current difficulty,
  // and only at multiples or after new full window to avoid oscillating every single question.
  if (recentWindow.length >= windowSize && attemptsAtLevel.length % windowSize === 0) {
    const correctCount = recentWindow.filter((a) => a.correct).length;
    const accuracy = Math.round((correctCount / recentWindow.length) * 100);
    const topicName = getTopicName(attempt.topicId);
    const skillName = getSkillLabel(attempt.skill);

    if (accuracy >= thresholds.upAccuracyPercent) {
      const promoted = getNextDifficulty(base.level);
      if (promoted) {
        nextLevel = promoted;
        consecutiveHigh = 0;
        progressionEvent = {
          id: `prog_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          topicId: attempt.topicId,
          skill: attempt.skill,
          fromLevel: base.level,
          toLevel: promoted,
          reason: `You answered ${correctCount} out of your last ${recentWindow.length} ${topicName} (${skillName}) questions correctly (${accuracy}%). Your ${skillName} difficulty has advanced from ${base.level} to ${promoted}.`,
          timestamp: Date.now(),
        };
      }
    } else if (accuracy < thresholds.downAccuracyPercent) {
      const demoted = getPrevDifficulty(base.level);
      if (demoted) {
        nextLevel = demoted;
        consecutiveHigh = 0;
        progressionEvent = {
          id: `prog_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          topicId: attempt.topicId,
          skill: attempt.skill,
          fromLevel: base.level,
          toLevel: demoted,
          reason: `Your ${topicName} (${skillName}) accuracy dropped to ${accuracy}% over the last ${recentWindow.length} questions. Let's revise the core concepts and practise at ${demoted} level before moving back up.`,
          timestamp: Date.now(),
        };
      }
    }
  }

  return {
    updatedSkillState: {
      level: nextLevel,
      attempts,
      consecutiveHighAssessments: consecutiveHigh,
    },
    progressionEvent,
  };
}

/**
 * Evaluates consecutive assessment completions (Chapter Test / Topic Mini-Assessment)
 * for 90%+ consecutive progression rule (Section 20.B).
 */
export function recordTopicAssessmentScore(
  currentState: TopicSkillState | undefined,
  topicId: TopicId,
  skill: SkillType,
  accuracyPercent: number,
  thresholds: AdaptiveThresholds
): EvaluateAttemptOutput {
  const base: TopicSkillState = currentState ?? {
    level: getInitialDifficultyForTopic(topicId, skill),
    attempts: [],
    consecutiveHighAssessments: 0,
  };

  let consecutive =
    accuracyPercent >= thresholds.consecutiveAssessmentThreshold
      ? base.consecutiveHighAssessments + 1
      : 0;
  let nextLevel = base.level;
  let progressionEvent: ProgressionEvent | null = null;

  if (consecutive >= 2) {
    const promoted = getNextDifficulty(base.level);
    if (promoted) {
      nextLevel = promoted;
      consecutive = 0;
      progressionEvent = {
        id: `prog_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        topicId,
        skill,
        fromLevel: base.level,
        toLevel: promoted,
        reason: `Strong consistency! You scored ${accuracyPercent}% across two consecutive assessments in ${getTopicName(topicId)}. Difficulty unlocked from ${base.level} to ${promoted}.`,
        timestamp: Date.now(),
      };
    }
  }

  return {
    updatedSkillState: {
      ...base,
      level: nextLevel,
      consecutiveHighAssessments: consecutive,
    },
    progressionEvent,
  };
}

export interface TopicMasterySummary {
  topicId: TopicId;
  topicName: string;
  chapterId: number;
  overallAccuracy: number;
  totalAttempts: number;
  mcqAccuracy: number | null;
  outputAccuracy: number | null;
  codingAccuracy: number | null;
  masteryPercent: number;
  isMastered: boolean;
  trend: 'Improving' | 'Maintaining' | 'Struggling' | 'Ready to advance';
  skillLevels: Record<SkillType, DifficultyLevel>;
  weakSkills: SkillType[];
}

function calcAccuracy(attempts: AttemptRecord[]): number | null {
  if (attempts.length === 0) return null;
  const correct = attempts.filter((a) => a.correct).length;
  return Math.round((correct / attempts.length) * 100);
}

export function computeTopicMastery(state: UserState, topicId: TopicId): TopicMasterySummary {
  const meta = TOPICS_META.find((t) => t.id === topicId)!;
  const skillLevels = {} as Record<SkillType, DifficultyLevel>;
  const allAttempts: AttemptRecord[] = [];
  const weakSkills: SkillType[] = [];

  for (const skill of ALL_SKILLS) {
    const st = state.topicSkillStates[skillKey(topicId, skill)];
    skillLevels[skill] = st?.level ?? getInitialDifficultyForTopic(topicId, skill);
    const skillAttempts = st?.attempts ?? [];
    allAttempts.push(...skillAttempts);
    const acc = calcAccuracy(skillAttempts);
    if (acc !== null && acc < 65 && skillAttempts.length >= 2) {
      weakSkills.push(skill);
    }
  }

  const mcqAttempts = state.topicSkillStates[skillKey(topicId, 'mcq')]?.attempts ?? [];
  const outputAttempts = state.topicSkillStates[skillKey(topicId, 'output')]?.attempts ?? [];
  const codingAttempts = state.topicSkillStates[skillKey(topicId, 'coding')]?.attempts ?? [];

  const mcqAcc = calcAccuracy(mcqAttempts);
  const outputAcc = calcAccuracy(outputAttempts);
  const codingAcc = calcAccuracy(codingAttempts);
  const overallAccuracy = calcAccuracy(allAttempts) ?? 0;

  // Multi-criteria mastery check (Section 20.F)
  const hasPassedAssessment = state.testHistory.some(
    (t) => t.chapterId === meta.chapterId && t.accuracy >= 80
  );
  const distinctDays = new Set(
    allAttempts.map((a) => new Date(a.timestamp).toISOString().slice(0, 10))
  ).size;

  const isMastered =
    (mcqAcc ?? 0) >= 90 &&
    mcqAttempts.length >= 5 &&
    (outputAcc ?? 0) >= 85 &&
    outputAttempts.length >= 2 &&
    (codingAcc ?? 0) >= 80 &&
    codingAttempts.length >= 1 &&
    hasPassedAssessment;

  // Compute weighted mastery percentage from real verified practice
  const mcqPart = mcqAcc !== null ? Math.min(100, mcqAcc) * 0.35 : 0;
  const outputPart = outputAcc !== null ? Math.min(100, outputAcc) * 0.25 : 0;
  const codingPart = codingAcc !== null ? Math.min(100, codingAcc) * 0.25 : 0;
  const assessmentPart = hasPassedAssessment ? 15 : Math.min(10, distinctDays * 5);
  const masteryPercent = Math.min(100, Math.round(mcqPart + outputPart + codingPart + assessmentPart));

  // Trend
  const sorted = [...allAttempts].sort((a, b) => a.timestamp - b.timestamp);
  const recent = sorted.slice(-10);
  const recentAcc = calcAccuracy(recent);

  let trend: TopicMasterySummary['trend'] = 'Maintaining';
  if (recentAcc !== null) {
    if (recentAcc >= state.thresholds.upAccuracyPercent && recent.length >= 5) {
      trend = 'Ready to advance';
    } else if (recentAcc < state.thresholds.downAccuracyPercent && recent.length >= 3) {
      trend = 'Struggling';
    } else if (sorted.length >= 8) {
      const earlier = calcAccuracy(sorted.slice(-10, -5)) ?? recentAcc;
      if (recentAcc > earlier + 5) trend = 'Improving';
    }
  }

  return {
    topicId,
    topicName: meta.name,
    chapterId: meta.chapterId,
    overallAccuracy,
    totalAttempts: allAttempts.length,
    mcqAccuracy: mcqAcc,
    outputAccuracy: outputAcc,
    codingAccuracy: codingAcc,
    masteryPercent,
    isMastered,
    trend,
    skillLevels,
    weakSkills,
  };
}

/**
 * Adaptive question selector (Section 20.D):
 * 1. Matches current topic & skill difficulty level
 * 2. Prioritizes previously missed questions & unattempted questions
 * 3. Falls back smoothly to nearest difficulty if exact bucket is empty
 */
export function selectAdaptiveQuestion<
  T extends { id: string; topicId: TopicId; difficulty: DifficultyLevel }
>(
  pool: T[],
  state: UserState,
  topicId: TopicId,
  skill: SkillType,
  excludeIds: string[] = []
): T | null {
  if (pool.length === 0) return null;
  const currentLevel =
    state.topicSkillStates[skillKey(topicId, skill)]?.level ??
    getInitialDifficultyForTopic(topicId, skill);

  const attemptedIds = new Set(
    (state.topicSkillStates[skillKey(topicId, skill)]?.attempts ?? []).map((a) => a.questionId)
  );
  const wrongSet = new Set(state.wrongQuestionIds);
  const excluded = new Set(excludeIds);

  const candidates = pool.filter((q) => !excluded.has(q.id));
  const source = candidates.length > 0 ? candidates : pool;

  const targetIdx = DIFFICULTY_ORDER.indexOf(currentLevel);

  // Score each candidate: lower score = better match
  const ranked = [...source].sort((a, b) => {
    const distA = Math.abs(DIFFICULTY_ORDER.indexOf(a.difficulty) - targetIdx);
    const distB = Math.abs(DIFFICULTY_ORDER.indexOf(b.difficulty) - targetIdx);
    if (distA !== distB) return distA - distB;

    const wrongA = wrongSet.has(a.id) ? 0 : 1;
    const wrongB = wrongSet.has(b.id) ? 0 : 1;
    if (wrongA !== wrongB) return wrongA - wrongB;

    const unattemptedA = !attemptedIds.has(a.id) ? 0 : 1;
    const unattemptedB = !attemptedIds.has(b.id) ? 0 : 1;
    return unattemptedA - unattemptedB;
  });

  return ranked[0] ?? null;
}

export interface DescriptiveEvaluation {
  scorePercent: number;
  estimatedMarks: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  conceptScore: number;
  completenessScore: number;
  clarityScore: number;
  feedback: string[];
}

/**
 * Evaluates student descriptive answers on conceptual keywords, structure/completeness,
 * and clarity without requiring exact wording.
 */
export function evaluateDescriptiveAnswer(
  question: DescriptiveQuestion,
  userAnswer: string
): DescriptiveEvaluation {
  const cleaned = userAnswer.trim().toLowerCase();
  const words = cleaned.split(/\s+/).filter(Boolean);

  if (words.length < 4) {
    return {
      scorePercent: 0,
      estimatedMarks: 0,
      matchedKeywords: [],
      missingKeywords: question.keywords,
      conceptScore: 0,
      completenessScore: 0,
      clarityScore: 0,
      feedback: ['Your answer is too brief. Write a clear explanation covering key concepts and an example.'],
    };
  }

  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  for (const kw of question.keywords) {
    const tokens = kw.toLowerCase().split(/\s+/);
    // Match full phrase or majority of meaningful tokens (>2 chars)
    const normalizedMatch =
      cleaned.includes(kw.toLowerCase()) ||
      tokens.every((t) => t.length <= 2 || cleaned.includes(t));
    if (normalizedMatch) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  }

  const keywordRatio =
    question.keywords.length > 0 ? matchedKeywords.length / question.keywords.length : 0.7;
  const conceptScore = Math.round(keywordRatio * 100);

  // Completeness based on expected length relative to marks
  const targetWordCount = question.marks * 16;
  const lengthRatio = Math.min(1, words.length / Math.max(20, targetWordCount));
  const hasExampleOrCode =
    /def |print\(|for |while |if |return |=|example|e\.g\.|syntax|\(\)|\[\]|\{\}/i.test(userAnswer);
  const completenessScore = Math.min(
    100,
    Math.round(lengthRatio * 75 + (hasExampleOrCode ? 25 : 0))
  );

  // Clarity: sentence structure, punctuation, bullet/line organization
  const sentences = userAnswer.split(/[.!?\n]+/).filter((s) => s.trim().length > 5);
  const clarityScore = Math.min(100, Math.round(Math.min(1, sentences.length / Math.max(2, question.marks)) * 100));

  const scorePercent = Math.round(conceptScore * 0.55 + completenessScore * 0.3 + clarityScore * 0.15);
  const estimatedMarks = Number(((scorePercent / 100) * question.marks).toFixed(1));

  const feedback: string[] = [];
  if (conceptScore >= 75) {
    feedback.push('Strong conceptual coverage of the core syllabus terms.');
  } else {
    feedback.push(`Try incorporating key concepts: ${missingKeywords.slice(0, 4).join(', ')}.`);
  }
  if (!hasExampleOrCode && question.marks >= 3) {
    feedback.push('Adding a short Python syntax or code example will earn full exam marks.');
  }
  if (words.length < targetWordCount * 0.6) {
    feedback.push(`For a ${question.marks}-mark question, expand your explanation slightly more (${question.expectedLength}).`);
  }

  return {
    scorePercent,
    estimatedMarks,
    matchedKeywords,
    missingKeywords,
    conceptScore,
    completenessScore,
    clarityScore,
    feedback,
  };
}

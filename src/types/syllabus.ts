export type DifficultyLevel = 'Beginner' | 'Easy' | 'Intermediate' | 'Advanced' | 'Expert';

export const DIFFICULTY_ORDER: DifficultyLevel[] = [
  'Beginner',
  'Easy',
  'Intermediate',
  'Advanced',
  'Expert',
];

export type SkillType = 'mcq' | 'output' | 'coding' | 'debugging' | 'descriptive' | 'logic';

export type ChapterStatus =
  | 'Not started'
  | 'Learning'
  | 'Practising'
  | 'Revision completed'
  | 'Mastered';

export type TopicId =
  | 'variables'
  | 'data_types'
  | 'type_conversions'
  | 'operators'
  | 'conditions'
  | 'loops'
  | 'nested_loops'
  | 'string_methods'
  | 'string_comparison'
  | 'lists'
  | 'list_methods'
  | 'tuples'
  | 'functions'
  | 'built_in_functions'
  | 'sets'
  | 'dictionaries'
  | 'stdlib'
  | 'intro_python'
  | 'sequence_instructions'
  | 'lists_and_strings';

export interface TopicMeta {
  id: TopicId;
  name: string;
  chapterId: number;
}

export interface ConceptBlock {
  title: string;
  meaning: string;
  whyUsed: string;
  howItWorks: string;
  syntax: string;
  syntaxAnatomy: { part: string; role: string }[];
  simpleExample: { code: string; output: string; explanation: string };
  realExample: { title: string; code: string; output: string; explanation: string };
  commonMistakes: { mistake: string; whyWrong: string; fix: string }[];
  similarConceptDiff?: string;
  rulesAndExceptions: string[];
  examAppearance: string;
  isAdditionalKnowledge?: boolean;
}

export interface DetailedExample {
  level: 'Basic' | 'Intermediate' | 'Tricky' | 'Exam-oriented';
  title: string;
  code: string;
  output: string;
  stepByStep: string[];
}

export interface ShortNotesData {
  definitions: { term: string; def: string }[];
  syntax: { label: string; code: string }[];
  rules: string[];
  keyDifferences: string[];
  commonMethods: { name: string; usage: string }[];
  importantExamples: { title: string; code: string; note: string }[];
  frequentlyTested: string[];
  commonErrors: string[];
  quickRevision: string[];
}

export interface ImportantPointsData {
  frequentlyTested: string[];
  pythonRules: string[];
  trickyBehavior: string[];
  mcqTraps: string[];
  importantSyntax: string[];
  similarDifferences: string[];
  misconceptions: string[];
  optionalAdditional: string[];
}

export interface ConceptComparison {
  title: string;
  leftLabel: string;
  rightLabel: string;
  rows: { aspect: string; left: string; right: string }[];
  exampleCode: string;
  explanation: string;
}

export interface ChapterContent {
  id: number;
  title: string;
  slug: string;
  initialProgress: number;
  priority: 'High' | 'Medium' | 'Normal';
  topics: TopicId[];
  summary: string;
  estimatedMinutes: number;
  concepts: ConceptBlock[];
  detailedExamples: DetailedExample[];
  shortNotes: ShortNotesData;
  importantPoints: ImportantPointsData;
  comparisons: ConceptComparison[];
  quickRevisionBullets: string[];
}

export type MCQStyle =
  | 'Conceptual'
  | 'Syntax'
  | 'Application'
  | 'Code-based'
  | 'Output-based'
  | 'Error Identification'
  | 'Incorrect Statement'
  | 'Correct Statement'
  | 'Tricky Exam'
  | 'Multi-concept';

export interface MCQQuestion {
  id: string;
  chapterId: number;
  topicId: TopicId;
  difficulty: DifficultyLevel;
  style: MCQStyle;
  question: string;
  code?: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  wrongOptionReasons: [string, string, string, string];
  concept: string;
  memoryTip: string;
  tags: string[];
  isAdditionalKnowledge?: boolean;
  isCustom?: boolean;
}

export interface DescriptiveQuestion {
  id: string;
  chapterId: number;
  topicId: TopicId;
  difficulty: DifficultyLevel;
  marks: 2 | 3 | 5 | 8 | 10;
  questionType:
    | 'Define and explain'
    | 'Explain with examples'
    | 'Differentiate'
    | 'Write syntax'
    | 'Explain working'
    | 'Trace program'
    | 'Write Python program'
    | 'Explain output'
    | 'Find and correct errors';
  question: string;
  code?: string;
  modelAnswer: string;
  structure: string[];
  keywords: string[];
  syntax?: string;
  example?: string;
  expectedLength: string;
}

export interface TraceStep {
  line: number;
  codeLine: string;
  variables: Record<string, string>;
  outputSoFar?: string;
  explanation: string;
}

export interface OutputQuestion {
  id: string;
  chapterId: number;
  topicId: TopicId;
  difficulty: DifficultyLevel;
  title: string;
  code: string;
  expectedOutput: string;
  traceSteps: TraceStep[];
  explanation: string;
  isAdditionalKnowledge?: boolean;
}

export interface LogicProblem {
  id: string;
  chapterId: number;
  topicId: TopicId;
  difficulty: DifficultyLevel;
  title: string;
  problemStatement: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string;
  sampleInput: string;
  sampleOutput: string;
  conceptRequired: string;
  steps: {
    understand: string;
    identifyInput: string;
    identifyOutput: string;
    manualSample: string;
    developLogic: string;
    pseudocode: string;
    edgeCases: string;
  };
  hints: [string, string, string];
  solutionCode: string;
  solutionExplanation: string;
}

export interface CodingTestCase {
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
}

export interface CodingProblem {
  id: string;
  chapterId: number;
  topicId: TopicId;
  categoryDifficulty: 'Easy' | 'Medium' | 'Difficult';
  difficulty: DifficultyLevel;
  title: string;
  description: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string;
  examples: { input: string; output: string; explanation: string }[];
  starterCode: string;
  testCases: CodingTestCase[];
  hints: [string, string];
  solutionCode: string;
  solutionExplanation: string;
}

export interface DebugProblem {
  id: string;
  chapterId: number;
  topicId: TopicId;
  difficulty: DifficultyLevel;
  title: string;
  errorCategory:
    | 'SyntaxError'
    | 'IndentationError'
    | 'LogicError'
    | 'TypeError'
    | 'IndexError'
    | 'ValueError'
    | 'KeyError'
    | 'AttributeError'
    | 'NameError';
  buggyCode: string;
  errorLine: number;
  whyItOccurs: string;
  correctedCode: string;
  explanation: string;
  keywords: string[];
}

export interface Flashcard {
  id: string;
  chapterId: number;
  topicId: TopicId;
  category:
    | 'Definition'
    | 'Syntax'
    | 'Method'
    | 'Output Behavior'
    | 'Common Error'
    | 'Comparison'
    | 'Important Rule';
  front: string;
  code?: string;
  back: string;
  tip: string;
}

export interface AttemptRecord {
  id: string;
  questionId: string;
  chapterId: number;
  topicId: TopicId;
  skill: SkillType;
  difficulty: DifficultyLevel;
  correct: boolean;
  hintsUsed: number;
  timeSeconds: number;
  timestamp: number;
}

export interface ProgressionEvent {
  id: string;
  topicId: TopicId;
  skill: SkillType;
  fromLevel: DifficultyLevel;
  toLevel: DifficultyLevel;
  reason: string;
  timestamp: number;
}

export interface AdaptiveThresholds {
  upAccuracyPercent: number;
  consecutiveAssessmentThreshold: number;
  downAccuracyPercent: number;
  evaluationWindow: number;
}

export interface TopicSkillState {
  level: DifficultyLevel;
  attempts: AttemptRecord[];
  consecutiveHighAssessments: number;
}

export interface ChapterProgressState {
  chapterId: number;
  progressPercent: number;
  status: ChapterStatus;
  notesRead: boolean;
  shortNotesRead: boolean;
  timeSpentSeconds: number;
  lastStudiedAt?: number;
}

export interface TestResultRecord {
  id: string;
  kind: 'chapter' | 'mock';
  chapterId?: number;
  title: string;
  score: number;
  maxScore: number;
  accuracy: number;
  timeSeconds: number;
  weakTopics: TopicId[];
  timestamp: number;
  sectionBreakdown?: { name: string; score: number; maxScore: number }[];
}

export interface UserState {
  theme: 'light' | 'dark';
  chapters: Record<number, ChapterProgressState>;
  topicSkillStates: Record<string, TopicSkillState>; // key: `${topicId}:${skill}`
  wrongQuestionIds: string[];
  solvedCodingIds: string[];
  solvedDebugIds: string[];
  solvedLogicIds: string[];
  solvedOutputIds: string[];
  solvedDescriptiveIds: string[];
  flashcardStatus: Record<string, 'known' | 'difficult'>;
  progressionHistory: ProgressionEvent[];
  testHistory: TestResultRecord[];
  customMcqs: MCQQuestion[];
  thresholds: AdaptiveThresholds;
  streakDays: number;
  lastActiveDate: string;
}

export type NavSection =
  | 'dashboard'
  | 'chapters'
  | 'mcq'
  | 'output'
  | 'logic'
  | 'coding'
  | 'debug'
  | 'descriptive'
  | 'flashcards'
  | 'chapter-test'
  | 'mock-exam'
  | 'revision'
  | 'progress';

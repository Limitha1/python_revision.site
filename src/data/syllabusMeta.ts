import type { TopicId, TopicMeta } from '../types/syllabus';

export interface ChapterSeedMeta {
  id: number;
  title: string;
  slug: string;
  initialProgress: number;
  priority: 'High' | 'Medium' | 'Normal';
  topics: TopicId[];
  summary: string;
  estimatedMinutes: number;
}

export const CHAPTER_SEED_META: ChapterSeedMeta[] = [
  {
    id: 1,
    title: 'Introduction to Python',
    slug: 'introduction-to-python',
    initialProgress: 96,
    priority: 'Normal',
    topics: ['intro_python', 'variables', 'data_types'],
    summary: 'Python basics, interpreter workflow, print(), comments, variables, primitive data types, and input().',
    estimatedMinutes: 35,
  },
  {
    id: 2,
    title: 'Sequence of Instructions',
    slug: 'sequence-of-instructions',
    initialProgress: 80,
    priority: 'Normal',
    topics: ['sequence_instructions', 'variables'],
    summary: 'Top-to-bottom execution flow, statements, expressions, variable reassignment, and basic I/O pipelines.',
    estimatedMinutes: 30,
  },
  {
    id: 3,
    title: 'Type Conversions',
    slug: 'type-conversions',
    initialProgress: 100,
    priority: 'Normal',
    topics: ['type_conversions', 'data_types'],
    summary: 'Implicit type coercion vs explicit casting with int(), float(), str(), bool(), and conversion errors.',
    estimatedMinutes: 35,
  },
  {
    id: 4,
    title: 'Operators',
    slug: 'operators',
    initialProgress: 84,
    priority: 'Normal',
    topics: ['operators'],
    summary: 'Arithmetic, relational, logical, assignment, bitwise, membership, identity operators, and precedence.',
    estimatedMinutes: 45,
  },
  {
    id: 5,
    title: 'Conditional Statements',
    slug: 'conditional-statements',
    initialProgress: 86,
    priority: 'Normal',
    topics: ['conditions'],
    summary: 'if, if-else, if-elif-else ladders, nested conditionals, indentation, truthiness, and ternary expressions.',
    estimatedMinutes: 45,
  },
  {
    id: 6,
    title: 'Loops',
    slug: 'loops',
    initialProgress: 86,
    priority: 'Normal',
    topics: ['loops'],
    summary: 'while loops, for loops, range(), loop counters, accumulators, infinite loops, and loop-else.',
    estimatedMinutes: 50,
  },
  {
    id: 7,
    title: 'String Methods',
    slug: 'string-methods',
    initialProgress: 72,
    priority: 'Medium',
    topics: ['string_methods'],
    summary: 'Immutability, indexing, slicing, case/search/validation/whitespace/replacement string methods.',
    estimatedMinutes: 50,
  },
  {
    id: 8,
    title: 'Nested Loops & Loop Control Statements',
    slug: 'nested-loops-and-loop-control',
    initialProgress: 82,
    priority: 'Normal',
    topics: ['nested_loops', 'loops'],
    summary: 'Nested for/while execution, pattern generation, break, continue, pass, and multi-level tracing.',
    estimatedMinutes: 55,
  },
  {
    id: 9,
    title: 'Comparing Strings & Naming Variables',
    slug: 'comparing-strings-and-naming-variables',
    initialProgress: 100,
    priority: 'Normal',
    topics: ['string_comparison', 'variables'],
    summary: 'Lexicographical string comparison, Unicode/ASCII ord() & chr(), == vs is, identifier rules & PEP 8.',
    estimatedMinutes: 35,
  },
  {
    id: 10,
    title: 'Lists',
    slug: 'lists',
    initialProgress: 91,
    priority: 'Normal',
    topics: ['lists'],
    summary: 'Ordered mutable sequences, indexing, slicing, mutability, aliasing vs copying, and list iteration.',
    estimatedMinutes: 50,
  },
  {
    id: 11,
    title: 'Lists and Strings',
    slug: 'lists-and-strings',
    initialProgress: 72,
    priority: 'Medium',
    topics: ['lists_and_strings', 'lists', 'string_methods'],
    summary: 'split(), join(), list(string), mutability contrast, nested lists, and string-list transformations.',
    estimatedMinutes: 45,
  },
  {
    id: 12,
    title: 'Functions',
    slug: 'functions',
    initialProgress: 51,
    priority: 'High',
    topics: ['functions'],
    summary: 'def, parameters vs arguments, return vs print, default/keyword args, *args/**kwargs, scope (LEGB), recursion.',
    estimatedMinutes: 65,
  },
  {
    id: 13,
    title: 'Built-in Functions',
    slug: 'built-in-functions',
    initialProgress: 58,
    priority: 'High',
    topics: ['built_in_functions'],
    summary: 'len, sum, min, max, sorted, abs, round, enumerate, zip, map, filter, any, all, type, isinstance, id.',
    estimatedMinutes: 55,
  },
  {
    id: 14,
    title: 'List Methods and Tuples',
    slug: 'list-methods-and-tuples',
    initialProgress: 52,
    priority: 'High',
    topics: ['list_methods', 'tuples'],
    summary: 'append/extend/insert/pop/remove/sort/reverse/copy, list comprehensions, tuple packing/unpacking & immutability.',
    estimatedMinutes: 60,
  },
  {
    id: 15,
    title: 'Sets and Set Operations',
    slug: 'sets-and-set-operations',
    initialProgress: 77,
    priority: 'Medium',
    topics: ['sets'],
    summary: 'Unordered unique hashable collections, add/remove/discard, union, intersection, difference, symmetric difference.',
    estimatedMinutes: 45,
  },
  {
    id: 16,
    title: 'Dictionaries',
    slug: 'dictionaries',
    initialProgress: 80,
    priority: 'Normal',
    topics: ['dictionaries'],
    summary: 'Key-value mappings, get(), keys/values/items, update/pop/setdefault, frequency counting, nested dicts.',
    estimatedMinutes: 55,
  },
  {
    id: 17,
    title: 'Python Standard Library',
    slug: 'python-standard-library',
    initialProgress: 56,
    priority: 'High',
    topics: ['stdlib'],
    summary: 'import styles, math, random, datetime, statistics, collections (Counter), itertools, os/sys basics.',
    estimatedMinutes: 55,
  },
];

export const TOPICS_META: TopicMeta[] = [
  { id: 'intro_python', name: 'Python Basics & I/O', chapterId: 1 },
  { id: 'variables', name: 'Variables & Naming', chapterId: 1 },
  { id: 'data_types', name: 'Data Types', chapterId: 1 },
  { id: 'sequence_instructions', name: 'Sequence of Instructions', chapterId: 2 },
  { id: 'type_conversions', name: 'Type Conversions', chapterId: 3 },
  { id: 'operators', name: 'Operators & Precedence', chapterId: 4 },
  { id: 'conditions', name: 'Conditional Statements', chapterId: 5 },
  { id: 'loops', name: 'Loops (for & while)', chapterId: 6 },
  { id: 'string_methods', name: 'String Methods', chapterId: 7 },
  { id: 'nested_loops', name: 'Nested Loops & Control', chapterId: 8 },
  { id: 'string_comparison', name: 'Comparing Strings', chapterId: 9 },
  { id: 'lists', name: 'Lists & Slicing', chapterId: 10 },
  { id: 'lists_and_strings', name: 'Lists and Strings', chapterId: 11 },
  { id: 'functions', name: 'Functions & Scope', chapterId: 12 },
  { id: 'built_in_functions', name: 'Built-in Functions', chapterId: 13 },
  { id: 'list_methods', name: 'List Methods', chapterId: 14 },
  { id: 'tuples', name: 'Tuples & Unpacking', chapterId: 14 },
  { id: 'sets', name: 'Sets & Set Operations', chapterId: 15 },
  { id: 'dictionaries', name: 'Dictionaries', chapterId: 16 },
  { id: 'stdlib', name: 'Python Standard Library', chapterId: 17 },
];

export function getTopicName(topicId: TopicId): string {
  return TOPICS_META.find((t) => t.id === topicId)?.name ?? topicId;
}

export function getChapterMeta(chapterId: number): ChapterSeedMeta {
  return CHAPTER_SEED_META.find((c) => c.id === chapterId) ?? CHAPTER_SEED_META[0];
}

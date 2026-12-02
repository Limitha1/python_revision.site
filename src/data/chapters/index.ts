import type { ChapterContent } from '../../types/syllabus';
import { CHAPTERS_1_TO_4 } from './chapters1to4';
import { CHAPTERS_5_TO_8 } from './chapters5to8';
import { CHAPTERS_9_TO_12 } from './chapters9to12';
import { CHAPTERS_13_TO_17 } from './chapters13to17';

export const ALL_CHAPTERS: ChapterContent[] = [
  ...CHAPTERS_1_TO_4,
  ...CHAPTERS_5_TO_8,
  ...CHAPTERS_9_TO_12,
  ...CHAPTERS_13_TO_17,
];

export function getChapterContent(chapterId: number): ChapterContent {
  return ALL_CHAPTERS.find((c) => c.id === chapterId) ?? ALL_CHAPTERS[0];
}

import type { MCQQuestion } from '../../types/syllabus';
import { MCQS_CH1_TO_3 } from './mcqsCh1to3';
import { MCQS_CH4_TO_6 } from './mcqsCh4to6';
import { MCQS_CH7_TO_9 } from './mcqsCh7to9';
import { MCQS_CH10_TO_12 } from './mcqsCh10to12';
import { MCQS_CH13_TO_15 } from './mcqsCh13to15';
import { MCQS_CH16_TO_17 } from './mcqsCh16to17';

export const ALL_MCQS: MCQQuestion[] = [
  ...MCQS_CH1_TO_3,
  ...MCQS_CH4_TO_6,
  ...MCQS_CH7_TO_9,
  ...MCQS_CH10_TO_12,
  ...MCQS_CH13_TO_15,
  ...MCQS_CH16_TO_17,
];

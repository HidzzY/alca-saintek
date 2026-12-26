import { ContentBundle } from '../types';
import { ELEMENTS } from './elements';
import { FISIKA_CHAPTERS } from './fisika';
import { KIMIA_CHAPTERS } from './kimia';
import { MATEMATIKA_CHAPTERS } from './matematika';
import { QUESTIONS } from './questions';
import { SUBJECTS } from './subjects';

export const BUNDLED_CONTENT: ContentBundle = {
  version: 1,
  updatedAt: '2026-12-26',
  subjects: SUBJECTS.map((subj) => {
    const chapters =
      subj.id === 'matematika'
        ? MATEMATIKA_CHAPTERS
        : subj.id === 'fisika'
          ? FISIKA_CHAPTERS
          : KIMIA_CHAPTERS;
    const questions = QUESTIONS.filter((q) => q.subjectId === subj.id);
    return {
      ...subj,
      chapters,
      questions,
    };
  }),
  elements: ELEMENTS,
};

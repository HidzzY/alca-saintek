import { Chapter, FlatFormula, SubjectId } from '../types';
import { FISIKA_CHAPTERS } from './fisika';
import { KIMIA_CHAPTERS } from './kimia';
import { MATEMATIKA_CHAPTERS } from './matematika';
import { QUESTIONS } from './questions';

export { SUBJECTS, SUBJECT_MAP, SUBJECT_STYLES } from './subjects';
export { ELEMENTS, CATEGORY_LABELS, CATEGORY_STYLES } from './elements';
export { QUESTIONS };

export const ALL_CHAPTERS: Chapter[] = [
  ...MATEMATIKA_CHAPTERS,
  ...FISIKA_CHAPTERS,
  ...KIMIA_CHAPTERS,
];

export const CHAPTERS_BY_SUBJECT: Record<SubjectId, Chapter[]> = {
  matematika: MATEMATIKA_CHAPTERS,
  fisika: FISIKA_CHAPTERS,
  kimia: KIMIA_CHAPTERS,
};

export const CHAPTER_MAP: Record<string, Chapter> = Object.fromEntries(
  ALL_CHAPTERS.map((ch) => [ch.id, ch])
);

export const ALL_FORMULAS: FlatFormula[] = ALL_CHAPTERS.flatMap((ch) =>
  ch.formulas.map((f) => ({
    ...f,
    subjectId: ch.subjectId,
    chapterId: ch.id,
    chapterTitle: ch.title,
  }))
);

export function getQuestionsBySubject(subjectId: SubjectId) {
  return QUESTIONS.filter((q) => q.subjectId === subjectId);
}

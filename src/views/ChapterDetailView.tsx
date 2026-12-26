import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  Lightbulb,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { SUBJECT_STYLES } from '../data';
import { useContent } from '../context/ContentContext';
import { Chapter, SubjectId } from '../types';
import { MathFormula } from '../components/MathFormula';
import { SubjectIcon } from '../components/SubjectIcon';

interface ChapterDetailViewProps {
  chapter: Chapter;
  isCompleted: boolean;
  isBookmarked: boolean;
  onBack: () => void;
  onToggleComplete: (chapterId: string) => void;
  onToggleBookmark: (chapterId: string) => void;
  onOpenChapter: (chapterId: string) => void;
  onStartQuiz: (subjectId: SubjectId) => void;
}

export function ChapterDetailView({
  chapter,
  isCompleted,
  isBookmarked,
  onBack,
  onToggleComplete,
  onToggleBookmark,
  onOpenChapter,
  onStartQuiz,
}: ChapterDetailViewProps) {
  const { chaptersBySubject, subjectMap } = useContent();
  const style = SUBJECT_STYLES[chapter.subjectId];
  const subjectName = subjectMap[chapter.subjectId].name;
  const siblings = chaptersBySubject[chapter.subjectId];
  const idx = siblings.findIndex((c) => c.id === chapter.id);
  const prevChapter = idx > 0 ? siblings[idx - 1] : null;
  const nextChapter = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;

  // Step-by-step reveal count for each worked example (default shows step 1 so user can tap next)
  const [revealedSteps, setRevealedSteps] = useState<Record<string, number>>({});

  useEffect(() => {
    const initial: Record<string, number> = {};
    chapter.examples.forEach((ex) => {
      initial[ex.id] = 1;
    });
    setRevealedSteps(initial);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [chapter.id, chapter.examples]);

  const revealNext = (exId: string, max: number) => {
    setRevealedSteps((prev) => ({
      ...prev,
      [exId]: Math.min(max, (prev[exId] ?? 1) + 1),
    }));
  };

  const revealAll = (exId: string, max: number) => {
    setRevealedSteps((prev) => ({ ...prev, [exId]: max }));
  };

  const resetSteps = (exId: string) => {
    setRevealedSteps((prev) => ({ ...prev, [exId]: 1 }));
  };

  return (
    <article className="space-y-7">
      {/* Top navigation & bookmark bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] px-3 -ml-3 rounded-xl inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleBookmark(chapter.id)}
            className={`min-h-[42px] px-3.5 rounded-xl border text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              isBookmarked
                ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            <span>{isBookmarked ? 'Tersimpan' : 'Bookmark'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleComplete(chapter.id)}
            className={`min-h-[42px] px-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
              isCompleted
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? 'Selesai' : 'Tandai selesai'}</span>
          </button>
        </div>
      </div>

      {/* Chapter Title Block */}
      <header className="space-y-2.5 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <span className={`inline-flex items-center gap-1.5 font-semibold ${style.text}`}>
            <SubjectIcon subjectId={chapter.subjectId} className="w-4 h-4" />
            {subjectName}
          </span>
          <span aria-hidden="true">·</span>
          <span>Bab {chapter.order}</span>
          <span aria-hidden="true">·</span>
          <span>{chapter.level}</span>
          <span aria-hidden="true">·</span>
          <span>±{chapter.durationMinutes} menit</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
          {chapter.title}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          {chapter.summary}
        </p>
      </header>

      {/* Ringkasan Konsep */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
          Ringkasan Konsep
        </h2>
        <div className="space-y-3 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-3xl">
          {chapter.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
          {chapter.keyConcepts.map((concept, i) => (
            <div
              key={i}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5"
            >
              <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                {i + 1}. {concept.heading}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {concept.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Rumus Penting */}
      <section className="space-y-3.5">
        <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
          Rumus Penting
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {chapter.formulas.map((f) => (
            <div
              key={f.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-2.5"
            >
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {f.name}
              </div>
              <div className={`rounded-xl px-4 py-3 overflow-x-auto ${style.bgSoft}`}>
                <MathFormula latex={f.latex} display className="text-base sm:text-lg" />
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {f.note}
              </p>
              {f.variables && (
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  Ket: {f.variables}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contoh Soal Bertahap */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
            Contoh Soal &amp; Langkah Penyelesaian
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Buka langkahnya satu per satu biar kamu bisa nebak prosesnya dulu sebelum lihat hasil akhir.
          </p>
        </div>

        <div className="space-y-4">
          {chapter.examples.map((ex, exIdx) => {
            const shownCount = revealedSteps[ex.id] ?? 1;
            const totalSteps = ex.steps.length;
            const isAllShown = shownCount >= totalSteps;

            return (
              <div
                key={ex.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 space-y-4"
              >
                <div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Contoh {exIdx + 1} · {ex.title}
                  </div>
                  <p className="mt-1.5 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                    {ex.problem}
                  </p>
                  {ex.problemLatex && (
                    <div className="mt-2.5 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 overflow-x-auto">
                      <MathFormula latex={ex.problemLatex} display />
                    </div>
                  )}
                </div>

                <ol className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-4">
                  {ex.steps.slice(0, shownCount).map((step, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-3">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold font-mono shrink-0 mt-0.5 ${style.bgSoft} ${style.text}`}
                      >
                        {sIdx + 1}
                      </span>
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {step.explanation}
                        </p>
                        {step.latex && (
                          <div className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800/60 overflow-x-auto text-sm">
                            <MathFormula latex={step.latex} />
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>

                {isAllShown && (
                  <div className="rounded-xl bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 px-4 py-3 text-sm text-green-900 dark:text-green-200">
                    <span className="font-semibold">Jawaban akhir:</span> {ex.finalAnswer}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {!isAllShown ? (
                    <>
                      <button
                        type="button"
                        onClick={() => revealNext(ex.id, totalSteps)}
                        className={`min-h-[42px] px-4 rounded-xl text-sm font-semibold text-white transition-colors ${style.bgSolid} ${style.bgSolidHover}`}
                      >
                        Langkah berikutnya ({shownCount}/{totalSteps})
                      </button>
                      <button
                        type="button"
                        onClick={() => revealAll(ex.id, totalSteps)}
                        className="min-h-[42px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                      >
                        Tampilkan semua
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => resetSteps(ex.id)}
                      className="min-h-[42px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      Ulangi dari langkah 1
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tips Cepat */}
      <section className="rounded-2xl bg-slate-100/90 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-2.5">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
          <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
          Catatan Cepat Biar Nggak Ketipu Soal
        </div>
        <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-disc list-inside">
          {chapter.tips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      </section>

      {/* Footer actions: mark done, practice, prev/next */}
      <section className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => onToggleComplete(chapter.id)}
            className={`flex-1 min-h-[46px] px-5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
              isCompleted
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Bab sudah selesai dipelajari' : 'Tandai bab ini selesai'}
          </button>

          <button
            type="button"
            onClick={() => onStartQuiz(chapter.subjectId)}
            className={`flex-1 min-h-[46px] px-5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${style.bgSoft} ${style.text} hover:opacity-90`}
          >
            <ClipboardCheck className="w-4 h-4" />
            Uji lewat latihan {subjectName}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prevChapter ? (
            <button
              type="button"
              onClick={() => onOpenChapter(prevChapter.id)}
              className="min-h-[60px] p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 text-left flex items-center gap-3 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-xs text-slate-500 dark:text-slate-400">Bab sebelumnya</div>
                <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                  {prevChapter.order}. {prevChapter.title}
                </div>
              </div>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextChapter && (
            <button
              type="button"
              onClick={() => onOpenChapter(nextChapter.id)}
              className="min-h-[60px] p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 text-right flex items-center justify-end gap-3 transition-colors"
            >
              <div className="min-w-0">
                <div className="text-xs text-slate-500 dark:text-slate-400">Bab berikutnya</div>
                <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                  {nextChapter.order}. {nextChapter.title}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          )}
        </div>
      </section>
    </article>
  );
}

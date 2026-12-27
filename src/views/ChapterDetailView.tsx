import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Lightbulb,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { MathFormula } from '../components/MathFormula';
import { SubjectIcon } from '../components/SubjectIcon';
import { useContent } from '../context/ContentContext';
import { SUBJECT_STYLES } from '../data';
import { Chapter, SubjectId } from '../types';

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
    <article className="space-y-6 sm:space-y-7">
      {/* Top action bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="chunky-surface-btn min-h-[44px] px-3.5 inline-flex items-center gap-1.5 text-sm font-extrabold"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={2.5} />
          Kembali
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleBookmark(chapter.id)}
            aria-pressed={isBookmarked}
            className={`min-h-[44px] px-3.5 rounded-2xl border-2 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap ${
              isBookmarked
                ? 'bg-amber-400 text-amber-950 border-amber-500 chunky-btn lip-amber'
                : 'chunky-surface-btn'
            }`}
          >
            <Bookmark className="w-4 h-4" fill={isBookmarked ? 'currentColor' : 'none'} strokeWidth={2.4} />
            <span>{isBookmarked ? 'Tersimpan' : 'Bookmark'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleComplete(chapter.id)}
            aria-pressed={isCompleted}
            className={`min-h-[44px] px-3.5 rounded-2xl border-2 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 whitespace-nowrap ${
              isCompleted
                ? `${style.bgSolid} text-white border-black/15 chunky-btn ${style.lipClass}`
                : 'bg-emerald-600 text-white border-emerald-700 chunky-btn lip-green'
            }`}
          >
            {isCompleted ? <Check className="w-4 h-4" strokeWidth={3} /> : <CheckCircle2 className="w-4 h-4" strokeWidth={2.4} />}
            <span>{isCompleted ? 'Selesai' : 'Tandai selesai'}</span>
          </button>
        </div>
      </div>

      {/* Bold solid subject-colored chapter header block */}
      <header
        className={`rounded-[24px] p-5 sm:p-7 border-2 border-black/12 ${style.bannerBg} space-y-3`}
        style={{ boxShadow: `0 6px 0 ${style.hexLip}` }}
      >
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm font-extrabold text-white/90">
          <span className="inline-flex items-center gap-1.5 bg-white/20 px-2.5 py-1 rounded-xl">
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

        <h1 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white text-balance leading-tight">
          {chapter.title}
        </h1>
        <p className="text-sm sm:text-base font-medium text-white/92 max-w-2xl leading-relaxed">
          {chapter.summary}
        </p>
      </header>

      {/* Ringkasan Konsep */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-black tracking-tight text-slate-900 dark:text-slate-100">
          Ringkasan Konsep
        </h2>
        <div className="chunky-card p-4 sm:p-6 space-y-3 text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
          {chapter.intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {chapter.keyConcepts.map((concept, i) => (
            <div key={i} className="chunky-card p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <span
                  className={`w-8 h-8 rounded-xl flex items-center justify-center font-display text-sm font-black shrink-0 mt-0.5 border-2 ${style.bgTint} ${style.text} ${style.border}`}
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
                    {concept.heading}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {concept.body}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rumus Penting — standout chunky subject-tinted formula boxes */}
      <section className="space-y-3.5">
        <h2 className="font-display text-xl font-black tracking-tight text-slate-900 dark:text-slate-100">
          Rumus Penting
        </h2>
        <div className="grid grid-cols-1 gap-3.5">
          {chapter.formulas.map((f) => (
            <div
              key={f.id}
              className={`rounded-[20px] border-2 p-4 sm:p-5 space-y-2.5 ${style.bgTint} ${style.border}`}
              style={{ boxShadow: `0 4px 0 ${style.hexPaleLip}` }}
            >
              <div className={`font-display text-sm sm:text-base font-black ${style.text}`}>
                {f.name}
              </div>
              <div className="rounded-2xl bg-white dark:bg-[#1B2B33] border-2 border-white/80 dark:border-[#2C424E] px-4 py-3 overflow-x-auto text-slate-900 dark:text-slate-100">
                <MathFormula latex={f.latex} display className="text-base sm:text-lg" />
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                {f.note}
              </p>
              {f.variables && (
                <p className="text-[11px] sm:text-xs font-mono font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                  Ket: {f.variables}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contoh Soal — numbered vertical timeline */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-black tracking-tight text-slate-900 dark:text-slate-100">
            Contoh Soal &amp; Langkah Penyelesaian
          </h2>
          <p className="mt-1 text-sm font-medium text-slate-500 dark:text-slate-400">
            Buka langkahnya satu per satu biar kamu bisa mencoba dulu sebelum lihat jawaban akhir.
          </p>
        </div>

        <div className="space-y-4">
          {chapter.examples.map((ex, exIdx) => {
            const shownCount = revealedSteps[ex.id] ?? 1;
            const totalSteps = ex.steps.length;
            const isAllShown = shownCount >= totalSteps;

            return (
              <div key={ex.id} className="chunky-card p-4 sm:p-6 space-y-5">
                <div>
                  <div className={`font-display text-xs font-black uppercase tracking-wide ${style.text}`}>
                    Contoh {exIdx + 1} · {ex.title}
                  </div>
                  <p className="mt-1.5 text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                    {ex.problem}
                  </p>
                  {ex.problemLatex && (
                    <div className="mt-3 px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#131F24] border-2 border-slate-200 dark:border-[#2C424E] overflow-x-auto">
                      <MathFormula latex={ex.problemLatex} display />
                    </div>
                  )}
                </div>

                {/* Numbered vertical timeline */}
                <ol className="relative pt-4 border-t-2 border-slate-100 dark:border-[#253842]">
                  {ex.steps.slice(0, shownCount).map((step, sIdx) => {
                    const isLastShown = sIdx === shownCount - 1;
                    return (
                      <li key={sIdx} className={`relative flex items-start gap-3.5 ${isLastShown ? '' : 'pb-5'}`}>
                        {!isLastShown && (
                          <span
                            className="absolute left-[15px] top-8 bottom-0 w-[3px] rounded-full opacity-30"
                            style={{ backgroundColor: style.hexMain }}
                            aria-hidden="true"
                          />
                        )}
                        <span
                          className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center font-display text-sm font-black shrink-0 text-white border-2 border-white/40 ${style.bgSolid}`}
                          style={{ boxShadow: `0 2px 0 ${style.hexLip}` }}
                        >
                          {sIdx + 1}
                        </span>
                        <div className="flex-1 min-w-0 space-y-2 pt-0.5">
                          <p className="text-sm font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                            {step.explanation}
                          </p>
                          {step.latex && (
                            <div className="px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-[#131F24] border-2 border-slate-200 dark:border-[#2C424E] overflow-x-auto text-sm">
                              <MathFormula latex={step.latex} />
                            </div>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>

                {isAllShown && (
                  <div className="rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 border-2 border-emerald-400 dark:border-emerald-600 px-4 py-3 text-sm font-bold text-emerald-950 dark:text-emerald-100 flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" strokeWidth={2.5} aria-hidden="true" />
                    <div>
                      <span>Jawaban akhir:</span> {ex.finalAnswer}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2.5">
                  {!isAllShown ? (
                    <>
                      <button
                        type="button"
                        onClick={() => revealNext(ex.id, totalSteps)}
                        className={`min-h-[46px] px-5 rounded-2xl border-2 border-black/15 font-display text-sm font-black text-white chunky-btn ${style.bgSolid} ${style.lipClass}`}
                      >
                        Langkah berikutnya ({shownCount}/{totalSteps})
                      </button>
                      <button
                        type="button"
                        onClick={() => revealAll(ex.id, totalSteps)}
                        className="chunky-surface-btn min-h-[46px] px-4 text-sm font-extrabold"
                      >
                        Tampilkan semua
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => resetSteps(ex.id)}
                      className="chunky-surface-btn min-h-[46px] px-4 text-sm font-extrabold"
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

      {/* Catatan Cepat */}
      <section className="rounded-[20px] bg-amber-50 dark:bg-amber-950/35 border-2 border-amber-300 dark:border-amber-600/50 p-4 sm:p-5 space-y-2.5 shadow-[0_4px_0_#fcd34d] dark:shadow-[0_4px_0_#78350f]">
        <div className="flex items-center gap-2 font-display text-base font-black text-amber-900 dark:text-amber-200">
          <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" strokeWidth={2.5} aria-hidden="true" />
          Catatan Cepat Biar Nggak Ketipu Soal
        </div>
        <ul className="space-y-1.5 text-sm font-medium text-amber-950 dark:text-amber-100 leading-relaxed list-disc list-inside">
          {chapter.tips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      </section>

      {/* Bottom actions & navigation */}
      <section className="space-y-4 pt-3 border-t-2 border-slate-200/80 dark:border-[#253842]">
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => onToggleComplete(chapter.id)}
            className={`flex-1 min-h-[52px] px-5 rounded-2xl border-2 font-display text-sm sm:text-base font-black inline-flex items-center justify-center gap-2 ${
              isCompleted
                ? `${style.bgSolid} text-white border-black/15 chunky-btn ${style.lipClass}`
                : 'bg-emerald-600 text-white border-emerald-700 chunky-btn lip-green'
            }`}
          >
            {isCompleted ? <Check className="w-5 h-5" strokeWidth={3} /> : <CheckCircle2 className="w-5 h-5" strokeWidth={2.4} />}
            {isCompleted ? 'Bab sudah selesai!' : 'Tandai bab ini selesai'}
          </button>

          <button
            type="button"
            onClick={() => onStartQuiz(chapter.subjectId)}
            className={`flex-1 min-h-[52px] px-5 rounded-2xl border-2 font-display text-sm sm:text-base font-black inline-flex items-center justify-center gap-2 chunky-press ${style.bgTint} ${style.text} ${style.border}`}
            style={{ boxShadow: `0 4px 0 ${style.hexPaleLip}` }}
          >
            <ClipboardCheck className="w-5 h-5" strokeWidth={2.4} />
            Uji lewat latihan {subjectName}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prevChapter ? (
            <button
              type="button"
              onClick={() => onOpenChapter(prevChapter.id)}
              className="chunky-surface-btn min-h-[66px] p-4 text-left flex items-center gap-3"
            >
              <ArrowLeft className="w-5 h-5 text-slate-400 shrink-0" strokeWidth={2.5} />
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400">
                  Bab sebelumnya
                </div>
                <div className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100 truncate">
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
              className="chunky-surface-btn min-h-[66px] p-4 text-right flex items-center justify-end gap-3"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400">
                  Bab berikutnya
                </div>
                <div className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100 truncate">
                  {nextChapter.order}. {nextChapter.title}
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400 shrink-0" strokeWidth={2.5} />
            </button>
          )}
        </div>
      </section>
    </article>
  );
}

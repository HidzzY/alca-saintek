import { Bookmark, Check, ChevronRight } from 'lucide-react';
import { SubjectIcon } from '../components/SubjectIcon';
import { useContent } from '../context/ContentContext';
import { SUBJECT_STYLES } from '../data';
import { SubjectId, UserProgress } from '../types';

interface MateriViewProps {
  activeSubject: SubjectId;
  onChangeSubject: (subjectId: SubjectId) => void;
  progress: UserProgress;
  onOpenChapter: (chapterId: string) => void;
  onToggleBookmark: (chapterId: string) => void;
}

export function MateriView({
  activeSubject,
  onChangeSubject,
  progress,
  onOpenChapter,
  onToggleBookmark,
}: MateriViewProps) {
  const { subjects, chaptersBySubject, questionsBySubject } = useContent();
  const chapters = chaptersBySubject[activeSubject];
  const questionCount = (questionsBySubject[activeSubject] ?? []).length;
  const style = SUBJECT_STYLES[activeSubject];
  const currentSubjectInfo = subjects.find((s) => s.id === activeSubject)!;
  const doneCount = chapters.filter((c) => progress.completedChapters.includes(c.id)).length;
  const percent = chapters.length > 0 ? Math.round((doneCount / chapters.length) * 100) : 0;

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
          Daftar Materi
        </h1>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
          Semua bab terbuka dan bebas dipelajari kapan saja, dari dasar SMP sampai awal SMA.
        </p>
      </div>

      {/* Chunky subject selector tabs */}
      <div
        className="grid grid-cols-3 gap-2"
        role="tablist"
        aria-label="Pilih mata pelajaran"
      >
        {subjects.map((subj) => {
          const active = subj.id === activeSubject;
          const s = SUBJECT_STYLES[subj.id];
          return (
            <button
              key={subj.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeSubject(subj.id)}
              className={`min-h-[48px] px-2 sm:px-4 rounded-2xl border-2 font-display text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5 whitespace-nowrap ${
                active
                  ? `${s.bgSolid} text-white border-black/15 chunky-btn ${s.lipClass}`
                  : 'chunky-surface-btn'
              }`}
            >
              <SubjectIcon subjectId={subj.id} className="w-4 h-4 shrink-0 hidden sm:block" />
              <span>{subj.name}</span>
            </button>
          );
        })}
      </div>

      {/* Bold subject color block banner */}
      <div
        className={`rounded-[22px] p-4 sm:p-5 border-2 border-black/12 ${style.bannerBg} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
        style={{ boxShadow: `0 5px 0 ${style.hexLip}` }}
      >
        <div className="flex items-start gap-3.5 min-w-0">
          <span className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
            <SubjectIcon subjectId={activeSubject} className="w-6 h-6 text-white" />
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-lg sm:text-xl font-black text-white">
              {currentSubjectInfo.name}
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm font-medium text-white/90 leading-relaxed">
              {currentSubjectInfo.description}
            </p>
            <div className="mt-1 text-xs font-extrabold text-white/85 tabular-nums">
              {chapters.length} bab · {questionCount} soal latihan
            </div>
          </div>
        </div>
        <div className="sm:w-44 shrink-0">
          <div className="flex items-center justify-between text-xs font-extrabold text-white mb-1.5 tabular-nums">
            <span>
              {doneCount}/{chapters.length} selesai
            </span>
            <span>{percent}%</span>
          </div>
          <div className="h-3 rounded-full bg-black/22 overflow-hidden">
            <div
              className="h-full rounded-full bg-white transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Chunky Chapter Cards */}
      <div className="space-y-3">
        {chapters.map((chapter) => {
          const isDone = progress.completedChapters.includes(chapter.id);
          const isSaved = progress.bookmarkedChapters.includes(chapter.id);

          return (
            <div
              key={chapter.id}
              className={`chunky-card flex items-center gap-1.5 px-3 sm:px-4 py-3 ${
                isDone ? `border-2 ${style.border}` : ''
              }`}
            >
              <button
                type="button"
                onClick={() => onOpenChapter(chapter.id)}
                className="flex-1 min-w-0 flex items-center gap-3.5 text-left min-h-[60px] chunky-press"
              >
                {isDone ? (
                  <span
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 border-2 border-white/40 ${style.doneCircle}`}
                    style={{ boxShadow: `0 3px 0 ${style.hexLip}` }}
                    aria-label="Bab selesai"
                  >
                    <Check className="w-5 h-5" strokeWidth={3} />
                  </span>
                ) : (
                  <span
                    className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 font-display text-base font-black tabular-nums border-2 ${style.bgTint} ${style.text} ${style.border}`}
                    style={{ boxShadow: `0 3px 0 ${style.hexPaleLip}` }}
                  >
                    {chapter.order}
                  </span>
                )}

                <div className="min-w-0 flex-1">
                  <div className="font-display text-[15px] sm:text-base font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
                    {chapter.title}
                  </div>
                  <p className="mt-0.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 line-clamp-2 sm:line-clamp-1 leading-relaxed">
                    {chapter.summary}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    <span>{chapter.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{chapter.durationMinutes} mnt</span>
                    <span aria-hidden="true">·</span>
                    <span>{chapter.formulas.length} rumus</span>
                    {isDone && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className={style.text}>Selesai</span>
                      </>
                    )}
                  </div>
                </div>
              </button>

              <div className="flex items-center shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleBookmark(chapter.id)}
                  className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border-2 chunky-press ${
                    isSaved
                      ? 'text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-500/20 border-amber-300 dark:border-amber-500/50'
                      : 'text-slate-400 border-transparent hover:text-slate-700 hover:bg-slate-100 dark:hover:text-slate-200 dark:hover:bg-[#22353f]'
                  }`}
                  aria-label={isSaved ? 'Hapus bookmark' : 'Simpan bab ini'}
                  title={isSaved ? 'Hapus dari tersimpan' : 'Bookmark bab'}
                >
                  <Bookmark className="w-[18px] h-[18px]" fill={isSaved ? 'currentColor' : 'none'} strokeWidth={2.3} />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChapter(chapter.id)}
                  className="min-h-[44px] min-w-[30px] flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                  aria-label={`Buka bab ${chapter.title}`}
                >
                  <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

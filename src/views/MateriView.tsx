import { Bookmark, CheckCircle2, ChevronRight } from 'lucide-react';
import { SUBJECT_STYLES } from '../data';
import { useContent } from '../context/ContentContext';
import { SubjectId, UserProgress } from '../types';
import { SubjectIcon } from '../components/SubjectIcon';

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
  const { subjects, chaptersBySubject } = useContent();
  const chapters = chaptersBySubject[activeSubject];
  const style = SUBJECT_STYLES[activeSubject];
  const currentSubjectInfo = subjects.find((s) => s.id === activeSubject)!;
  const doneCount = chapters.filter((c) => progress.completedChapters.includes(c.id)).length;
  const percent = chapters.length > 0 ? Math.round((doneCount / chapters.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Materi Pelajaran
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Pilih mapel lalu buka bab yang ingin kamu pelajari. Semua bab disusun berurutan dari SMP sampai awal SMA.
        </p>
      </div>

      {/* Subject filter segmented control */}
      <div
        className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80"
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
              className={`min-h-[44px] px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                active
                  ? s.activeTab
                  : 'text-slate-700 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700/50'
              }`}
            >
              <SubjectIcon subjectId={subj.id} className="w-4 h-4 shrink-0 hidden sm:block" />
              <span>{subj.name}</span>
            </button>
          );
        })}
      </div>

      {/* Subject header strip */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${style.bgSoft} ${style.text}`}>
            <SubjectIcon subjectId={activeSubject} className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100">
              {currentSubjectInfo.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {currentSubjectInfo.description}
            </p>
          </div>
        </div>
        <div className="sm:w-44 shrink-0">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5 tabular-nums">
            <span>{doneCount} dari {chapters.length} bab selesai</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">{percent}%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${style.bar}`}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Chapter list */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/80 overflow-hidden">
        {chapters.map((chapter) => {
          const isDone = progress.completedChapters.includes(chapter.id);
          const isSaved = progress.bookmarkedChapters.includes(chapter.id);

          return (
            <div
              key={chapter.id}
              className="flex items-center gap-2 px-3 sm:px-5 py-3.5 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
            >
              <button
                type="button"
                onClick={() => onOpenChapter(chapter.id)}
                className="flex-1 min-w-0 flex items-start sm:items-center gap-3.5 text-left min-h-[48px]"
              >
                <span
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 font-mono text-sm font-semibold tabular-nums mt-0.5 sm:mt-0 ${
                    isDone
                      ? 'bg-green-50 text-green-700 dark:bg-green-950/60 dark:text-green-400'
                      : `${style.bgSoft} ${style.text}`
                  }`}
                >
                  {isDone ? <CheckCircle2 className="w-5 h-5" aria-label="Selesai" /> : chapter.order}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {chapter.title}
                  </div>
                  <p className="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 sm:line-clamp-1">
                    {chapter.summary}
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{chapter.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{chapter.durationMinutes} menit</span>
                    <span aria-hidden="true">·</span>
                    <span>{chapter.formulas.length} rumus</span>
                    {isDone && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-green-700 dark:text-green-400 font-medium">Selesai</span>
                      </>
                    )}
                  </div>
                </div>
              </button>

              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleBookmark(chapter.id)}
                  className={`min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl transition-colors ${
                    isSaved
                      ? 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40'
                      : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                  aria-label={isSaved ? 'Hapus bookmark' : 'Simpan bab ini'}
                  title={isSaved ? 'Hapus dari tersimpan' : 'Bookmark bab'}
                >
                  <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChapter(chapter.id)}
                  className="min-h-[44px] min-w-[36px] flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                  aria-label={`Buka bab ${chapter.title}`}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

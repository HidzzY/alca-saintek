import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Download,
  Loader2,
  RefreshCw,
  Trash2,
  Trophy,
} from 'lucide-react';
import { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { SUBJECT_STYLES } from '../data';
import { SubjectId, UserProgress } from '../types';
import { SubjectIcon } from '../components/SubjectIcon';

interface TersimpanViewProps {
  progress: UserProgress;
  onOpenChapter: (chapterId: string) => void;
  onToggleBookmark: (chapterId: string) => void;
  onResetProgress: () => void;
  onStartQuiz: (subjectId: SubjectId) => void;
}

export function TersimpanView({
  progress,
  onOpenChapter,
  onToggleBookmark,
  onResetProgress,
  onStartQuiz,
}: TersimpanViewProps) {
  const {
    content,
    contentSource,
    subjects,
    subjectMap,
    chapterMap,
    updateStatus,
    availableUpdate,
    updateMessage,
    checkForUpdates,
    applyUpdate,
  } = useContent();

  const [tab, setTab] = useState<'bookmark' | 'selesai' | 'skor'>('bookmark');
  const [confirmReset, setConfirmReset] = useState(false);

  const bookmarked = progress.bookmarkedChapters
    .map((id) => chapterMap[id])
    .filter((ch): ch is NonNullable<typeof ch> => Boolean(ch));

  const completed = progress.completedChapters
    .map((id) => chapterMap[id])
    .filter((ch): ch is NonNullable<typeof ch> => Boolean(ch));

  const accuracy =
    progress.totalQuestionsAnswered > 0
      ? Math.round((progress.totalCorrectAnswers / progress.totalQuestionsAnswered) * 100)
      : 0;

  const isBusy = updateStatus === 'checking' || updateStatus === 'updating';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Tersimpan
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Kumpulan bookmark, bab yang sudah kamu selesaikan, skor ujian terbaik, dan status versi materi.
        </p>
      </div>

      {/* Tabs */}
      <div
        className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80"
        role="tablist"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'bookmark'}
          onClick={() => setTab('bookmark')}
          className={`min-h-[42px] px-2 rounded-xl text-xs sm:text-sm font-semibold tabular-nums transition-colors ${
            tab === 'bookmark'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          Bookmark ({bookmarked.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'selesai'}
          onClick={() => setTab('selesai')}
          className={`min-h-[42px] px-2 rounded-xl text-xs sm:text-sm font-semibold tabular-nums transition-colors ${
            tab === 'selesai'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          Selesai ({completed.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'skor'}
          onClick={() => setTab('skor')}
          className={`min-h-[42px] px-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            tab === 'skor'
              ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
          }`}
        >
          Skor Terbaik
        </button>
      </div>

      {tab === 'bookmark' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
          {bookmarked.length === 0 ? (
            <div className="py-12 px-6 text-center space-y-2">
              <Bookmark className="w-7 h-7 mx-auto text-slate-300 dark:text-slate-600" />
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Belum ada bab yang di-bookmark
              </div>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Ketuk ikon bookmark di daftar materi atau di dalam halaman bab supaya gampang dibuka lagi nanti.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {bookmarked.map((ch) => {
                const style = SUBJECT_STYLES[ch.subjectId];
                return (
                  <div
                    key={ch.id}
                    className="flex items-center gap-2 px-3 sm:px-5 py-3.5 hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenChapter(ch.id)}
                      className="flex-1 min-w-0 flex items-center gap-3.5 text-left min-h-[48px]"
                    >
                      <span
                        className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${style.bgSoft} ${style.text}`}
                      >
                        <SubjectIcon subjectId={ch.subjectId} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {ch.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {subjectMap[ch.subjectId].name} · Bab {ch.order} · {ch.level}
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(ch.id)}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40 transition-colors"
                      aria-label={`Hapus bookmark ${ch.title}`}
                    >
                      <Bookmark className="w-4 h-4" fill="currentColor" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === 'selesai' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden">
          {completed.length === 0 ? (
            <div className="py-12 px-6 text-center space-y-2">
              <CheckCircle2 className="w-7 h-7 mx-auto text-slate-300 dark:text-slate-600" />
              <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                Belum ada bab yang ditandai selesai
              </div>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Setelah selesai membaca suatu bab, ketuk tombol &ldquo;Tandai selesai&rdquo; agar tercatat di progressmu.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {completed.map((ch) => {
                const style = SUBJECT_STYLES[ch.subjectId];
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onOpenChapter(ch.id)}
                    className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors min-h-[56px]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-green-50 text-green-700 dark:bg-green-950/60 dark:text-green-400">
                        <CheckCircle2 className="w-5 h-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 truncate">
                          {ch.title}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          <span className={style.text}>{subjectMap[ch.subjectId].name}</span> · Bab {ch.order}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === 'skor' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">Total soal dikerjakan</div>
              <div className="mt-1 text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {progress.totalQuestionsAnswered}
              </div>
            </div>
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">Akurasi jawaban</div>
              <div className="mt-1 text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {progress.totalQuestionsAnswered > 0 ? `${accuracy}%` : '—'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {subjects.map((subj) => {
              const best = progress.bestScores[subj.id];
              const style = SUBJECT_STYLES[subj.id];
              return (
                <div
                  key={subj.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-semibold ${style.text}`}>{subj.name}</span>
                    <Trophy
                      className={`w-4 h-4 ${best ? style.text : 'text-slate-300 dark:text-slate-700'}`}
                    />
                  </div>
                  {best ? (
                    <div>
                      <div className="text-3xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                        {best.score}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                        {best.correct}/{best.total} benar · {best.date}
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm text-slate-500 dark:text-slate-400 py-2">
                      Belum pernah ikut mode ujian
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => onStartQuiz(subj.id)}
                    className={`w-full min-h-[40px] rounded-xl text-xs font-semibold transition-colors ${style.bgSoft} ${style.text} hover:opacity-90`}
                  >
                    {best ? 'Coba pecahkan skor' : 'Mulai ujian'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Offline-first content version & manual update */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Pembaruan Materi Offline
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 tabular-nums">
              Versi materi: <span className="font-semibold text-slate-900 dark:text-slate-100">{content.version}</span> ({content.updatedAt}) · {contentSource === 'updated' ? 'Hasil update tersimpan' : 'Bawaan aplikasi'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {availableUpdate && availableUpdate.version > content.version && (
              <button
                type="button"
                disabled={isBusy}
                onClick={() => void applyUpdate()}
                className="min-h-[42px] px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                {updateStatus === 'updating' ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="w-4 h-4" aria-hidden="true" />
                )}
                {updateStatus === 'updating' ? 'Mengunduh...' : `Update v${availableUpdate.version}`}
              </button>
            )}

            <button
              type="button"
              disabled={isBusy}
              onClick={() => void checkForUpdates(true)}
              className="min-h-[42px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 disabled:opacity-60 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <RefreshCw
                className={`w-4 h-4 ${updateStatus === 'checking' ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              {updateStatus === 'checking' ? 'Mengecek...' : 'Cek update materi'}
            </button>
          </div>
        </div>

        {updateMessage && (
          <div
            role="status"
            className={`rounded-xl px-3.5 py-2.5 text-xs sm:text-sm flex items-start gap-2 border ${
              updateStatus === 'error'
                ? 'bg-red-50 border-red-200 text-red-900 dark:bg-red-950/40 dark:border-red-900/70 dark:text-red-200'
                : updateStatus === 'updated' || updateStatus === 'up-to-date'
                  ? 'bg-green-50 border-green-200 text-green-900 dark:bg-green-950/40 dark:border-green-800 dark:text-green-200'
                  : 'bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-950/40 dark:border-blue-800 dark:text-blue-200'
            }`}
          >
            {updateStatus === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            ) : updateStatus === 'updated' || updateStatus === 'up-to-date' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <Download className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <span>{updateMessage}</span>
          </div>
        )}

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Progress, bookmark, streak, dan skor ujianmu tidak akan terhapus saat memperbarui materi.
        </p>
      </section>

      {/* Reset progress inline confirmation */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="min-h-[42px] px-3 -ml-3 rounded-xl inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Reset semua progress lokal
          </button>
        ) : (
          <div className="rounded-xl border border-red-200 dark:border-red-900/70 bg-red-50 dark:bg-red-950/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-red-900 dark:text-red-200">
              Yakin mau menghapus semua bookmark, bab selesai, streak, dan skor terbaik di perangkat ini?
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[40px] px-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-700 dark:text-slate-200"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="min-h-[40px] px-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold"
              >
                Ya, hapus semua
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

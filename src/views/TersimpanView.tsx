import {
  AlertCircle,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Download,
  Loader2,
  RefreshCw,
  Trash2,
  Trophy,
} from 'lucide-react';
import { useState } from 'react';
import { AtomMascot } from '../components/AtomMascot';
import { SubjectIcon } from '../components/SubjectIcon';
import { useContent } from '../context/ContentContext';
import { SUBJECT_STYLES } from '../data';
import { SubjectId, UserProgress } from '../types';

interface TersimpanViewProps {
  progress: UserProgress;
  onOpenChapter: (chapterId: string) => void;
  onToggleBookmark: (chapterId: string) => void;
  onResetProgress: () => void;
  onStartQuiz: (subjectId: SubjectId) => void;
  onOpenMateri: () => void;
}

export function TersimpanView({
  progress,
  onOpenChapter,
  onToggleBookmark,
  onResetProgress,
  onStartQuiz,
  onOpenMateri,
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
      <div className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
          Tersimpan
        </h1>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
          Bookmark, bab selesai, skor ujian terbaik, dan pembaruan materi offline.
        </p>
      </div>

      {/* Chunky Tabs */}
      <div className="grid grid-cols-3 gap-2" role="tablist">
        {[
          { id: 'bookmark' as const, label: `Bookmark (${bookmarked.length})` },
          { id: 'selesai' as const, label: `Selesai (${completed.length})` },
          { id: 'skor' as const, label: 'Skor Terbaik' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`min-h-[46px] px-2 rounded-2xl border-2 font-display text-xs sm:text-sm font-extrabold tabular-nums whitespace-nowrap ${
              tab === item.id
                ? 'bg-[#2563EB] text-white border-[#1D4ED8] chunky-btn lip-blue'
                : 'chunky-surface-btn'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'bookmark' && (
        <div className="space-y-3 animate-page-enter">
          {bookmarked.length === 0 ? (
            <div className="chunky-card py-12 px-6 text-center space-y-4">
              <AtomMascot mood="thinking" subjectId="matematika" size={86} className="mx-auto" />
              <div className="space-y-1 max-w-xs mx-auto">
                <div className="font-display text-lg font-black text-slate-900 dark:text-slate-100">
                  Belum ada bab yang disimpan
                </div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed">
                  Ketuk ikon bookmark di bab favoritmu supaya gampang dibuka lagi kapan saja.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenMateri}
                className="min-h-[48px] px-6 rounded-2xl bg-[#2563EB] text-white border-2 border-[#1D4ED8] chunky-btn lip-blue font-display text-sm font-black inline-flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" strokeWidth={2.5} />
                Jelajahi Jalur Belajar
              </button>
            </div>
          ) : (
            bookmarked.map((ch) => {
              const style = SUBJECT_STYLES[ch.subjectId];
              return (
                <div key={ch.id} className="chunky-card flex items-center gap-2 px-3 sm:px-4 py-3">
                  <button
                    type="button"
                    onClick={() => onOpenChapter(ch.id)}
                    className="flex-1 min-w-0 flex items-center gap-3.5 text-left min-h-[54px] chunky-press"
                  >
                    <span
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 border-2 ${style.bgTint} ${style.text} ${style.border}`}
                    >
                      <SubjectIcon subjectId={ch.subjectId} className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-[15px] font-extrabold text-slate-900 dark:text-slate-100 truncate">
                        {ch.title}
                      </div>
                      <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        <span className={style.text}>{subjectMap[ch.subjectId].name}</span> · Bab {ch.order} · {ch.level}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(ch.id)}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-500/20 border-2 border-amber-300 dark:border-amber-500/50 text-amber-700 dark:text-amber-300 chunky-press"
                    aria-label={`Hapus bookmark ${ch.title}`}
                  >
                    <Bookmark className="w-[18px] h-[18px]" fill="currentColor" strokeWidth={2.4} />
                  </button>
                </div>
              );
            })
          )}
        </div>
      )}

      {tab === 'selesai' && (
        <div className="space-y-3 animate-page-enter">
          {completed.length === 0 ? (
            <div className="chunky-card py-12 px-6 text-center space-y-4">
              <AtomMascot mood="happy" subjectId="kimia" size={86} className="mx-auto" />
              <div className="space-y-1 max-w-xs mx-auto">
                <div className="font-display text-lg font-black text-slate-900 dark:text-slate-100">
                  Belum ada bab yang selesai
                </div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed">
                  Mulai buka satu bab lalu ketuk &ldquo;Tandai selesai&rdquo; untuk menaklukkan jalurmu.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenMateri}
                className="min-h-[48px] px-6 rounded-2xl bg-[#16A34A] text-white border-2 border-[#15803D] chunky-btn lip-green font-display text-sm font-black inline-flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" strokeWidth={2.5} />
                Mulai Petualangan
              </button>
            </div>
          ) : (
            completed.map((ch) => {
              const style = SUBJECT_STYLES[ch.subjectId];
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onOpenChapter(ch.id)}
                  className="chunky-surface-btn w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left min-h-[64px]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 border-white/40 ${style.doneCircle}`}
                      style={{ boxShadow: `0 3px 0 ${style.hexLip}` }}
                    >
                      <Check className="w-5 h-5" strokeWidth={3} />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-[15px] font-extrabold text-slate-900 dark:text-slate-100 truncate">
                        {ch.title}
                      </div>
                      <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        <span className={style.text}>{subjectMap[ch.subjectId].name}</span> · Bab {ch.order}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" strokeWidth={2.5} />
                </button>
              );
            })
          )}
        </div>
      )}

      {tab === 'skor' && (
        <div className="space-y-4 animate-page-enter">
          <div className="grid grid-cols-2 gap-3">
            <div className="chunky-card p-4">
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Total soal dikerjakan
              </div>
              <div className="mt-1 font-display text-3xl font-black tabular-nums text-slate-900 dark:text-slate-100">
                {progress.totalQuestionsAnswered}
              </div>
            </div>
            <div className="chunky-card p-4">
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Akurasi jawaban
              </div>
              <div className="mt-1 font-display text-3xl font-black tabular-nums text-slate-900 dark:text-slate-100">
                {progress.totalQuestionsAnswered > 0 ? `${accuracy}%` : '—'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {subjects.map((subj) => {
              const best = progress.bestScores[subj.id];
              const style = SUBJECT_STYLES[subj.id];
              return (
                <div key={subj.id} className="chunky-card p-4 space-y-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className={`font-display text-base font-black ${style.text}`}>
                      {subj.name}
                    </span>
                    <Trophy
                      className={`w-5 h-5 ${best ? 'text-amber-500' : 'text-slate-300 dark:text-slate-600'}`}
                      strokeWidth={2.4}
                    />
                  </div>
                  {best ? (
                    <div>
                      <div className="font-display text-4xl font-black tabular-nums text-slate-900 dark:text-slate-100">
                        {best.score}
                      </div>
                      <div className="text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                        {best.correct}/{best.total} benar · {best.date}
                      </div>
                    </div>
                  ) : (
                    <div className="text-sm font-medium text-slate-500 dark:text-slate-400 py-2">
                      Belum pernah ikut mode ujian
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => onStartQuiz(subj.id)}
                    className={`w-full min-h-[44px] rounded-2xl border-2 border-black/15 font-display text-xs sm:text-sm font-black text-white chunky-btn ${style.bgSolid} ${style.lipClass}`}
                  >
                    {best ? 'Pecahkan skor' : 'Mulai ujian'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Offline-first content version & manual update (logic untouched) */}
      <section className="chunky-card p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-base font-black text-slate-900 dark:text-slate-100">
              Pembaruan Materi Offline
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 tabular-nums">
              Versi materi:{' '}
              <span className="font-extrabold text-slate-900 dark:text-white">{content.version}</span>{' '}
              ({content.updatedAt}) ·{' '}
              <span className="text-slate-500 dark:text-slate-400">
                {contentSource === 'updated' ? 'Hasil update tersimpan' : 'Bawaan aplikasi'}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {availableUpdate && availableUpdate.version > content.version && (
              <button
                type="button"
                disabled={isBusy}
                onClick={() => void applyUpdate()}
                className="min-h-[44px] px-4 rounded-2xl bg-[#2563EB] text-white border-2 border-[#1D4ED8] chunky-btn lip-blue disabled:opacity-60 font-display text-xs sm:text-sm font-black inline-flex items-center gap-2 whitespace-nowrap"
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
              className="chunky-surface-btn min-h-[44px] px-4 disabled:opacity-60 font-display text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 whitespace-nowrap"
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
            className={`rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-bold flex items-start gap-2 border-2 ${
              updateStatus === 'error'
                ? 'bg-rose-100 border-rose-300 text-rose-900 dark:bg-rose-950/60 dark:border-rose-700 dark:text-rose-200'
                : updateStatus === 'updated' || updateStatus === 'up-to-date'
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-900 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-200'
                  : 'bg-blue-100 border-blue-300 text-blue-900 dark:bg-blue-950/60 dark:border-blue-700 dark:text-blue-200'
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

        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Progress, bookmark, streak, dan skor ujianmu tidak akan terhapus saat memperbarui materi.
        </p>
      </section>

      {/* Reset progress inline confirmation */}
      <div className="pt-2 border-t-2 border-slate-200/80 dark:border-[#253842]">
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="min-h-[42px] px-3 -ml-2 rounded-xl inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Reset semua progress lokal
          </button>
        ) : (
          <div className="rounded-[20px] border-2 border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/45 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm font-bold text-rose-900 dark:text-rose-200">
              Yakin mau menghapus semua bookmark, bab selesai, streak, dan skor terbaik di perangkat ini?
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="chunky-surface-btn min-h-[42px] px-4 text-xs font-extrabold"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="min-h-[42px] px-4 rounded-2xl bg-rose-600 text-white border-2 border-rose-700 chunky-btn lip-red text-xs font-black"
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

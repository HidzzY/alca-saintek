import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Search,
} from 'lucide-react';
import { SUBJECT_STYLES } from '../data';
import { useContent } from '../context/ContentContext';
import { SubjectId, ToolTab, UserProgress } from '../types';
import { SubjectIcon } from '../components/SubjectIcon';

interface HomeViewProps {
  progress: UserProgress;
  activeStreak: number;
  onSelectSubject: (subjectId: SubjectId) => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenLatihan: (subjectId?: SubjectId) => void;
  onOpenTool: (tool: ToolTab) => void;
  onOpenSearch: () => void;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 11) return 'Selamat pagi';
  if (hour >= 11 && hour < 15) return 'Selamat siang';
  if (hour >= 15 && hour < 18) return 'Selamat sore';
  return 'Selamat malam';
}

export function HomeView({
  progress,
  activeStreak,
  onSelectSubject,
  onOpenChapter,
  onOpenLatihan,
  onOpenTool,
  onOpenSearch,
}: HomeViewProps) {
  const { subjects, subjectMap, chaptersBySubject, allChapters } = useContent();
  const lastChapter =
    (progress.lastOpenedChapterId && allChapters.find((c) => c.id === progress.lastOpenedChapterId)) ||
    null;

  const fallbackChapter = chaptersBySubject.matematika[0] ?? allChapters[0];
  const resumeTarget = lastChapter || fallbackChapter;
  const resumeStyle = SUBJECT_STYLES[resumeTarget.subjectId];
  const totalChapters = allChapters.length;
  const completedTotal = progress.completedChapters.filter((id) =>
    allChapters.some((ch) => ch.id === id)
  ).length;

  return (
    <div className="space-y-7 sm:space-y-8">
      {/* Greeting & primary resume action */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
              {getGreeting()}, siap lanjut belajar?
            </h1>
            <p className="mt-1 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Pilih mapel, baca ringkasan konsepnya, lalu uji pemahaman lewat latihan soal.
            </p>
          </div>
        </div>

        {/* Focal Card: Lanjut Belajar */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <span
              className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${resumeStyle.bgSoft} ${resumeStyle.text}`}
            >
              <SubjectIcon subjectId={resumeTarget.subjectId} className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {lastChapter ? 'Terakhir dibuka' : 'Mulai dari bab pertama'} ·{' '}
                <span className={resumeStyle.text}>
                  {subjectMap[resumeTarget.subjectId].name}
                </span>
              </div>
              <h2 className="mt-0.5 text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 truncate">
                Bab {resumeTarget.order}. {resumeTarget.title}
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 line-clamp-1">
                {resumeTarget.summary}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenChapter(resumeTarget.id)}
            className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold text-white inline-flex items-center justify-center gap-2 shrink-0 transition-colors whitespace-nowrap ${resumeStyle.bgSolid} ${resumeStyle.bgSolidHover}`}
          >
            Lanjut belajar
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Real progress summary from localStorage */}
      <section aria-label="Ringkasan belajarmu">
        <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-slate-800 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="p-3.5 sm:p-5">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Flame className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400 shrink-0" aria-hidden="true" />
              <span className="truncate">Streak</span>
            </div>
            <div className="mt-1.5 flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {activeStreak}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">hari</span>
            </div>
          </div>

          <div className="p-3.5 sm:p-5">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <ClipboardCheck className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
              <span className="truncate">Soal dikerjakan</span>
            </div>
            <div className="mt-1.5 flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {progress.totalQuestionsAnswered}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">soal</span>
            </div>
          </div>

          <div className="p-3.5 sm:p-5">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <CheckCircle2 className="w-3.5 h-3.5 text-green-600 dark:text-green-400 shrink-0" aria-hidden="true" />
              <span className="truncate">Bab selesai</span>
            </div>
            <div className="mt-1.5 flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {completedTotal}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                / {totalChapters}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Three Subjects with individual progress */}
      <section className="space-y-3.5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Mata Pelajaran
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {subjects.length} mapel · {totalChapters} bab
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {subjects.map((subject) => {
            const chapters = chaptersBySubject[subject.id];
            const doneCount = chapters.filter((c) =>
              progress.completedChapters.includes(c.id)
            ).length;
            const percent = chapters.length > 0 ? Math.round((doneCount / chapters.length) * 100) : 0;
            const best = progress.bestScores[subject.id];
            const style = SUBJECT_STYLES[subject.id];

            return (
              <div
                key={subject.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-4 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${style.bgSoft} ${style.text}`}
                    >
                      <SubjectIcon subjectId={subject.id} className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                      {doneCount}/{chapters.length} bab
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-lg font-semibold text-slate-900 dark:text-slate-100">
                    {subject.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {subject.tagline}
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5 tabular-nums">
                      <span>Progress materi</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        {percent}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${style.bar}`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    {best && (
                      <div className="mt-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        Skor ujian terbaik: <span className="font-semibold text-slate-800 dark:text-slate-200">{best.score}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectSubject(subject.id)}
                      className="flex-1 min-h-[42px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 text-sm font-medium transition-colors whitespace-nowrap"
                    >
                      Buka materi
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLatihan(subject.id)}
                      className={`min-h-[42px] px-3 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${style.bgSoft} ${style.text} hover:opacity-90`}
                    >
                      Latihan
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Functional quick shortcuts */}
      <section className="space-y-3">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          Akses Cepat
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            type="button"
            onClick={() => onOpenTool('kalkulator')}
            className="min-h-[60px] p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-left transition-colors"
          >
            <div className="flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-slate-100">
              <Calculator className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
              <span className="truncate">Kalkulator</span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 truncate">
              sin, cos, log, akar
            </p>
          </button>

          <button
            type="button"
            onClick={() => onOpenTool('konverter')}
            className="min-h-[60px] p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-left transition-colors"
          >
            <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
              Konverter Satuan
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 truncate">
              Panjang, massa, suhu
            </p>
          </button>

          <button
            type="button"
            onClick={() => onOpenTool('periodik')}
            className="min-h-[60px] p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-left transition-colors"
          >
            <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
              Tabel Periodik
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 truncate">
              32 unsur umum
            </p>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="min-h-[60px] p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-left transition-colors"
          >
            <div className="flex items-center gap-2 text-sm font-medium text-slate-900 dark:text-slate-100">
              <Search className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
              <span className="truncate">Cari Rumus</span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 truncate">
              Bab, rumus, unsur
            </p>
          </button>
        </div>
      </section>
    </div>
  );
}

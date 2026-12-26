import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  RotateCcw,
  Timer,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { SUBJECT_STYLES } from '../data';
import { useContent } from '../context/ContentContext';
import { Question, SubjectId, UserProgress } from '../types';
import { MathFormula } from '../components/MathFormula';
import { SubjectIcon } from '../components/SubjectIcon';

interface LatihanViewProps {
  initialSubject: SubjectId;
  progress: UserProgress;
  onRecordAnswer: (isCorrect: boolean) => void;
  onRecordExam: (subjectId: SubjectId, correct: number, total: number) => void;
  onOpenChapter: (chapterId: string) => void;
}

type QuizMode = 'bebas' | 'ujian';
type QuizStage = 'setup' | 'playing' | 'summary';

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTimer(seconds: number): string {
  const s = Math.max(0, seconds);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function LatihanView({
  initialSubject,
  progress,
  onRecordAnswer,
  onRecordExam,
  onOpenChapter,
}: LatihanViewProps) {
  const { subjects, subjectMap, chapterMap, questionsBySubject } = useContent();
  const [subject, setSubject] = useState<SubjectId>(initialSubject);
  const [mode, setMode] = useState<QuizMode>('bebas');
  const [examCount, setExamCount] = useState<number>(10);
  const [stage, setStage] = useState<QuizStage>('setup');

  const [sessionQuestions, setSessionQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [examDuration, setExamDuration] = useState(0);
  const [recordedExam, setRecordedExam] = useState(false);

  useEffect(() => {
    setSubject(initialSubject);
  }, [initialSubject]);

  const pool = useMemo(() => questionsBySubject[subject] ?? [], [questionsBySubject, subject]);
  const style = SUBJECT_STYLES[subject];

  const finishExam = useCallback(() => {
    setStage('summary');
  }, []);

  // Exam countdown timer
  useEffect(() => {
    if (stage !== 'playing' || mode !== 'ujian') return;
    if (secondsLeft <= 0) {
      finishExam();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, mode, secondsLeft, finishExam]);

  // Persist exam score exactly once when entering summary
  useEffect(() => {
    if (stage !== 'summary' || mode !== 'ujian' || recordedExam) return;
    const correct = sessionQuestions.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    onRecordExam(subject, correct, sessionQuestions.length);
    setRecordedExam(true);
  }, [stage, mode, recordedExam, sessionQuestions, answers, onRecordExam, subject]);

  const startSession = () => {
    const shuffled = shuffleArray(pool);
    const chosen = mode === 'ujian' ? shuffled.slice(0, Math.min(examCount, pool.length)) : shuffled;
    const totalSec = chosen.length * 60; // 1 menit per soal
    setSessionQuestions(chosen);
    setCurrentIdx(0);
    setAnswers({});
    setSecondsLeft(totalSec);
    setExamDuration(totalSec);
    setRecordedExam(false);
    setStage('playing');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectOption = (question: Question, optIdx: number) => {
    if (mode === 'bebas') {
      if (answers[question.id] !== undefined) return;
      setAnswers((prev) => ({ ...prev, [question.id]: optIdx }));
      onRecordAnswer(optIdx === question.correctIndex);
    } else {
      setAnswers((prev) => ({ ...prev, [question.id]: optIdx }));
    }
  };

  // ====== SETUP SCREEN ======
  if (stage === 'setup') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Latihan Soal
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Pilih mata pelajaran dan mode belajar. Setiap soal dilengkapi pembahasan singkat yang gampang diikuti.
          </p>
        </div>

        {/* Select Subject */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            1. Pilih Mata Pelajaran
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {subjects.map((subj) => {
              const active = subj.id === subject;
              const s = SUBJECT_STYLES[subj.id];
              const count = (questionsBySubject[subj.id] ?? []).length;
              const best = progress.bestScores[subj.id];
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => setSubject(subj.id)}
                  className={`p-4 rounded-2xl border text-left transition-colors ${
                    active
                      ? `${s.border} ${s.bgSoft}`
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={s.text}>
                      <SubjectIcon subjectId={subj.id} className="w-5 h-5" />
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {count} soal
                    </span>
                  </div>
                  <div className="mt-3 text-base font-semibold text-slate-900 dark:text-slate-100">
                    {subj.name}
                  </div>
                  <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {best ? `Skor terbaik: ${best.score} (${best.correct}/${best.total})` : 'Belum ada skor ujian'}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Select Mode */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            2. Pilih Mode
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setMode('bebas')}
              className={`p-4 rounded-2xl border text-left transition-colors ${
                mode === 'bebas'
                  ? 'border-slate-900 dark:border-slate-200 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="text-base font-semibold">Latihan Bebas</div>
              <p
                className={`mt-1 text-xs sm:text-sm leading-relaxed ${
                  mode === 'bebas'
                    ? 'text-slate-300 dark:text-slate-600'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Tanpa timer. Langsung tahu benar atau salah beserta pembahasan setelah memilih jawaban.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setMode('ujian')}
              className={`p-4 rounded-2xl border text-left transition-colors ${
                mode === 'ujian'
                  ? 'border-slate-900 dark:border-slate-200 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-2 text-base font-semibold">
                <Timer className="w-4 h-4" aria-hidden="true" />
                Mode Ujian
              </div>
              <p
                className={`mt-1 text-xs sm:text-sm leading-relaxed ${
                  mode === 'ujian'
                    ? 'text-slate-300 dark:text-slate-600'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Pakai hitung mundur (1 menit per soal). Skor dan review lengkap muncul di akhir sesi.
              </p>
            </button>
          </div>
        </section>

        {/* Exam question count */}
        {mode === 'ujian' && (
          <section className="space-y-2.5">
            <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              3. Jumlah Soal Ujian
            </h2>
            <div className="flex flex-wrap gap-2">
              {[5, 10, 15, pool.length].filter((v, i, a) => v <= pool.length && a.indexOf(v) === i).map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setExamCount(num)}
                  className={`min-h-[42px] px-4 rounded-xl text-sm font-medium tabular-nums border transition-colors ${
                    examCount === num
                      ? `${style.bgSolid} text-white border-transparent`
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {num} soal ({num} menit)
                </button>
              ))}
            </div>
          </section>
        )}

        <div className="pt-2">
          <button
            type="button"
            onClick={startSession}
            className={`w-full sm:w-auto min-h-[48px] px-7 rounded-xl text-sm font-semibold text-white inline-flex items-center justify-center gap-2 transition-colors ${style.bgSolid} ${style.bgSolidHover}`}
          >
            Mulai {mode === 'bebas' ? 'latihan' : 'ujian'} {subjectMap[subject].name}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  // ====== SUMMARY / REVIEW SCREEN ======
  if (stage === 'summary') {
    const correctCount = sessionQuestions.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    const total = sessionQuestions.length;
    const score = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const unanswered = sessionQuestions.filter((q) => answers[q.id] === undefined).length;
    const elapsedSec = Math.max(0, examDuration - secondsLeft);

    return (
      <div className="space-y-6">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Hasil {mode === 'ujian' ? 'Ujian' : 'Latihan'} ·{' '}
                <span className={style.text}>{subjectMap[subject].name}</span>
              </div>
              <h1 className="mt-1 text-3xl sm:text-4xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
                Skor {score}
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {score >= 80
                  ? 'Mantap! Pemahamanmu di mapel ini sudah kuat.'
                  : score >= 60
                    ? 'Lumayan bagus. Cek pembahasan soal yang masih keliru di bawah ini.'
                    : 'Nggak apa-apa, ini buat belajar. Coba baca ulang bab yang terkait lalu ulangi lagi.'}
              </p>
            </div>
            <span className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${style.bgSoft} ${style.text}`}>
              <Trophy className="w-6 h-6" aria-hidden="true" />
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Benar</div>
              <div className="text-lg font-bold tabular-nums text-green-700 dark:text-green-400">
                {correctCount}/{total}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Salah / Kosong</div>
              <div className="text-lg font-bold tabular-nums text-red-700 dark:text-red-400">
                {total - correctCount} {unanswered > 0 ? `(${unanswered} kosong)` : ''}
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {mode === 'ujian' ? 'Waktu terpakai' : 'Status'}
              </div>
              <div className="text-lg font-bold tabular-nums text-slate-900 dark:text-slate-100">
                {mode === 'ujian' ? formatTimer(elapsedSec) : 'Selesai'}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button
              type="button"
              onClick={startSession}
              className={`min-h-[44px] px-5 rounded-xl text-sm font-semibold text-white inline-flex items-center justify-center gap-2 transition-colors ${style.bgSolid} ${style.bgSolidHover}`}
            >
              <RotateCcw className="w-4 h-4" />
              Ulangi sesi baru
            </button>
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="min-h-[44px] px-5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              Ganti mapel atau mode
            </button>
          </div>
        </div>

        {/* Review all questions */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Review Jawaban &amp; Pembahasan
          </h2>
          <div className="space-y-3">
            {sessionQuestions.map((q, idx) => {
              const userPick = answers[q.id];
              const isCorrect = userPick === q.correctIndex;
              const ch = chapterMap[q.chapterId];
              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                      Soal {idx + 1} · {ch?.title ?? q.chapterId}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isCorrect
                          ? 'text-green-700 dark:text-green-400'
                          : 'text-red-700 dark:text-red-400'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" /> Benar
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" />{' '}
                          {userPick === undefined ? 'Tidak dijawab' : 'Kurang tepat'}
                        </>
                      )}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                    {q.question}
                  </p>
                  {q.formulaLatex && (
                    <div className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800/70 overflow-x-auto">
                      <MathFormula latex={q.formulaLatex} />
                    </div>
                  )}
                  <div className="text-xs sm:text-sm space-y-1">
                    {userPick !== undefined && !isCorrect && (
                      <p className="text-red-700 dark:text-red-400">
                        Jawabanmu: <span className="font-medium">{q.options[userPick]}</span>
                      </p>
                    )}
                    <p className="text-green-700 dark:text-green-400">
                      Kunci jawaban: <span className="font-semibold">{q.options[q.correctIndex]}</span>
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800">
                    {q.explanation}
                  </p>
                  {ch && (
                    <button
                      type="button"
                      onClick={() => onOpenChapter(ch.id)}
                      className={`text-xs font-semibold hover:underline ${style.text}`}
                    >
                      Buka materi: {ch.title}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // ====== PLAYING SCREEN ======
  const currentQ = sessionQuestions[currentIdx];
  const selectedOpt = answers[currentQ.id];
  const isAnswered = selectedOpt !== undefined;
  const answeredCount = Object.keys(answers).length;
  const isLast = currentIdx === sessionQuestions.length - 1;
  const ch = chapterMap[currentQ.chapterId];
  const optionLabels = ['A', 'B', 'C', 'D'];
  const lowTime = mode === 'ujian' && secondsLeft <= 60;

  return (
    <div className="space-y-5">
      {/* Top status bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setStage('setup')}
          className="min-h-[42px] px-3 -ml-3 rounded-xl inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Keluar
        </button>

        <div className="flex items-center gap-3 text-xs sm:text-sm tabular-nums">
          <span className="text-slate-600 dark:text-slate-300 font-medium">
            {currentIdx + 1} / {sessionQuestions.length}
          </span>
          {mode === 'ujian' && (
            <span
              className={`inline-flex items-center gap-1.5 font-mono font-semibold px-2.5 py-1 rounded-lg ${
                lowTime
                  ? 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-400'
                  : 'bg-slate-200/80 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {formatTimer(secondsLeft)}
            </span>
          )}
        </div>
      </div>

      {/* Linear progress bar */}
      <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-200 ${style.bar}`}
          style={{ width: `${((currentIdx + 1) / sessionQuestions.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className={`font-semibold ${style.text}`}>{subjectMap[subject].name}</span>
          <span aria-hidden="true">·</span>
          <span>{ch?.title}</span>
          <span aria-hidden="true">·</span>
          <span>{currentQ.difficulty}</span>
        </div>

        <div className="space-y-3">
          <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
            {currentQ.question}
          </h2>
          {currentQ.formulaLatex && (
            <div className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 overflow-x-auto">
              <MathFormula latex={currentQ.formulaLatex} display />
            </div>
          )}
        </div>

        <div className="space-y-2.5">
          {currentQ.options.map((opt, idx) => {
            const isPicked = selectedOpt === idx;
            const isCorrect = idx === currentQ.correctIndex;

            let optClass =
              'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60';

            if (mode === 'bebas' && isAnswered) {
              if (isCorrect) {
                optClass =
                  'border-green-500 bg-green-50 text-green-950 dark:bg-green-950/50 dark:text-green-200 dark:border-green-600';
              } else if (isPicked && !isCorrect) {
                optClass =
                  'border-red-500 bg-red-50 text-red-950 dark:bg-red-950/50 dark:text-red-200 dark:border-red-600';
              } else {
                optClass =
                  'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-400 dark:text-slate-500';
              }
            } else if (mode === 'ujian' && isPicked) {
              optClass = `${style.border} ${style.bgSoft} text-slate-900 dark:text-slate-100`;
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(currentQ, idx)}
                disabled={mode === 'bebas' && isAnswered}
                className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left flex items-center gap-3 transition-colors ${optClass}`}
              >
                <span className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold font-mono flex items-center justify-center shrink-0">
                  {optionLabels[idx]}
                </span>
                <span className="text-sm sm:text-[15px] flex-1 leading-snug">{opt}</span>
                {mode === 'bebas' && isAnswered && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 shrink-0" aria-label="Benar" />
                )}
                {mode === 'bebas' && isAnswered && isPicked && !isCorrect && (
                  <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" aria-label="Salah" />
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate feedback in Latihan Bebas mode */}
        {mode === 'bebas' && isAnswered && (
          <div
            className={`rounded-xl p-4 space-y-1.5 text-sm border ${
              selectedOpt === currentQ.correctIndex
                ? 'bg-green-50 border-green-200 text-green-950 dark:bg-green-950/40 dark:border-green-800 dark:text-green-200'
                : 'bg-red-50 border-red-200 text-red-950 dark:bg-red-950/40 dark:border-red-800 dark:text-red-200'
            }`}
          >
            <div className="font-semibold">
              {selectedOpt === currentQ.correctIndex
                ? 'Benar! Mantap.'
                : `Belum tepat. Jawaban yang benar: ${optionLabels[currentQ.correctIndex]}.`}
            </div>
            <p className="leading-relaxed opacity-90">{currentQ.explanation}</p>
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            disabled={currentIdx === 0}
            className="min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            Sebelumnya
          </button>

          {!isLast ? (
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => Math.min(sessionQuestions.length - 1, i + 1))}
              className={`min-h-[44px] px-5 rounded-xl text-sm font-semibold text-white inline-flex items-center gap-1.5 transition-colors ${style.bgSolid} ${style.bgSolidHover}`}
            >
              Berikutnya
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={finishExam}
              className="min-h-[44px] px-5 rounded-xl text-sm font-semibold bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white inline-flex items-center gap-1.5 transition-colors"
            >
              Selesai &amp; lihat skor
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Quick question number jump strip (especially helpful in Ujian mode) */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <span>Nomor soal</span>
          <span>{answeredCount} dari {sessionQuestions.length} terjawab</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {sessionQuestions.map((q, idx) => {
            const ans = answers[q.id];
            let chipClass =
              'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-transparent';
            if (idx === currentIdx) {
              chipClass = 'ring-2 ring-slate-900 dark:ring-slate-200 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border-transparent';
            } else if (ans !== undefined) {
              if (mode === 'bebas') {
                chipClass =
                  ans === q.correctIndex
                    ? 'bg-green-100 text-green-800 dark:bg-green-950/60 dark:text-green-300 border-transparent'
                    : 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300 border-transparent';
              } else {
                chipClass = `${style.bgSoft} ${style.text} border-transparent`;
              }
            }
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`w-9 h-9 rounded-lg border text-xs font-mono font-semibold tabular-nums transition-colors ${chipClass}`}
                aria-label={`Ke soal ${idx + 1}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

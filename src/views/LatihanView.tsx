import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lightbulb,
  RotateCcw,
  Timer,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { CSSProperties, useCallback, useEffect, useMemo, useState } from 'react';
import { AtomMascot } from '../components/AtomMascot';
import { MathFormula } from '../components/MathFormula';
import { SubjectIcon } from '../components/SubjectIcon';
import { useContent } from '../context/ContentContext';
import { SUBJECT_STYLES } from '../data';
import { Question, SubjectId, UserProgress } from '../types';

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
  // For 'bebas' mode: staged pick before pressing PERIKSA
  const [pendingPick, setPendingPick] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [examDuration, setExamDuration] = useState(0);
  const [recordedExam, setRecordedExam] = useState(false);

  useEffect(() => {
    setSubject(initialSubject);
  }, [initialSubject]);

  // Reset staged pick when switching questions
  useEffect(() => {
    setPendingPick(null);
  }, [currentIdx]);

  const pool = useMemo(() => questionsBySubject[subject] ?? [], [questionsBySubject, subject]);
  const style = SUBJECT_STYLES[subject];

  const finishExam = useCallback(() => {
    setStage('summary');
  }, []);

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
    const totalSec = chosen.length * 60;
    setSessionQuestions(chosen);
    setCurrentIdx(0);
    setAnswers({});
    setPendingPick(null);
    setSecondsLeft(totalSec);
    setExamDuration(totalSec);
    setRecordedExam(false);
    setStage('playing');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectOption = (question: Question, optIdx: number) => {
    if (mode === 'bebas') {
      if (answers[question.id] !== undefined) return;
      setPendingPick(optIdx);
    } else {
      setAnswers((prev) => ({ ...prev, [question.id]: optIdx }));
    }
  };

  const handleCheckAnswer = (question: Question) => {
    if (pendingPick === null || answers[question.id] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [question.id]: pendingPick }));
    onRecordAnswer(pendingPick === question.correctIndex);
    setPendingPick(null);
  };

  // ====== SETUP SCREEN ======
  if (stage === 'setup') {
    return (
      <div className="space-y-6 animate-page-enter">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
            Latihan Soal
          </h1>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
            Pilih mata pelajaran dan mode belajar. Setiap soal dilengkapi pembahasan yang jelas.
          </p>
        </div>

        {/* 1. Subject cards */}
        <section className="space-y-3">
          <h2 className="font-display text-base font-black text-slate-800 dark:text-slate-200">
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
                  className={`p-4 rounded-[20px] border-2 text-left ${
                    active
                      ? `${s.bgSolid} text-white border-black/15 chunky-btn ${s.lipClass}`
                      : 'chunky-surface-btn'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center ${
                        active ? 'bg-white/22 text-white' : `${s.bgSoft} ${s.text}`
                      }`}
                    >
                      <SubjectIcon subjectId={subj.id} className="w-6 h-6" />
                    </span>
                    <span
                      className={`font-display text-xs font-black tabular-nums ${
                        active ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {count} soal
                    </span>
                  </div>
                  <div className="mt-3.5 font-display text-lg font-black">{subj.name}</div>
                  <div
                    className={`mt-1 text-xs font-bold tabular-nums ${
                      active ? 'text-white/85' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {best
                      ? `Skor terbaik: ${best.score} (${best.correct}/${best.total})`
                      : 'Belum ada skor ujian'}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Mode selection */}
        <section className="space-y-3">
          <h2 className="font-display text-base font-black text-slate-800 dark:text-slate-200">
            2. Pilih Mode
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setMode('bebas')}
              className={`p-4 sm:p-5 rounded-[20px] border-2 text-left ${
                mode === 'bebas'
                  ? 'bg-emerald-600 text-white border-emerald-700 chunky-btn lip-green'
                  : 'chunky-surface-btn'
              }`}
            >
              <div className="font-display text-lg font-black">Latihan Bebas</div>
              <p
                className={`mt-1 text-xs sm:text-sm font-medium leading-relaxed ${
                  mode === 'bebas' ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Tanpa timer. Pilih jawaban lalu ketuk Periksa untuk langsung lihat benar/salah dan pembahasan.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setMode('ujian')}
              className={`p-4 sm:p-5 rounded-[20px] border-2 text-left ${
                mode === 'ujian'
                  ? 'bg-amber-400 text-amber-950 border-amber-500 chunky-btn lip-amber'
                  : 'chunky-surface-btn'
              }`}
            >
              <div className="flex items-center gap-2 font-display text-lg font-black">
                <Timer className="w-5 h-5" strokeWidth={2.5} aria-hidden="true" />
                Mode Ujian
              </div>
              <p
                className={`mt-1 text-xs sm:text-sm font-medium leading-relaxed ${
                  mode === 'ujian' ? 'text-amber-950/85' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                Hitung mundur 1 menit per soal. Skor akhir dan review lengkap muncul setelah selesai.
              </p>
            </button>
          </div>
        </section>

        {/* 3. Exam question count */}
        {mode === 'ujian' && (
          <section className="space-y-2.5">
            <h2 className="font-display text-base font-black text-slate-800 dark:text-slate-200">
              3. Jumlah Soal Ujian
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {[5, 10, 15, pool.length]
                .filter((v, i, a) => v <= pool.length && a.indexOf(v) === i)
                .map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setExamCount(num)}
                    className={`min-h-[46px] px-4 rounded-2xl border-2 font-display text-sm font-black tabular-nums ${
                      examCount === num
                        ? `${style.bgSolid} text-white border-black/15 chunky-btn ${style.lipClass}`
                        : 'chunky-surface-btn'
                    }`}
                  >
                    {num} soal ({num} mnt)
                  </button>
                ))}
            </div>
          </section>
        )}

        <div className="pt-2">
          <button
            type="button"
            onClick={startSession}
            className={`w-full sm:w-auto min-h-[54px] px-8 rounded-2xl border-2 border-black/15 font-display text-base font-black text-white inline-flex items-center justify-center gap-2 chunky-btn ${style.bgSolid} ${style.lipClass}`}
          >
            Mulai {mode === 'bebas' ? 'Latihan' : 'Ujian'} {subjectMap[subject].name}
            <ArrowRight className="w-5 h-5" strokeWidth={2.6} />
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
      <div className="space-y-6 animate-page-enter">
        <div className="chunky-card p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <AtomMascot
              mood={score >= 70 ? 'celebrate' : score >= 50 ? 'happy' : 'thinking'}
              subjectId={subject}
              size={88}
              className="mx-auto sm:mx-0"
            />
            <div className="flex-1 text-center sm:text-left">
              <div className="text-xs font-extrabold text-slate-500 dark:text-slate-400">
                Hasil {mode === 'ujian' ? 'Ujian' : 'Latihan'} ·{' '}
                <span className={style.text}>{subjectMap[subject].name}</span>
              </div>
              <h1 className="mt-1 font-display text-4xl sm:text-5xl font-black tabular-nums text-slate-900 dark:text-slate-100">
                Skor {score}
              </h1>
              <p className="mt-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 leading-relaxed">
                {score >= 80
                  ? 'Mantap sekali! Pemahamanmu di mapel ini sudah kuat.'
                  : score >= 60
                    ? 'Lumayan bagus! Cek pembahasan soal yang masih keliru di bawah ini.'
                    : 'Nggak apa-apa, ini buat belajar. Baca ulang babnya lalu coba lagi yuk!'}
              </p>
            </div>
            <span className="hidden sm:flex w-16 h-16 rounded-2xl bg-amber-400 text-amber-950 border-2 border-amber-500 items-center justify-center shrink-0 shadow-[0_4px_0_#d97706]">
              <Trophy className="w-8 h-8" strokeWidth={2.5} aria-hidden="true" />
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-4 border-t-2 border-slate-100 dark:border-[#253842]">
            <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-200 dark:border-emerald-700/60 p-3 text-center">
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Benar</div>
              <div className="mt-0.5 font-display text-xl font-black tabular-nums text-emerald-800 dark:text-emerald-200">
                {correctCount}/{total}
              </div>
            </div>
            <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/40 border-2 border-rose-200 dark:border-rose-700/60 p-3 text-center">
              <div className="text-xs font-bold text-rose-700 dark:text-rose-300">Salah</div>
              <div className="mt-0.5 font-display text-xl font-black tabular-nums text-rose-800 dark:text-rose-200">
                {total - correctCount}
                {unanswered > 0 && (
                  <span className="block text-[10px] font-bold">({unanswered} kosong)</span>
                )}
              </div>
            </div>
            <div className="rounded-2xl bg-slate-50 dark:bg-[#131F24] border-2 border-slate-200 dark:border-[#2C424E] p-3 text-center">
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {mode === 'ujian' ? 'Waktu' : 'Status'}
              </div>
              <div className="mt-0.5 font-display text-xl font-black tabular-nums text-slate-900 dark:text-slate-100">
                {mode === 'ujian' ? formatTimer(elapsedSec) : 'Beres'}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={startSession}
              className={`flex-1 min-h-[50px] px-5 rounded-2xl border-2 border-black/15 font-display text-sm sm:text-base font-black text-white inline-flex items-center justify-center gap-2 chunky-btn ${style.bgSolid} ${style.lipClass}`}
            >
              <RotateCcw className="w-5 h-5" strokeWidth={2.5} />
              Ulangi sesi baru
            </button>
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="chunky-surface-btn flex-1 min-h-[50px] px-5 font-display text-sm sm:text-base font-extrabold"
            >
              Ganti mapel atau mode
            </button>
          </div>
        </div>

        {/* Review */}
        <section className="space-y-3.5">
          <h2 className="font-display text-xl font-black tracking-tight text-slate-900 dark:text-slate-100">
            Review Jawaban &amp; Pembahasan
          </h2>
          <div className="space-y-3.5">
            {sessionQuestions.map((q, idx) => {
              const userPick = answers[q.id];
              const isCorrect = userPick === q.correctIndex;
              const ch = chapterMap[q.chapterId];
              return (
                <div key={q.id} className="chunky-card p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                      Soal {idx + 1} · {ch?.title ?? q.chapterId}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-extrabold ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-rose-700 dark:text-rose-400'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" /> Benar
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" />{' '}
                          {userPick === undefined ? 'Tidak dijawab' : 'Kurang tepat'}
                        </>
                      )}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                    {q.question}
                  </p>
                  {q.formulaLatex && (
                    <div className="px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-[#131F24] border-2 border-slate-200 dark:border-[#2C424E] overflow-x-auto">
                      <MathFormula latex={q.formulaLatex} />
                    </div>
                  )}
                  <div className="text-xs sm:text-sm space-y-1 font-semibold">
                    {userPick !== undefined && !isCorrect && (
                      <p className="text-rose-700 dark:text-rose-400">
                        Jawabanmu: <span className="font-extrabold">{q.options[userPick]}</span>
                      </p>
                    )}
                    <p className="text-emerald-700 dark:text-emerald-400">
                      Kunci jawaban: <span className="font-extrabold">{q.options[q.correctIndex]}</span>
                    </p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 dark:bg-[#131F24] border-2 border-slate-200 dark:border-[#2C424E] p-3 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
                    {q.explanation}
                  </div>
                  {ch && (
                    <button
                      type="button"
                      onClick={() => onOpenChapter(ch.id)}
                      className={`text-xs font-extrabold hover:underline ${style.text}`}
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

  // ====== PLAYING SCREEN (Quiz Game UI) ======
  const currentQ = sessionQuestions[currentIdx];
  const checkedOpt = answers[currentQ.id];
  const isChecked = mode === 'bebas' && checkedOpt !== undefined;
  const isCorrectChecked = isChecked && checkedOpt === currentQ.correctIndex;
  const activeSelection = mode === 'bebas' ? (isChecked ? checkedOpt : pendingPick) : checkedOpt;
  const answeredCount = Object.keys(answers).length;
  const isLast = currentIdx === sessionQuestions.length - 1;
  const ch = chapterMap[currentQ.chapterId];
  const optionLabels = ['A', 'B', 'C', 'D'];
  const lowTime = mode === 'ujian' && secondsLeft <= 60;
  const progressPct = ((currentIdx + (isChecked ? 1 : 0.35)) / sessionQuestions.length) * 100;

  return (
    <div className="space-y-4 sm:space-y-5 pb-28 sm:pb-6 animate-page-enter">
      {/* Top game bar: Exit X + thick rounded progress bar + timer */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setStage('setup')}
          aria-label="Keluar dari sesi"
          className="min-h-[44px] min-w-[44px] rounded-2xl flex items-center justify-center chunky-surface-btn shrink-0"
        >
          <X className="w-5 h-5" strokeWidth={2.7} />
        </button>

        {/* Thick rounded game progress bar with subtle top highlight */}
        <div
          className="flex-1 h-4 rounded-full bg-slate-200 dark:bg-[#253842] overflow-hidden p-0.5 border border-slate-300/60 dark:border-transparent"
          role="progressbar"
          aria-valuenow={currentIdx + 1}
          aria-valuemin={1}
          aria-valuemax={sessionQuestions.length}
        >
          <div
            className={`relative h-full rounded-full transition-all duration-300 ${style.bar}`}
            style={{ width: `${Math.max(8, Math.min(100, progressPct))}%` }}
          >
            <span className="absolute top-0.5 left-2 right-2 h-1 rounded-full bg-white/35" aria-hidden="true" />
          </div>
        </div>

        {mode === 'ujian' ? (
          <span
            className={`inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm font-bold px-3 py-2 rounded-2xl border-2 shrink-0 tabular-nums ${
              lowTime
                ? 'bg-rose-100 text-rose-800 border-rose-400 dark:bg-rose-950/60 dark:text-rose-200'
                : 'bg-white text-slate-800 border-slate-200 dark:bg-[#1B2B33] dark:text-slate-100 dark:border-[#2C424E]'
            }`}
          >
            <Clock className="w-4 h-4" strokeWidth={2.4} aria-hidden="true" />
            {formatTimer(secondsLeft)}
          </span>
        ) : (
          <span className="font-display text-sm font-black tabular-nums text-slate-600 dark:text-slate-300 shrink-0">
            {currentIdx + 1}/{sessionQuestions.length}
          </span>
        )}
      </div>

      {/* Question Card */}
      <div key={currentQ.id} className="chunky-card p-4 sm:p-6 space-y-5 animate-page-enter">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-extrabold text-slate-500 dark:text-slate-400">
          <span className={style.text}>{subjectMap[subject].name}</span>
          <span aria-hidden="true">·</span>
          <span>{ch?.title}</span>
          <span aria-hidden="true">·</span>
          <span>{currentQ.difficulty}</span>
        </div>

        <div className="space-y-3">
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
            {currentQ.question}
          </h2>
          {currentQ.formulaLatex && (
            <div className="px-4 py-3.5 rounded-2xl bg-slate-50 dark:bg-[#131F24] border-2 border-slate-200 dark:border-[#2C424E] overflow-x-auto">
              <MathFormula latex={currentQ.formulaLatex} display />
            </div>
          )}
        </div>

        {/* Chunky A-D option cards */}
        <div className="space-y-3">
          {currentQ.options.map((opt, idx) => {
            const isPicked = activeSelection === idx;
            const isCorrect = idx === currentQ.correctIndex;

            let cls =
              'bg-white dark:bg-[#1B2B33] border-slate-200 dark:border-[#2C424E] text-slate-800 dark:text-slate-100 shadow-[0_4px_0_#cbd5e1] dark:shadow-[0_4px_0_#0e191e] hover:bg-slate-50 dark:hover:bg-[#22353f]';
            let badgeCls =
              'bg-slate-100 dark:bg-[#131F24] text-slate-700 dark:text-slate-300 border-2 border-slate-200 dark:border-[#2C424E]';
            let selectedShadow: CSSProperties | undefined;

            if (isChecked) {
              if (isCorrect) {
                cls =
                  'bg-emerald-100 dark:bg-emerald-950/60 border-emerald-500 text-emerald-950 dark:text-emerald-100 shadow-[0_4px_0_#16a34a]';
                badgeCls = 'bg-emerald-600 text-white border-2 border-emerald-700';
              } else if (isPicked && !isCorrect) {
                cls =
                  'bg-rose-100 dark:bg-rose-950/60 border-rose-500 text-rose-950 dark:text-rose-100 shadow-[0_4px_0_#dc2626]';
                badgeCls = 'bg-rose-600 text-white border-2 border-rose-700';
              } else {
                cls =
                  'bg-slate-50 dark:bg-[#131F24] border-slate-200 dark:border-[#253842] text-slate-400 dark:text-slate-500 shadow-[0_2px_0_#e2e8f0] dark:shadow-[0_2px_0_#0e191e]';
                badgeCls =
                  'bg-slate-100 dark:bg-[#1B2B33] text-slate-400 dark:text-slate-500 border-2 border-slate-200 dark:border-[#253842]';
              }
            } else if (isPicked) {
              cls = `${style.bgTint} ${style.borderStrong} text-slate-900 dark:text-white`;
              badgeCls = `${style.bgSolid} text-white border-2 border-black/15`;
              selectedShadow = { boxShadow: `0 4px 0 ${style.hexMain}` };
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(currentQ, idx)}
                disabled={isChecked}
                style={selectedShadow}
                className={`w-full min-h-[58px] px-3.5 sm:px-4 py-3 rounded-2xl border-2 text-left flex items-center gap-3 chunky-press ${cls}`}
              >
                <span
                  className={`w-9 h-9 rounded-xl font-display text-sm font-black flex items-center justify-center shrink-0 transition-colors ${badgeCls}`}
                >
                  {optionLabels[idx]}
                </span>
                <span className="text-sm sm:text-[15px] font-bold flex-1 leading-snug">{opt}</span>
                {isChecked && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" strokeWidth={2.6} aria-label="Jawaban benar" />
                )}
                {isChecked && isPicked && !isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" strokeWidth={2.6} aria-label="Jawaban salah" />
                )}
                {mode === 'ujian' && isPicked && (
                  <CheckCircle2 className={`w-5 h-5 shrink-0 ${style.text}`} strokeWidth={2.6} aria-label="Dipilih" />
                )}
              </button>
            );
          })}
        </div>

        {/* Action row inside card for Ujian mode */}
        {mode === 'ujian' && (
          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-2.5 pt-3 border-t-2 border-slate-100 dark:border-[#253842]">
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              disabled={currentIdx === 0}
              className="chunky-surface-btn min-h-[48px] px-4 text-sm font-extrabold disabled:opacity-40 inline-flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2.5} />
              Sebelumnya
            </button>

            {!isLast ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(sessionQuestions.length - 1, i + 1))}
                className={`min-h-[48px] px-6 rounded-2xl border-2 border-black/15 font-display text-sm font-black text-white inline-flex items-center justify-center gap-2 chunky-btn ${style.bgSolid} ${style.lipClass}`}
              >
                Soal berikutnya
                <ArrowRight className="w-4 h-4" strokeWidth={2.6} />
              </button>
            ) : (
              <button
                type="button"
                onClick={finishExam}
                className="min-h-[48px] px-6 rounded-2xl border-2 border-emerald-700 font-display text-sm font-black bg-emerald-600 text-white inline-flex items-center justify-center gap-2 chunky-btn lip-green"
              >
                Selesai &amp; lihat skor
                <ArrowRight className="w-4 h-4" strokeWidth={2.6} />
              </button>
            )}
          </div>
        )}

        {/* Inline action bar for Latihan Bebas before checking */}
        {mode === 'bebas' && !isChecked && (
          <div className="flex items-center gap-3 pt-2 border-t-2 border-slate-100 dark:border-[#253842]">
            {currentIdx > 0 && (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                aria-label="Soal sebelumnya"
                className="chunky-surface-btn min-h-[52px] min-w-[52px] flex items-center justify-center shrink-0"
              >
                <ArrowLeft className="w-5 h-5" strokeWidth={2.5} />
              </button>
            )}
            <button
              type="button"
              disabled={pendingPick === null}
              onClick={() => handleCheckAnswer(currentQ)}
              className={`flex-1 min-h-[52px] px-6 rounded-2xl border-2 font-display text-base font-black tracking-wide transition-all ${
                pendingPick === null
                  ? 'bg-slate-200 dark:bg-[#253842] border-slate-300 dark:border-[#2C424E] text-slate-400 dark:text-slate-500 cursor-not-allowed'
                  : 'bg-emerald-600 text-white border-emerald-700 chunky-btn lip-green'
              }`}
            >
              PERIKSA
            </button>
          </div>
        )}
      </div>

      {/* Sliding Bottom Feedback Banner for Latihan Bebas */}
      {mode === 'bebas' && isChecked && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-[70px] lg:bottom-0 left-0 right-0 lg:left-[248px] z-35 border-t-2 px-4 sm:px-6 py-4 sm:py-5 animate-banner-up ${
            isCorrectChecked
              ? 'bg-emerald-100 dark:bg-[#143D28] border-emerald-400 dark:border-emerald-600 text-emerald-950 dark:text-emerald-100'
              : 'bg-rose-100 dark:bg-[#4C1D24] border-rose-400 dark:border-rose-600 text-rose-950 dark:text-rose-100'
          }`}
        >
          <div className="max-w-[820px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
            <div className="flex items-start gap-3 min-w-0">
              <span
                className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 text-white ${
                  isCorrectChecked ? 'bg-emerald-600' : 'bg-rose-600'
                }`}
              >
                {isCorrectChecked ? (
                  <CheckCircle2 className="w-6 h-6" strokeWidth={2.8} />
                ) : (
                  <XCircle className="w-6 h-6" strokeWidth={2.8} />
                )}
              </span>
              <div className="min-w-0 space-y-1">
                <div className="font-display text-lg font-black leading-tight">
                  {isCorrectChecked
                    ? 'Mantap! Jawabanmu benar.'
                    : `Jawaban benar: ${optionLabels[currentQ.correctIndex]}. ${currentQ.options[currentQ.correctIndex]}`}
                </div>
                <p className="text-xs sm:text-sm font-medium leading-relaxed opacity-90 flex items-start gap-1.5">
                  <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 opacity-80" aria-hidden="true" />
                  <span>{currentQ.explanation}</span>
                </p>
              </div>
            </div>

            {!isLast ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(sessionQuestions.length - 1, i + 1))}
                className={`min-h-[50px] px-7 rounded-2xl border-2 font-display text-base font-black text-white shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-2 chunky-btn ${
                  isCorrectChecked
                    ? 'bg-emerald-600 border-emerald-700 lip-green'
                    : 'bg-rose-600 border-rose-700 lip-red'
                }`}
              >
                LANJUT
                <ArrowRight className="w-5 h-5" strokeWidth={2.8} />
              </button>
            ) : (
              <button
                type="button"
                onClick={finishExam}
                className={`min-h-[50px] px-7 rounded-2xl border-2 font-display text-base font-black text-white shrink-0 whitespace-nowrap inline-flex items-center justify-center gap-2 chunky-btn ${
                  isCorrectChecked
                    ? 'bg-emerald-600 border-emerald-700 lip-green'
                    : 'bg-rose-600 border-rose-700 lip-red'
                }`}
              >
                LIHAT SKOR
                <Trophy className="w-5 h-5" strokeWidth={2.5} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Quick Question Number Navigator */}
      <div className="chunky-card p-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-extrabold text-slate-500 dark:text-slate-400 tabular-nums">
          <span>Navigasi soal</span>
          <span>
            {answeredCount} dari {sessionQuestions.length} terjawab
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {sessionQuestions.map((q, idx) => {
            const ans = answers[q.id];
            let chipClass =
              'bg-slate-100 text-slate-700 dark:bg-[#131F24] dark:text-slate-300 border-slate-200 dark:border-[#2C424E]';
            if (idx === currentIdx) {
              chipClass = `${style.bgSolid} text-white border-black/20`;
            } else if (ans !== undefined) {
              if (mode === 'bebas') {
                chipClass =
                  ans === q.correctIndex
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-800 border-rose-400 dark:bg-rose-950/60 dark:text-rose-300';
              } else {
                chipClass = `${style.bgTint} ${style.text} ${style.border}`;
              }
            }
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`w-10 h-10 rounded-xl border-2 font-display text-xs font-black tabular-nums chunky-press ${chipClass}`}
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

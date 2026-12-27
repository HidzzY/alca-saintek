import {
  ArrowLeftRight,
  Atom,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Flame,
  Grid3X3,
  Layers,
  Lightbulb,
  Play,
  Ruler,
  Scale,
  Search,
  Trophy,
} from 'lucide-react';
import { MascotBubble, MascotMood } from '../components/AtomMascot';
import { SubjectIcon } from '../components/SubjectIcon';
import { useContent } from '../context/ContentContext';
import { SUBJECT_STYLES } from '../data';
import { SubjectId, ToolTab, UserProgress } from '../types';

interface HomeViewProps {
  activeSubject: SubjectId;
  onChangeSubject: (subjectId: SubjectId) => void;
  progress: UserProgress;
  activeStreak: number;
  onSelectSubject: (subjectId: SubjectId) => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenLatihan: (subjectId?: SubjectId) => void;
  onOpenTool: (tool: ToolTab) => void;
  onOpenSearch: () => void;
}

const CHAPTER_ICONS = [BookOpen, Compass, Lightbulb, Layers, Ruler, Atom, Scale];

/**
 * Alternates wave side: left / right / left / right for crisp winding trail on mobile 320px+ and desktop.
 * All chapter nodes remain fully unlocked and clickable anytime.
 */
function getSideForIndex(idx: number): 'center' | 'left' | 'right' {
  if (idx === 0) return 'center';
  return idx % 2 === 1 ? 'left' : 'right';
}

export function HomeView({
  activeSubject,
  onChangeSubject,
  progress,
  activeStreak,
  onSelectSubject,
  onOpenChapter,
  onOpenLatihan,
  onOpenTool,
  onOpenSearch,
}: HomeViewProps) {
  const { subjects, subjectMap, chaptersBySubject, questionsBySubject, allChapters } = useContent();

  const chapters = chaptersBySubject[activeSubject] ?? [];
  const currentSubject = subjectMap[activeSubject];
  const style = SUBJECT_STYLES[activeSubject];
  const questionCount = (questionsBySubject[activeSubject] ?? []).length;
  const bestScore = progress.bestScores[activeSubject];

  const totalChaptersAll = allChapters.length;
  const completedTotalAll = progress.completedChapters.filter((id) =>
    allChapters.some((ch) => ch.id === id)
  ).length;

  const doneInSubject = chapters.filter((c) => progress.completedChapters.includes(c.id)).length;
  const subjectPercent =
    chapters.length > 0 ? Math.round((doneInSubject / chapters.length) * 100) : 0;

  // Target = first unfinished chapter in this subject (if all done, null)
  const targetChapter =
    chapters.find((c) => !progress.completedChapters.includes(c.id)) ?? null;

  // Resume chapter priority: last opened if exists, else targetChapter, else first chapter
  const lastOpened =
    (progress.lastOpenedChapterId &&
      allChapters.find((c) => c.id === progress.lastOpenedChapterId)) ||
    null;
  const unitCtaChapter = targetChapter ?? lastOpened ?? chapters[0] ?? null;

  // Dynamic mascot message & mood based on progress
  let mascotMood: MascotMood = 'happy';
  let mascotText = 'Pilih bab mana saja yang mau kamu pelajari. Tidak ada yang dikunci!';
  let mascotSub = `Siap menaklukkan ${currentSubject.name}?`;

  if (chapters.length > 0 && doneInSubject === chapters.length) {
    mascotMood = 'celebrate';
    mascotText = `Hebat! Semua ${chapters.length} bab ${currentSubject.name} sudah selesai!`;
    mascotSub = bestScore
      ? `Skor ujian terbaikmu: ${bestScore.score}. Mau pecahkan lagi?`
      : 'Saatnya uji pemahamanmu di node trofi!';
  } else if (activeStreak >= 3) {
    mascotMood = 'excited';
    mascotText = `Streak ${activeStreak} hari berturut-turut! Pertahankan ritme belajarmu.`;
    mascotSub = targetChapter
      ? `Target berikutnya: Bab ${targetChapter.order}.`
      : 'Lanjut latihan biar makin mantap.';
  } else if (doneInSubject > 0 && targetChapter) {
    mascotMood = 'happy';
    mascotText = `Mantap, ${doneInSubject} dari ${chapters.length} bab ${currentSubject.name} beres!`;
    mascotSub = `Yuk gas ke Bab ${targetChapter.order}: ${targetChapter.title}.`;
  } else if (lastOpened) {
    mascotMood = 'happy';
    mascotText = `Selamat datang lagi! Bab terakhirmu siap dilanjutkan kapan saja.`;
    mascotSub = `${lastOpened.title}`;
  }

  // Quick tool shortcuts
  const quickTools = [
    {
      label: 'Kalkulator',
      sub: 'sin, cos, log, akar',
      icon: Calculator,
      tint: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
      action: () => onOpenTool('kalkulator'),
    },
    {
      label: 'Konverter',
      sub: 'Panjang, massa, suhu',
      icon: ArrowLeftRight,
      tint: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300',
      action: () => onOpenTool('konverter'),
    },
    {
      label: 'Tabel Periodik',
      sub: 'Unsur umum',
      icon: Grid3X3,
      tint: 'bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-300',
      action: () => onOpenTool('periodik'),
    },
    {
      label: 'Cari Rumus',
      sub: 'Bab, rumus, unsur',
      icon: Search,
      tint: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300',
      action: onOpenSearch,
    },
  ];

  // Compact stats bar reused in mobile top & desktop side panel
  const statsStrip = (
    <div className="grid grid-cols-3 gap-2">
      <div className="chunky-card px-2.5 py-2.5 flex items-center justify-center gap-1.5 min-w-0">
        <Flame className="w-5 h-5 text-orange-500 shrink-0" strokeWidth={2.5} aria-hidden="true" />
        <div className="min-w-0 leading-none">
          <div className="font-display text-base sm:text-lg font-black tabular-nums text-slate-900 dark:text-slate-100">
            {activeStreak}
          </div>
          <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 truncate mt-0.5">
            Streak
          </div>
        </div>
      </div>

      <div className="chunky-card px-2.5 py-2.5 flex items-center justify-center gap-1.5 min-w-0">
        <ClipboardCheck className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" strokeWidth={2.4} aria-hidden="true" />
        <div className="min-w-0 leading-none">
          <div className="font-display text-base sm:text-lg font-black tabular-nums text-slate-900 dark:text-slate-100">
            {progress.totalQuestionsAnswered}
          </div>
          <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 truncate mt-0.5">
            Soal
          </div>
        </div>
      </div>

      <div className="chunky-card px-2.5 py-2.5 flex items-center justify-center gap-1.5 min-w-0">
        <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 shrink-0" strokeWidth={2.4} aria-hidden="true" />
        <div className="min-w-0 leading-none">
          <div className="font-display text-base sm:text-lg font-black tabular-nums text-slate-900 dark:text-slate-100">
            {completedTotalAll}
            <span className="text-xs font-bold text-slate-400">/{totalChaptersAll}</span>
          </div>
          <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 truncate mt-0.5">
            Selesai
          </div>
        </div>
      </div>
    </div>
  );

  // Compute SVG path connector coordinates inside a 320-unit wide virtual SVG centered in the path container
  const getNodeX = (side: 'center' | 'left' | 'right') => {
    if (side === 'left') return 56;
    if (side === 'right') return 264;
    return 160;
  };
  const ROW_STEP = 140;
  const NODE_CENTER_Y = 70;
  const totalNodes = chapters.length + 1; // +1 for trophy node
  const svgHeight = totalNodes * ROW_STEP;
  const pathSegments: string[] = [];

  for (let i = 0; i < totalNodes - 1; i++) {
    const sideA = i < chapters.length ? getSideForIndex(i) : 'center';
    const sideB = i + 1 < chapters.length ? getSideForIndex(i + 1) : 'center';
    const x1 = getNodeX(sideA);
    const y1 = i * ROW_STEP + NODE_CENTER_Y;
    const x2 = getNodeX(sideB);
    const y2 = (i + 1) * ROW_STEP + NODE_CENTER_Y;
    const midY = (y1 + y2) / 2;
    pathSegments.push(`M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`);
  }

  return (
    <div className="space-y-5 lg:space-y-0 lg:grid lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-7 lg:items-start">
      {/* Main Adventure Column */}
      <div className="space-y-5 min-w-0 max-w-[560px] mx-auto w-full">
        {/* Top Game Stats Bar (mobile & tablet; desktop shows in right panel) */}
        <section className="lg:hidden" aria-label="Statistik belajarmu">
          {statsStrip}
        </section>

        {/* Big Bold Subject Selector Chips */}
        <section aria-label="Pilih jalur mata pelajaran" className="grid grid-cols-3 gap-2 sm:gap-3">
          {subjects.map((subj) => {
            const s = SUBJECT_STYLES[subj.id];
            const chs = chaptersBySubject[subj.id] ?? [];
            const done = chs.filter((c) => progress.completedChapters.includes(c.id)).length;
            const pct = chs.length > 0 ? Math.round((done / chs.length) * 100) : 0;
            const active = subj.id === activeSubject;

            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => onChangeSubject(subj.id)}
                aria-pressed={active}
                className={`rounded-2xl p-2.5 sm:p-3.5 text-left border-2 flex flex-col gap-2 min-w-0 ${
                  active
                    ? `${s.bgSolid} text-white border-black/15 chunky-btn ${s.lipClass}`
                    : `${s.bgTint} ${s.text} ${s.border} chunky-press shadow-[0_3px_0_rgba(15,23,42,0.12)] dark:shadow-[0_3px_0_#0e191e]`
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                      active ? 'bg-white/22 text-white' : 'bg-white/90 dark:bg-[#1B2B33]'
                    }`}
                  >
                    <SubjectIcon subjectId={subj.id} className="w-[18px] h-[18px]" />
                  </span>
                  <span
                    className={`font-display text-xs sm:text-sm font-black tabular-nums ${
                      active ? 'text-white' : s.text
                    }`}
                  >
                    {pct}%
                  </span>
                </div>

                <div className="font-display text-[13px] sm:text-[15px] font-extrabold leading-tight truncate">
                  {subj.name}
                </div>

                <div
                  className={`h-2 rounded-full overflow-hidden ${
                    active ? 'bg-black/22' : 'bg-white/80 dark:bg-black/25'
                  }`}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      active ? 'bg-white' : s.bar
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </section>

        {/* Bold Unit Header Block */}
        <section
          className={`rounded-[22px] p-4 sm:p-5 border-2 border-black/12 ${style.bannerBg} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
          style={{ boxShadow: `0 5px 0 ${style.hexLip}` }}
        >
          <div className="space-y-1 min-w-0">
            <div className="text-xs font-extrabold uppercase tracking-wider text-white/85">
              Jalur {currentSubject.name} · {doneInSubject}/{chapters.length} bab
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-black leading-tight text-white">
              {currentSubject.tagline}
            </h1>
            <p className="text-xs font-semibold text-white/90">
              {questionCount} soal latihan · Semua bab bebas dibuka kapan saja
            </p>
          </div>

          {unitCtaChapter && (
            <button
              type="button"
              onClick={() => onOpenChapter(unitCtaChapter.id)}
              className="min-h-[46px] px-4 rounded-2xl bg-white text-slate-900 border-2 border-slate-200 font-display text-sm font-black inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap shadow-[0_4px_0_rgba(0,0,0,0.2)] chunky-press active:shadow-[0_1px_0_rgba(0,0,0,0.2)]"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              {lastOpened && lastOpened.id === unitCtaChapter.id ? 'Lanjut belajar' : `Buka Bab ${unitCtaChapter.order}`}
            </button>
          )}
        </section>

        {/* Original Atom Mascot speech bubble (mobile/tablet; desktop shows in side panel) */}
        <section className="lg:hidden">
          <MascotBubble
            mood={mascotMood}
            subjectId={activeSubject}
            message={mascotText}
            sublabel={mascotSub}
            size={64}
          />
        </section>

        {/* Winding Vertical Adventure Path */}
        <section
          aria-label={`Jalur bab ${currentSubject.name}`}
          className="relative pt-8 sm:pt-4 pb-2"
        >
          {/* Curved dashed SVG path behind nodes (exact center-to-center on sm+) */}
          <svg
            className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-4 w-[320px] pointer-events-none"
            height={svgHeight}
            viewBox={`0 0 320 ${svgHeight}`}
            fill="none"
            aria-hidden="true"
          >
            {pathSegments.map((d, idx) => (
              <path
                key={idx}
                d={d}
                stroke={style.hexMain}
                strokeOpacity="0.38"
                strokeWidth="5"
                strokeDasharray="10 10"
                strokeLinecap="round"
              />
            ))}
          </svg>

          {/* Compact mobile vertical connector line centered softly */}
          <div
            className="sm:hidden absolute left-1/2 -translate-x-1/2 top-20 bottom-24 w-0 border-l-[4px] border-dashed pointer-events-none opacity-30"
            style={{ borderColor: style.hexMain }}
            aria-hidden="true"
          />

          <ol className="relative space-y-5 sm:space-y-0">
            {chapters.map((chapter, idx) => {
              const isDone = progress.completedChapters.includes(chapter.id);
              const isTarget = targetChapter?.id === chapter.id;
              const side = getSideForIndex(idx);
              const NodeIcon = CHAPTER_ICONS[idx % CHAPTER_ICONS.length];

              // Node circle visual state
              const nodeBgClass = isDone || isTarget ? `${style.bgSolid} text-white border-2 border-white/30` : style.nodePale;
              const lipColor = isDone || isTarget ? style.hexLip : style.hexPaleLip;
              const nodeSizeClass = isTarget ? 'w-[76px] h-[76px]' : 'w-[66px] h-[66px]';

              const nodeElement = (
                <div className="relative shrink-0 flex items-center justify-center">
                  {/* Floating MULAI badge above target node */}
                  {isTarget && (
                    <div className="absolute -top-9 left-1/2 -translate-x-1/2 z-20 animate-float-bob pointer-events-none">
                      <div
                        className="relative bg-white dark:bg-[#1B2B33] border-2 border-slate-200 dark:border-[#2C424E] rounded-xl px-2.5 py-1 shadow-[0_3px_0_#cbd5e1] dark:shadow-[0_3px_0_#0e191e] font-display text-[11px] font-black tracking-wide whitespace-nowrap"
                        style={{ color: style.hexMain }}
                      >
                        MULAI
                        <span
                          className="absolute -bottom-[6px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white dark:bg-[#1B2B33] border-r-2 border-b-2 border-slate-200 dark:border-[#2C424E] rotate-45"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  )}

                  {/* Subtle pulsing ring behind target node */}
                  {isTarget && (
                    <span
                      className="absolute inset-0 rounded-full animate-target-pulse pointer-events-none"
                      style={{ backgroundColor: style.hexMain }}
                      aria-hidden="true"
                    />
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenChapter(chapter.id)}
                    aria-label={`Bab ${chapter.order}: ${chapter.title}${isDone ? ' (selesai)' : isTarget ? ' (target saat ini)' : ''}`}
                    className={`relative z-10 ${nodeSizeClass} rounded-full flex items-center justify-center chunky-node ${nodeBgClass}`}
                    style={{ ['--node-lip' as string]: lipColor }}
                  >
                    {isDone ? (
                      <Check className="w-8 h-8" strokeWidth={3.2} aria-hidden="true" />
                    ) : isTarget ? (
                      <Play className="w-7 h-7 fill-white translate-x-0.5" aria-hidden="true" />
                    ) : (
                      <NodeIcon className="w-7 h-7" strokeWidth={2.4} aria-hidden="true" />
                    )}
                  </button>
                </div>
              );

              const labelBlock = (align: 'left' | 'right' | 'center') => (
                <button
                  type="button"
                  onClick={() => onOpenChapter(chapter.id)}
                  className={`min-w-0 max-w-full rounded-2xl px-3.5 py-2.5 border-2 border-slate-200 dark:border-[#2C424E] bg-white dark:bg-[#1B2B33] shadow-[0_3px_0_#e2e8f0] dark:shadow-[0_3px_0_#0e191e] chunky-press hover:border-slate-300 dark:hover:border-slate-500 ${
                    align === 'right'
                      ? 'text-right'
                      : align === 'center'
                        ? 'text-center sm:text-left'
                        : 'text-left'
                  }`}
                >
                  <div className="text-[11px] font-extrabold tabular-nums" style={{ color: style.hexMain }}>
                    Bab {chapter.order}
                    {isDone ? ' · Selesai' : isTarget ? ' · Berikutnya' : ''}
                  </div>
                  <div className="font-display text-sm sm:text-[15px] font-extrabold text-slate-900 dark:text-slate-100 leading-snug">
                    {chapter.title}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                    {chapter.level} · {chapter.formulas.length} rumus
                  </div>
                </button>
              );

              return (
                <li
                  key={chapter.id}
                  className={`relative sm:h-[140px] flex items-center justify-center ${
                    isTarget ? 'pt-7 sm:pt-0' : ''
                  }`}
                >
                  {side === 'center' ? (
                    <>
                      <div className="w-full flex flex-col items-center gap-2.5 sm:block">
                        <div className="sm:absolute sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2">
                          {nodeElement}
                        </div>
                        <div className="max-w-[260px] w-full flex justify-center sm:justify-start sm:w-[210px] sm:absolute sm:left-[calc(50%+54px)] sm:top-1/2 sm:-translate-y-1/2">
                          {labelBlock('center')}
                        </div>
                      </div>
                    </>
                  ) : side === 'left' ? (
                    <div className="w-full flex items-center gap-3 pl-1 sm:block">
                      <div className="sm:absolute sm:left-[calc(50%-104px)] sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2">
                        {nodeElement}
                      </div>
                      <div className="flex-1 min-w-0 max-w-[250px] sm:max-w-none sm:w-[260px] sm:absolute sm:left-[calc(50%-48px)] sm:top-1/2 sm:-translate-y-1/2">
                        {labelBlock('left')}
                      </div>
                    </div>
                  ) : (
                    <div className="w-full flex items-center justify-end gap-3 pr-1 sm:block">
                      <div className="flex-1 min-w-0 max-w-[250px] flex justify-end sm:max-w-none sm:w-[260px] sm:absolute sm:right-[calc(50%-48px)] sm:top-1/2 sm:-translate-y-1/2">
                        {labelBlock('right')}
                      </div>
                      <div className="sm:absolute sm:left-[calc(50%+104px)] sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2">
                        {nodeElement}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}

            {/* Final Trophy Node: Practice / Exam */}
            <li className="relative pt-4 sm:pt-0 sm:h-[140px] flex flex-col items-center justify-center gap-2.5 sm:block">
              <button
                type="button"
                onClick={() => onOpenLatihan(activeSubject)}
                aria-label={`Ujian dan latihan ${currentSubject.name}`}
                className="sm:absolute sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 w-[78px] h-[78px] rounded-full bg-amber-400 text-amber-950 border-2 border-amber-300 flex items-center justify-center chunky-node"
                style={{ ['--node-lip' as string]: '#d97706' }}
              >
                <Trophy className="w-9 h-9" strokeWidth={2.5} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onOpenLatihan(activeSubject)}
                className="sm:absolute sm:left-[calc(50%+54px)] sm:top-1/2 sm:-translate-y-1/2 rounded-2xl px-4 py-2.5 border-2 border-amber-300 dark:border-amber-500/50 bg-amber-50 dark:bg-amber-950/40 text-center sm:text-left shadow-[0_3px_0_#fcd34d] dark:shadow-[0_3px_0_#78350f] chunky-press max-w-[260px] sm:w-[215px]"
              >
                <div className="text-[11px] font-extrabold text-amber-700 dark:text-amber-300">
                  Garis Akhir · {questionCount} soal
                </div>
                <div className="font-display text-sm sm:text-[15px] font-black text-slate-900 dark:text-slate-100 leading-snug">
                  Ujian &amp; Latihan {currentSubject.name}
                </div>
                {bestScore && (
                  <div className="text-[11px] font-bold text-amber-800 dark:text-amber-200 tabular-nums mt-0.5">
                    Skor terbaik: {bestScore.score}
                  </div>
                )}
              </button>
            </li>
          </ol>
        </section>

        {/* Link to full chapter list view */}
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => onSelectSubject(activeSubject)}
            className="min-h-[42px] px-4 rounded-xl text-xs sm:text-sm font-extrabold text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-[#1F323B] chunky-press inline-flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            Lihat semua bab dalam bentuk daftar
          </button>
        </div>

        {/* Chunky Quick Tools (mobile & tablet; desktop has them in side panel + compact bottom) */}
        <section className="space-y-3 pt-4 border-t-2 border-slate-200/80 dark:border-[#253842] lg:hidden">
          <h2 className="font-display text-base font-black text-slate-900 dark:text-slate-100">
            Alat Bantu Cepat
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {quickTools.map(({ label, sub, icon: Icon, tint, action }) => (
              <button
                key={label}
                type="button"
                onClick={action}
                className="chunky-surface-btn p-3.5 text-left flex flex-col gap-2 min-w-0"
              >
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${tint}`}>
                  <Icon className="w-5 h-5" strokeWidth={2.4} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100 truncate">
                    {label}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate">
                    {sub}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Desktop Right Playful Companion Panel */}
      <aside className="hidden lg:flex lg:flex-col gap-4 sticky top-6">
        {/* Game Stats */}
        <div className="space-y-2">
          <h2 className="font-display text-sm font-extrabold text-slate-600 dark:text-slate-300 px-1">
            Statistik Belajar
          </h2>
          {statsStrip}
        </div>

        {/* Original Atom Mascot */}
        <MascotBubble
          mood={mascotMood}
          subjectId={activeSubject}
          message={mascotText}
          sublabel={mascotSub}
          size={66}
        />

        {/* Subject best exam score mini card */}
        <div className="chunky-card p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-black text-slate-900 dark:text-slate-100">
              Skor Ujian Terbaik
            </span>
            <Trophy className="w-4 h-4 text-amber-500" strokeWidth={2.5} aria-hidden="true" />
          </div>
          <div className="space-y-2">
            {subjects.map((subj) => {
              const best = progress.bestScores[subj.id];
              const s = SUBJECT_STYLES[subj.id];
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => onOpenLatihan(subj.id)}
                  className="w-full flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 hover:bg-slate-100 dark:hover:bg-[#22353f] chunky-press text-left"
                >
                  <span className="flex items-center gap-2 text-xs font-extrabold text-slate-700 dark:text-slate-200">
                    <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${s.bgSoft} ${s.text}`}>
                      <SubjectIcon subjectId={subj.id} className="w-3.5 h-3.5" />
                    </span>
                    {subj.name}
                  </span>
                  <span className="font-mono text-xs font-bold tabular-nums text-slate-900 dark:text-white">
                    {best ? best.score : '—'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Tools Panel */}
        <div className="chunky-card p-4 space-y-2.5">
          <h2 className="font-display text-sm font-black text-slate-900 dark:text-slate-100">
            Alat Bantu Cepat
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {quickTools.map(({ label, icon: Icon, tint, action }) => (
              <button
                key={label}
                type="button"
                onClick={action}
                className="rounded-xl p-2.5 border-2 border-slate-200 dark:border-[#2C424E] bg-slate-50 dark:bg-[#131F24] hover:bg-white dark:hover:bg-[#22353f] chunky-press text-left flex flex-col gap-1.5"
              >
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center ${tint}`}>
                  <Icon className="w-4 h-4" strokeWidth={2.4} aria-hidden="true" />
                </span>
                <span className="font-display text-xs font-extrabold text-slate-800 dark:text-slate-100 truncate">
                  {label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

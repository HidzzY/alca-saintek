import { SubjectId } from '../types';

export type MascotMood = 'happy' | 'excited' | 'thinking' | 'celebrate';

interface AtomMascotProps {
  mood?: MascotMood;
  subjectId?: SubjectId;
  size?: number;
  className?: string;
}

const COLORS: Record<SubjectId, { core: string; coreShade: string; orbit: string; electron: string; cheek: string }> = {
  matematika: {
    core: '#3B82F6',
    coreShade: '#1D4ED8',
    orbit: '#60A5FA',
    electron: '#F59E0B',
    cheek: '#93C5FD',
  },
  fisika: {
    core: '#F97316',
    coreShade: '#C2410C',
    orbit: '#FB923C',
    electron: '#2563EB',
    cheek: '#FED7AA',
  },
  kimia: {
    core: '#22C55E',
    coreShade: '#15803D',
    orbit: '#4ADE80',
    electron: '#EA580C',
    cheek: '#BBF7D0',
  },
};

/**
 * Original SVG Atom Mascot for Alca Saintek.
 * Friendly nucleus with tilted electron orbits and orbiting electron dots.
 */
export function AtomMascot({
  mood = 'happy',
  subjectId = 'matematika',
  size = 76,
  className = '',
}: AtomMascotProps) {
  const c = COLORS[subjectId];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 select-none ${className}`}
      role="img"
      aria-label="Maskot Atom Alca Saintek"
    >
      {/* Back orbit ellipse 1 */}
      <g transform="rotate(-28 50 50)">
        <ellipse
          cx="50"
          cy="50"
          rx="42"
          ry="16"
          stroke={c.orbit}
          strokeWidth="3.5"
          strokeOpacity="0.85"
        />
        <circle cx="92" cy="50" r="6" fill={c.electron} stroke="#FFFFFF" strokeWidth="2" />
      </g>

      {/* Back orbit ellipse 2 */}
      <g transform="rotate(32 50 50)">
        <ellipse
          cx="50"
          cy="50"
          rx="42"
          ry="16"
          stroke={c.orbit}
          strokeWidth="3.5"
          strokeOpacity="0.7"
        />
        <circle cx="8" cy="50" r="5.5" fill={c.core} stroke="#FFFFFF" strokeWidth="2" />
      </g>

      {/* Celebrate accent orbit */}
      {mood === 'celebrate' && (
        <g className="animate-gentle-orbit">
          <circle cx="50" cy="10" r="4.5" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="50" cy="90" r="3.5" fill="#FACC15" stroke="#FFFFFF" strokeWidth="1.5" />
        </g>
      )}

      {/* Grounded bottom shadow disc for nucleus */}
      <circle cx="50" cy="53" r="24" fill={c.coreShade} />

      {/* Main nucleus body */}
      <circle cx="50" cy="49" r="24" fill={c.core} stroke="#FFFFFF" strokeWidth="2.5" />

      {/* Subtle top highlight arc */}
      <path
        d="M36 37C39.5 32.5 44.5 30 50 30"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />

      {/* Rosy cheeks */}
      <ellipse cx="38" cy="53" rx="3.8" ry="2.4" fill={c.cheek} fillOpacity="0.75" />
      <ellipse cx="62" cy="53" rx="3.8" ry="2.4" fill={c.cheek} fillOpacity="0.75" />

      {/* Eyes based on mood */}
      {mood === 'excited' || mood === 'celebrate' ? (
        <>
          <path
            d="M38 46.5C39.5 43.5 42.5 43.5 44 46.5"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M56 46.5C57.5 43.5 60.5 43.5 62 46.5"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      ) : mood === 'thinking' ? (
        <>
          <circle cx="42" cy="45" r="3.2" fill="#FFFFFF" />
          <circle cx="59" cy="44" r="3.2" fill="#FFFFFF" />
          <circle cx="43" cy="44.5" r="1.4" fill="#0F172A" />
          <circle cx="60" cy="43.5" r="1.4" fill="#0F172A" />
        </>
      ) : (
        <>
          <circle cx="41" cy="46" r="3.4" fill="#FFFFFF" />
          <circle cx="59" cy="46" r="3.4" fill="#FFFFFF" />
          <circle cx="41.8" cy="46" r="1.5" fill="#0F172A" />
          <circle cx="59.8" cy="46" r="1.5" fill="#0F172A" />
        </>
      )}

      {/* Mouth based on mood */}
      {mood === 'celebrate' || mood === 'excited' ? (
        <path
          d="M43 54C44.8 60.5 55.2 60.5 57 54Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      ) : mood === 'thinking' ? (
        <path
          d="M45.5 56.5H53.5"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M44 54.5C46 58.2 54 58.2 56 54.5"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

interface MascotBubbleProps {
  message: string;
  mood?: MascotMood;
  subjectId?: SubjectId;
  size?: number;
  sublabel?: string;
}

export function MascotBubble({
  message,
  mood = 'happy',
  subjectId = 'matematika',
  size = 68,
  sublabel,
}: MascotBubbleProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="shrink-0">
        <AtomMascot mood={mood} subjectId={subjectId} size={size} />
      </div>
      <div className="relative flex-1 min-w-0 bg-white dark:bg-[#1B2B33] border-2 border-slate-200 dark:border-[#2C424E] rounded-2xl px-4 py-3 shadow-[0_3px_0_#cbd5e1] dark:shadow-[0_3px_0_#0e191e]">
        {/* Speech pointer arrow */}
        <span
          className="absolute -left-[9px] top-1/2 -translate-y-1/2 w-4 h-4 bg-white dark:bg-[#1B2B33] border-l-2 border-b-2 border-slate-200 dark:border-[#2C424E] rotate-45 rounded-[2px]"
          aria-hidden="true"
        />
        <p className="relative text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 leading-snug">
          {message}
        </p>
        {sublabel && (
          <p className="relative mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
            {sublabel}
          </p>
        )}
      </div>
    </div>
  );
}

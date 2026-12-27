import { ArrowLeftRight, Calculator, Grid3X3, Sigma } from 'lucide-react';
import { ToolTab } from '../types';
import { FormulaSheet } from './tools/FormulaSheet';
import { MiniPeriodicTable } from './tools/MiniPeriodicTable';
import { ScientificCalculator } from './tools/ScientificCalculator';
import { UnitConverter } from './tools/UnitConverter';

interface AlatViewProps {
  activeTool: ToolTab;
  onChangeTool: (tool: ToolTab) => void;
  initialFormulaQuery: string;
  initialElementNumber: number | null;
  onOpenChapter: (chapterId: string) => void;
}

const TOOL_TABS: {
  id: ToolTab;
  label: string;
  icon: typeof Calculator;
  activeClass: string;
}[] = [
  {
    id: 'kalkulator',
    label: 'Kalkulator',
    icon: Calculator,
    activeClass: 'bg-[#2563EB] text-white border-[#1D4ED8] chunky-btn lip-blue',
  },
  {
    id: 'konverter',
    label: 'Konverter',
    icon: ArrowLeftRight,
    activeClass: 'bg-[#EA580C] text-white border-[#C2410C] chunky-btn lip-orange',
  },
  {
    id: 'periodik',
    label: 'Periodik',
    icon: Grid3X3,
    activeClass: 'bg-[#16A34A] text-white border-[#15803D] chunky-btn lip-green',
  },
  {
    id: 'rumus',
    label: 'Rumus Cepat',
    icon: Sigma,
    activeClass: 'bg-amber-400 text-amber-950 border-amber-500 chunky-btn lip-amber',
  },
];

export function AlatView({
  activeTool,
  onChangeTool,
  initialFormulaQuery,
  initialElementNumber,
  onOpenChapter,
}: AlatViewProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100">
          Alat Bantu Saintek
        </h1>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
          Alat hitung dan referensi cepat untuk menemani petualangan belajarmu.
        </p>
      </div>

      {/* Chunky tool selector tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="tablist" aria-label="Pilih alat bantu">
        {TOOL_TABS.map(({ id, label, icon: Icon, activeClass }) => {
          const active = id === activeTool;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeTool(id)}
              className={`min-h-[48px] px-3 rounded-2xl border-2 font-display text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${
                active ? activeClass : 'chunky-surface-btn'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      <div key={activeTool} className="animate-page-enter">
        {activeTool === 'kalkulator' && <ScientificCalculator />}
        {activeTool === 'konverter' && <UnitConverter />}
        {activeTool === 'periodik' && (
          <MiniPeriodicTable initialElementNumber={initialElementNumber} />
        )}
        {activeTool === 'rumus' && (
          <FormulaSheet initialQuery={initialFormulaQuery} onOpenChapter={onOpenChapter} />
        )}
      </div>
    </div>
  );
}

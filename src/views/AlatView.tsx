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

const TOOL_TABS: { id: ToolTab; label: string; icon: typeof Calculator }[] = [
  { id: 'kalkulator', label: 'Kalkulator', icon: Calculator },
  { id: 'konverter', label: 'Konverter', icon: ArrowLeftRight },
  { id: 'periodik', label: 'Periodik', icon: Grid3X3 },
  { id: 'rumus', label: 'Rumus Cepat', icon: Sigma },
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
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Alat Bantu Saintek
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Semua alat hitung dan contekan cepat yang sering dipakai waktu ngerjain PR atau latihan soal.
        </p>
      </div>

      {/* Tool selector tabs */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80"
        role="tablist"
        aria-label="Pilih alat bantu"
      >
        {TOOL_TABS.map(({ id, label, icon: Icon }) => {
          const active = id === activeTool;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChangeTool(id)}
              className={`min-h-[42px] px-2.5 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                active
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {activeTool === 'kalkulator' && <ScientificCalculator />}
      {activeTool === 'konverter' && <UnitConverter />}
      {activeTool === 'periodik' && <MiniPeriodicTable initialElementNumber={initialElementNumber} />}
      {activeTool === 'rumus' && (
        <FormulaSheet initialQuery={initialFormulaQuery} onOpenChapter={onOpenChapter} />
      )}
    </div>
  );
}

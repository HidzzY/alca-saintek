import { ArrowLeftRight } from 'lucide-react';
import { useMemo, useState } from 'react';

type CategoryId = 'panjang' | 'massa' | 'suhu' | 'kecepatan';

interface UnitDef {
  id: string;
  label: string;
  symbol: string;
  toBase: (v: number) => number;
  fromBase: (v: number) => number;
}

const CATEGORIES: { id: CategoryId; name: string; units: UnitDef[] }[] = [
  {
    id: 'panjang',
    name: 'Panjang',
    units: [
      { id: 'km', label: 'Kilometer', symbol: 'km', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      { id: 'm', label: 'Meter', symbol: 'm', toBase: (v) => v, fromBase: (v) => v },
      { id: 'cm', label: 'Sentimeter', symbol: 'cm', toBase: (v) => v / 100, fromBase: (v) => v * 100 },
      { id: 'mm', label: 'Milimeter', symbol: 'mm', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      { id: 'inch', label: 'Inci', symbol: 'in', toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 },
      { id: 'ft', label: 'Kaki (ft)', symbol: 'ft', toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
    ],
  },
  {
    id: 'massa',
    name: 'Massa',
    units: [
      { id: 'ton', label: 'Ton', symbol: 't', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      { id: 'kg', label: 'Kilogram', symbol: 'kg', toBase: (v) => v, fromBase: (v) => v },
      { id: 'g', label: 'Gram', symbol: 'g', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      { id: 'mg', label: 'Miligram', symbol: 'mg', toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
      { id: 'lb', label: 'Pon (lb)', symbol: 'lb', toBase: (v) => v * 0.45359237, fromBase: (v) => v / 0.45359237 },
    ],
  },
  {
    id: 'suhu',
    name: 'Suhu',
    units: [
      { id: 'c', label: 'Celsius', symbol: '°C', toBase: (v) => v, fromBase: (v) => v },
      { id: 'f', label: 'Fahrenheit', symbol: '°F', toBase: (v) => ((v - 32) * 5) / 9, fromBase: (v) => (v * 9) / 5 + 32 },
      { id: 'k', label: 'Kelvin', symbol: 'K', toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
      { id: 'r', label: 'Réaumur', symbol: '°R', toBase: (v) => (v * 5) / 4, fromBase: (v) => (v * 4) / 5 },
    ],
  },
  {
    id: 'kecepatan',
    name: 'Kecepatan',
    units: [
      { id: 'ms', label: 'Meter/sekon', symbol: 'm/s', toBase: (v) => v, fromBase: (v) => v },
      { id: 'kmh', label: 'Kilometer/jam', symbol: 'km/jam', toBase: (v) => v / 3.6, fromBase: (v) => v * 3.6 },
      { id: 'cms', label: 'Sentimeter/sekon', symbol: 'cm/s', toBase: (v) => v / 100, fromBase: (v) => v * 100 },
      { id: 'mph', label: 'Mil/jam', symbol: 'mph', toBase: (v) => v * 0.44704, fromBase: (v) => v / 0.44704 },
    ],
  },
];

function formatConverted(num: number): string {
  if (!Number.isFinite(num)) return '—';
  if (Math.abs(num) === 0) return '0';
  if (Math.abs(num) >= 1e9 || Math.abs(num) < 1e-6) {
    return num.toExponential(4).replace('.', ',');
  }
  return Number(num.toPrecision(7)).toLocaleString('id-ID', {
    maximumFractionDigits: 6,
  });
}

export function UnitConverter() {
  const [catId, setCatId] = useState<CategoryId>('panjang');
  const [inputValue, setInputValue] = useState('1');
  const [fromUnit, setFromUnit] = useState('km');
  const [toUnit, setToUnit] = useState('m');

  const category = CATEGORIES.find((c) => c.id === catId)!;

  const handleChangeCategory = (next: CategoryId) => {
    setCatId(next);
    const cat = CATEGORIES.find((c) => c.id === next)!;
    setFromUnit(cat.units[0].id);
    setToUnit(cat.units[1].id);
  };

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const fromDef = category.units.find((u) => u.id === fromUnit) ?? category.units[0];
  const toDef = category.units.find((u) => u.id === toUnit) ?? category.units[1];

  const numericInput = Number(inputValue.replace(',', '.'));
  const isValid = inputValue.trim() !== '' && Number.isFinite(numericInput);

  const resultValue = useMemo(() => {
    if (!isValid) return NaN;
    return toDef.fromBase(fromDef.toBase(numericInput));
  }, [isValid, numericInput, fromDef, toDef]);

  const allEquivalents = useMemo(() => {
    if (!isValid) return [];
    const base = fromDef.toBase(numericInput);
    return category.units.map((u) => ({
      ...u,
      value: u.fromBase(base),
    }));
  }, [isValid, numericInput, fromDef, category.units]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => handleChangeCategory(c.id)}
            className={`min-h-[40px] px-4 rounded-xl text-sm font-medium border transition-colors ${
              c.id === catId
                ? 'bg-orange-600 text-white border-transparent dark:bg-orange-500'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-end">
          <div className="space-y-1.5">
            <label htmlFor="conv-input" className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Nilai awal
            </label>
            <input
              id="conv-input"
              type="text"
              inputMode="decimal"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-mono text-base font-semibold text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <select
              value={fromDef.id}
              onChange={(e) => setFromUnit(e.target.value)}
              aria-label="Satuan asal"
              className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              {category.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label} ({u.symbol})
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleSwap}
            aria-label="Tukar satuan"
            className="min-h-[44px] min-w-[44px] mx-auto md:mb-11 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>

          <div className="space-y-1.5">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Hasil konversi
            </div>
            <div className="w-full min-h-[46px] px-3.5 rounded-xl border border-orange-200 dark:border-orange-800/70 bg-orange-50 dark:bg-orange-950/40 font-mono text-base font-bold tabular-nums text-orange-900 dark:text-orange-200 flex items-center overflow-x-auto">
              {isValid ? `${formatConverted(resultValue)} ${toDef.symbol}` : '—'}
            </div>
            <select
              value={toDef.id}
              onChange={(e) => setToUnit(e.target.value)}
              aria-label="Satuan tujuan"
              className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              {category.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label} ({u.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* All equivalents table */}
        {isValid && (
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2.5">
              Nilai setara di semua satuan {category.name.toLowerCase()}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {allEquivalents.map((eq) => (
                <div
                  key={eq.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2.5"
                >
                  <div className="text-xs text-slate-500 dark:text-slate-400">{eq.label}</div>
                  <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100 truncate">
                    {formatConverted(eq.value)} {eq.symbol}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

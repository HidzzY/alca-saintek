import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CATEGORY_LABELS, CATEGORY_STYLES } from '../../data';
import { useContent } from '../../context/ContentContext';
import { ElementCategory, PeriodicElement } from '../../types';

interface MiniPeriodicTableProps {
  initialElementNumber?: number | null;
}

export function MiniPeriodicTable({ initialElementNumber }: MiniPeriodicTableProps) {
  const { elements } = useContent();
  const [selectedNum, setSelectedNum] = useState<number>(initialElementNumber || 1);
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ElementCategory | 'all'>('all');

  useEffect(() => {
    if (initialElementNumber) {
      setSelectedNum(initialElementNumber);
    }
  }, [initialElementNumber]);

  const selected = useMemo(
    () => elements.find((e) => e.number === selectedNum) ?? elements[0],
    [selectedNum, elements]
  );

  const q = query.trim().toLowerCase();

  const filteredList = useMemo(() => {
    const matches = (el: PeriodicElement) => {
      const matchCat = categoryFilter === 'all' || el.category === categoryFilter;
      const matchQuery =
        !q ||
        el.symbol.toLowerCase().includes(q) ||
        el.nameId.toLowerCase().includes(q) ||
        el.nameEn.toLowerCase().includes(q) ||
        String(el.number) === q;
      return matchCat && matchQuery;
    };
    return elements.filter(matches);
  }, [categoryFilter, q, elements]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari unsur (misal: Na, Oksigen, 26)..."
            className="w-full min-h-[42px] pl-10 pr-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as ElementCategory | 'all')}
          aria-label="Filter golongan unsur"
          className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-200 focus:outline-none"
        >
          <option value="all">Semua jenis ({elements.length} unsur)</option>
          {(Object.keys(CATEGORY_LABELS) as ElementCategory[]).map((cat) => (
            <option key={cat} value={cat}>
              {CATEGORY_LABELS[cat]}
            </option>
          ))}
        </select>
      </div>

      {/* Selected Element Detail */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div
            className={`w-20 h-20 rounded-2xl border flex flex-col items-center justify-center shrink-0 ${CATEGORY_STYLES[selected.category]}`}
          >
            <span className="font-mono text-xs opacity-75 tabular-nums">{selected.number}</span>
            <span className="text-2xl font-bold leading-none">{selected.symbol}</span>
            <span className="font-mono text-[10px] opacity-75 mt-1 tabular-nums">{selected.mass}</span>
          </div>

          <div className="flex-1 min-w-0 space-y-2">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {selected.nameId}{' '}
                <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                  ({selected.nameEn})
                </span>
              </h3>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {CATEGORY_LABELS[selected.category]} · Golongan {selected.group} · Periode {selected.period} · Wujud {selected.phase}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 text-xs">
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 px-3 py-2">
                <div className="text-slate-500 dark:text-slate-400">Nomor atom</div>
                <div className="font-mono font-semibold text-sm tabular-nums text-slate-900 dark:text-slate-100">
                  {selected.number}
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 px-3 py-2">
                <div className="text-slate-500 dark:text-slate-400">Massa atom</div>
                <div className="font-mono font-semibold text-sm tabular-nums text-slate-900 dark:text-slate-100">
                  {selected.mass} u
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-lg bg-slate-50 dark:bg-slate-800/70 px-3 py-2">
                <div className="text-slate-500 dark:text-slate-400">Konfigurasi kulit</div>
                <div className="font-mono font-semibold text-sm tabular-nums text-slate-900 dark:text-slate-100">
                  {selected.shells}
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
              <span className="font-medium text-slate-800 dark:text-slate-200">Kegunaan umum:</span>{' '}
              {selected.uses}
            </p>
          </div>
        </div>
      </div>

      {/* Responsive Periodic Grid (tiles) */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
          <span>Ketuk salah satu unsur untuk melihat detailnya</span>
          <span className="tabular-nums">{filteredList.length} ditampilkan</span>
        </div>

        {filteredList.length === 0 ? (
          <div className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
            Unsur tidak ditemukan. Coba kata kunci lain.
          </div>
        ) : (
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2">
            {filteredList.map((el) => {
              const isSelected = el.number === selected.number;
              return (
                <button
                  key={el.number}
                  type="button"
                  onClick={() => setSelectedNum(el.number)}
                  className={`min-h-[64px] rounded-xl border p-2 text-left flex flex-col justify-between transition-all ${
                    CATEGORY_STYLES[el.category]
                  } ${
                    isSelected
                      ? 'ring-2 ring-slate-900 dark:ring-white scale-[1.02]'
                      : 'hover:opacity-90'
                  }`}
                >
                  <span className="font-mono text-[10px] leading-none opacity-75 tabular-nums">
                    {el.number}
                  </span>
                  <span className="text-base font-bold leading-tight">{el.symbol}</span>
                  <span className="text-[10px] leading-tight truncate w-full opacity-85">
                    {el.nameId}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

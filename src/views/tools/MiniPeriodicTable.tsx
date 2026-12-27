import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AtomMascot } from '../../components/AtomMascot';
import { useContent } from '../../context/ContentContext';
import { CATEGORY_LABELS, CATEGORY_STYLES } from '../../data';
import { ElementCategory, PeriodicElement } from '../../types';

interface MiniPeriodicTableProps {
  initialElementNumber?: number | null;
}

const CATEGORY_DOTS: Record<ElementCategory, string> = {
  nonlogam: 'bg-emerald-500',
  'gas-mulia': 'bg-sky-500',
  alkali: 'bg-rose-500',
  'alkali-tanah': 'bg-amber-500',
  metaloid: 'bg-teal-500',
  halogen: 'bg-cyan-500',
  'logam-transisi': 'bg-orange-500',
  'logam-pascatransisi': 'bg-slate-500',
};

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
            className="w-full min-h-[48px] pl-10 pr-3 rounded-2xl border-2 border-slate-200 dark:border-[#2C424E] bg-white dark:bg-[#1B2B33] text-sm font-semibold text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-green-500"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as ElementCategory | 'all')}
          aria-label="Filter golongan unsur"
          className="min-h-[48px] px-3.5 rounded-2xl border-2 border-slate-200 dark:border-[#2C424E] bg-white dark:bg-[#1B2B33] text-sm font-bold text-slate-800 dark:text-slate-100 focus:outline-none"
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
      <div className="chunky-card p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div
            className={`w-22 h-22 rounded-2xl border-2 flex flex-col items-center justify-center shrink-0 shadow-[0_4px_0_rgba(15,23,42,0.12)] ${CATEGORY_STYLES[selected.category]}`}
          >
            <span className="font-mono text-xs font-bold opacity-75 tabular-nums">{selected.number}</span>
            <span className="font-display text-3xl font-black leading-none">{selected.symbol}</span>
            <span className="font-mono text-[10px] font-bold opacity-75 mt-1 tabular-nums">{selected.mass}</span>
          </div>

          <div className="flex-1 min-w-0 space-y-2.5">
            <div>
              <h3 className="font-display text-xl font-black text-slate-900 dark:text-slate-100">
                {selected.nameId}{' '}
                <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                  ({selected.nameEn})
                </span>
              </h3>
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mt-0.5 flex flex-wrap items-center gap-x-1.5">
                <span className={`w-2.5 h-2.5 rounded-sm inline-block ${CATEGORY_DOTS[selected.category]}`} aria-hidden="true" />
                <span>{CATEGORY_LABELS[selected.category]}</span>
                <span aria-hidden="true">·</span>
                <span>Gol. {selected.group}</span>
                <span aria-hidden="true">·</span>
                <span>Periode {selected.period}</span>
                <span aria-hidden="true">·</span>
                <span>{selected.phase}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
              <div className="rounded-2xl bg-slate-50 dark:bg-[#131F24] border-2 border-slate-200 dark:border-[#2C424E] px-3 py-2">
                <div className="font-bold text-slate-500 dark:text-slate-400">Nomor atom</div>
                <div className="font-mono font-bold text-base tabular-nums text-slate-900 dark:text-slate-100">
                  {selected.number}
                </div>
              </div>
              <div className="rounded-2xl bg-slate-50 dark:bg-[#131F24] border-2 border-slate-200 dark:border-[#2C424E] px-3 py-2">
                <div className="font-bold text-slate-500 dark:text-slate-400">Massa atom</div>
                <div className="font-mono font-bold text-base tabular-nums text-slate-900 dark:text-slate-100">
                  {selected.mass} u
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-2xl bg-slate-50 dark:bg-[#131F24] border-2 border-slate-200 dark:border-[#2C424E] px-3 py-2">
                <div className="font-bold text-slate-500 dark:text-slate-400">Konfigurasi kulit</div>
                <div className="font-mono font-bold text-base tabular-nums text-slate-900 dark:text-slate-100">
                  {selected.shells}
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
              <span className="font-extrabold text-slate-900 dark:text-slate-100">Kegunaan umum:</span>{' '}
              {selected.uses}
            </p>
          </div>
        </div>
      </div>

      {/* Chunky color-coded tiles + clickable legend */}
      <div className="chunky-card p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
          <span>Ketuk unsur untuk melihat detailnya</span>
          <span className="tabular-nums">{filteredList.length} unsur</span>
        </div>

        {/* Category legend */}
        <div className="flex flex-wrap gap-2 pb-3 border-b-2 border-slate-100 dark:border-[#253842]">
          {(Object.keys(CATEGORY_LABELS) as ElementCategory[]).map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(active ? 'all' : cat)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border-2 text-[11px] font-bold transition-all ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900'
                    : 'bg-slate-50 dark:bg-[#131F24] border-slate-200 dark:border-[#2C424E] text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${CATEGORY_DOTS[cat]}`} aria-hidden="true" />
                <span>{CATEGORY_LABELS[cat]}</span>
              </button>
            );
          })}
        </div>

        {filteredList.length === 0 ? (
          <div className="py-10 text-center space-y-3">
            <AtomMascot mood="thinking" subjectId="kimia" size={76} className="mx-auto" />
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
              Unsur tidak ditemukan. Coba kata kunci atau kategori lain.
            </p>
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
                  className={`min-h-[70px] rounded-2xl border-2 p-2 text-left flex flex-col justify-between chunky-press shadow-[0_3px_0_rgba(15,23,42,0.12)] ${
                    CATEGORY_STYLES[el.category]
                  } ${
                    isSelected
                      ? 'ring-3 ring-slate-900 dark:ring-white -translate-y-0.5'
                      : 'hover:brightness-98'
                  }`}
                >
                  <span className="font-mono text-[10px] font-bold leading-none opacity-75 tabular-nums">
                    {el.number}
                  </span>
                  <span className="font-display text-lg font-black leading-tight">{el.symbol}</span>
                  <span className="text-[10px] font-bold leading-tight truncate w-full opacity-90">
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

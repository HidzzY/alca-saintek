import { ArrowRight, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { SUBJECT_STYLES } from '../../data';
import { useContent } from '../../context/ContentContext';
import { SubjectId } from '../../types';
import { MathFormula } from '../../components/MathFormula';

interface FormulaSheetProps {
  initialQuery?: string;
  onOpenChapter: (chapterId: string) => void;
}

export function FormulaSheet({ initialQuery = '', onOpenChapter }: FormulaSheetProps) {
  const { allFormulas, subjects, subjectMap } = useContent();
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<SubjectId | 'all'>('all');

  useEffect(() => {
    if (initialQuery) setQuery(initialQuery);
  }, [initialQuery]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allFormulas.filter((f) => {
      if (filter !== 'all' && f.subjectId !== filter) return false;
      if (!q) return true;
      const hay = `${f.name} ${f.note} ${f.variables ?? ''} ${f.chapterTitle} ${subjectMap[f.subjectId].name}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, filter, allFormulas, subjectMap]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari rumus (misal: pythagoras, ohm, molaritas)..."
            className="w-full min-h-[42px] pl-10 pr-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              filter === 'all'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Semua
          </button>
          {subjects.map((subj) => (
            <button
              key={subj.id}
              type="button"
              onClick={() => setFilter(subj.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                filter === subj.id
                  ? SUBJECT_STYLES[subj.id].activeTab
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {subj.name}
            </button>
          ))}
        </div>
      </div>

      <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        Menampilkan {filtered.length} dari {allFormulas.length} rumus
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
          Rumus tidak ditemukan. Coba kata kunci lain.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filtered.map((f) => {
            const style = SUBJECT_STYLES[f.subjectId];
            return (
              <div
                key={f.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={`font-semibold ${style.text}`}>
                      {subjectMap[f.subjectId].name}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 truncate">
                      {f.chapterTitle}
                    </span>
                  </div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {f.name}
                  </div>
                  <div className={`rounded-xl px-3 py-2.5 overflow-x-auto ${style.bgSoft}`}>
                    <MathFormula latex={f.latex} display className="text-sm sm:text-base" />
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {f.note}
                  </p>
                  {f.variables && (
                    <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {f.variables}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenChapter(f.chapterId)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:underline self-start pt-1"
                >
                  Buka bab terkait
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

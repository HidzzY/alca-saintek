import { ArrowRight, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { AtomMascot } from '../../components/AtomMascot';
import { MathFormula } from '../../components/MathFormula';
import { useContent } from '../../context/ContentContext';
import { SUBJECT_STYLES } from '../../data';
import { SubjectId } from '../../types';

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
            className="w-full min-h-[48px] pl-10 pr-3 rounded-2xl border-2 border-slate-200 dark:border-[#2C424E] bg-white dark:bg-[#1B2B33] text-sm font-semibold text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`min-h-[44px] px-3.5 rounded-2xl border-2 font-display text-xs font-extrabold whitespace-nowrap ${
              filter === 'all'
                ? 'bg-slate-900 text-white border-slate-950 dark:bg-white dark:text-slate-900 chunky-btn lip-slate'
                : 'chunky-surface-btn'
            }`}
          >
            Semua
          </button>
          {subjects.map((subj) => {
            const s = SUBJECT_STYLES[subj.id];
            const active = filter === subj.id;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => setFilter(subj.id)}
                className={`min-h-[44px] px-3.5 rounded-2xl border-2 font-display text-xs font-extrabold whitespace-nowrap ${
                  active
                    ? `${s.bgSolid} text-white border-black/15 chunky-btn ${s.lipClass}`
                    : 'chunky-surface-btn'
                }`}
              >
                {subj.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
        Menampilkan {filtered.length} dari {allFormulas.length} rumus
      </div>

      {filtered.length === 0 ? (
        <div className="chunky-card py-12 px-6 text-center space-y-3">
          <AtomMascot mood="thinking" subjectId="fisika" size={78} className="mx-auto" />
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
            Rumus tidak ditemukan. Coba kata kunci yang lebih singkat.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filtered.map((f) => {
            const style = SUBJECT_STYLES[f.subjectId];
            return (
              <div
                key={f.id}
                className="chunky-card p-4 sm:p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                    <span className={style.text}>{subjectMap[f.subjectId].name}</span>
                    <span className="text-slate-500 dark:text-slate-400 truncate">
                      {f.chapterTitle}
                    </span>
                  </div>
                  <div className="font-display text-base font-black text-slate-900 dark:text-slate-100">
                    {f.name}
                  </div>
                  <div className={`rounded-2xl px-3.5 py-2.5 border-2 overflow-x-auto ${style.bgTint} ${style.border}`}>
                    <MathFormula latex={f.latex} display className="text-sm sm:text-base" />
                  </div>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
                    {f.note}
                  </p>
                  {f.variables && (
                    <p className="text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400">
                      {f.variables}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenChapter(f.chapterId)}
                  className={`inline-flex items-center gap-1.5 text-xs font-extrabold hover:underline self-start pt-1 ${style.text}`}
                >
                  Buka bab terkait
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { ArrowRight, BookOpen, FlaskConical, Search, Sigma, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useContent } from '../context/ContentContext';
import { SUBJECT_STYLES } from '../data';
import { AtomMascot } from './AtomMascot';
import { MathFormula } from './MathFormula';
import { SubjectIcon } from './SubjectIcon';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onOpenChapter: (chapterId: string) => void;
  onOpenFormula: (query: string) => void;
  onOpenElement: (atomicNumber: number) => void;
}

export function GlobalSearchModal({
  open,
  onClose,
  onOpenChapter,
  onOpenFormula,
  onOpenElement,
}: GlobalSearchModalProps) {
  const { allChapters, allFormulas, elements, subjectMap } = useContent();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) {
      return {
        chapters: allChapters.slice(0, 5),
        formulas: [],
        elements: [],
      };
    }

    const chapters = allChapters
      .filter((ch) => {
        const hay = [
          ch.title,
          ch.summary,
          subjectMap[ch.subjectId].name,
          ...ch.keyConcepts.map((k) => `${k.heading} ${k.body}`),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 8);

    const formulas = allFormulas
      .filter((f) => {
        const hay = `${f.name} ${f.note} ${f.variables ?? ''} ${f.chapterTitle} ${subjectMap[f.subjectId].name}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 6);

    const matchedElements = elements
      .filter((el) => {
        const hay = `${el.number} ${el.symbol} ${el.nameId} ${el.nameEn} ${el.uses}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 5);

    return { chapters, formulas, elements: matchedElements };
  }, [q, allChapters, allFormulas, elements, subjectMap]);

  if (!open) return null;

  const hasAny =
    results.chapters.length > 0 || results.formulas.length > 0 || results.elements.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 backdrop-blur-xs p-0 sm:p-4 sm:pt-16"
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian materi dan rumus"
      onClick={onClose}
    >
      <div
        className="w-full h-full sm:h-auto sm:max-h-[80vh] sm:max-w-xl sm:rounded-[24px] bg-white dark:bg-[#1B2B33] border-b-2 sm:border-2 border-slate-200 dark:border-[#2C424E] flex flex-col shadow-[0_8px_0_rgba(15,23,42,0.2)] overflow-hidden animate-page-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b-2 border-slate-100 dark:border-[#253842]">
          <Search className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" strokeWidth={2.5} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari bab, konsep, rumus, atau unsur..."
            className="w-full bg-transparent text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none min-h-[38px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-extrabold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 px-2 py-1"
            >
              Hapus
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border-2 border-slate-200 dark:border-[#2C424E] text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-[#22353f] chunky-press shrink-0"
            aria-label="Tutup pencarian"
          >
            <X className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-5">
          {!q && (
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1">
              Coba ketik{' '}
              <button type="button" onClick={() => setQuery('pythagoras')} className="underline font-extrabold text-blue-600 dark:text-blue-400">
                pythagoras
              </button>
              ,{' '}
              <button type="button" onClick={() => setQuery('ohm')} className="underline font-extrabold text-orange-600 dark:text-orange-400">
                ohm
              </button>
              ,{' '}
              <button type="button" onClick={() => setQuery('molaritas')} className="underline font-extrabold text-green-600 dark:text-green-400">
                molaritas
              </button>
              , atau{' '}
              <button type="button" onClick={() => setQuery('natrium')} className="underline font-extrabold text-green-600 dark:text-green-400">
                natrium
              </button>
              .
            </p>
          )}

          {!hasAny && (
            <div className="py-10 text-center space-y-3">
              <AtomMascot mood="thinking" subjectId="matematika" size={78} className="mx-auto" />
              <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                Tidak ditemukan hasil untuk &ldquo;{query}&rdquo;. Coba kata kunci lain yang lebih singkat.
              </p>
            </div>
          )}

          {results.chapters.length > 0 && (
            <div>
              <h3 className="flex items-center gap-1.5 font-display text-xs font-black text-slate-500 dark:text-slate-400 px-2 mb-2">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                {q ? 'Materi & Bab' : 'Rekomendasi Bab'}
              </h3>
              <div className="space-y-1.5">
                {results.chapters.map((ch) => {
                  const style = SUBJECT_STYLES[ch.subjectId];
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        onOpenChapter(ch.id);
                        onClose();
                      }}
                      className="w-full min-h-[54px] flex items-center justify-between gap-3 px-3 py-2.5 text-left rounded-2xl border-2 border-transparent hover:border-slate-200 dark:hover:border-[#2C424E] hover:bg-slate-50 dark:hover:bg-[#131F24] chunky-press"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`w-9 h-9 rounded-xl border-2 flex items-center justify-center shrink-0 ${style.bgTint} ${style.text} ${style.border}`}>
                          <SubjectIcon subjectId={ch.subjectId} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100 truncate">
                            {ch.title}
                          </div>
                          <div className="text-xs font-bold text-slate-500 dark:text-slate-400 truncate">
                            {subjectMap[ch.subjectId].name} · Bab {ch.order} · {ch.level}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={2.5} />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {results.formulas.length > 0 && (
            <div>
              <h3 className="flex items-center gap-1.5 font-display text-xs font-black text-slate-500 dark:text-slate-400 px-2 mb-2">
                <Sigma className="w-3.5 h-3.5" aria-hidden="true" />
                Rumus Cepat
              </h3>
              <div className="space-y-2">
                {results.formulas.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      onOpenFormula(f.name);
                      onClose();
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-2xl border-2 border-slate-200 dark:border-[#2C424E] hover:bg-slate-50 dark:hover:bg-[#131F24] chunky-press"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-extrabold mb-1">
                      <span className={SUBJECT_STYLES[f.subjectId].text}>
                        {subjectMap[f.subjectId].name}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 truncate">{f.chapterTitle}</span>
                    </div>
                    <div className="font-display text-sm font-black text-slate-900 dark:text-slate-100">
                      {f.name}
                    </div>
                    <div className="mt-1 overflow-x-auto no-scrollbar text-sm">
                      <MathFormula latex={f.latex} />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.elements.length > 0 && (
            <div>
              <h3 className="flex items-center gap-1.5 font-display text-xs font-black text-slate-500 dark:text-slate-400 px-2 mb-2">
                <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                Unsur Kimia
              </h3>
              <div className="space-y-1.5">
                {results.elements.map((el) => (
                  <button
                    key={el.number}
                    type="button"
                    onClick={() => {
                      onOpenElement(el.number);
                      onClose();
                    }}
                    className="w-full min-h-[52px] flex items-center justify-between gap-3 px-3 py-2 text-left rounded-2xl border-2 border-transparent hover:border-slate-200 dark:hover:border-[#2C424E] hover:bg-slate-50 dark:hover:bg-[#131F24] chunky-press"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-10 h-10 rounded-xl border-2 border-green-300 dark:border-green-700 bg-green-100 dark:bg-green-950/60 text-green-800 dark:text-green-300 font-display text-sm font-black flex items-center justify-center shrink-0">
                        {el.symbol}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display text-sm font-extrabold text-slate-900 dark:text-slate-100">
                          {el.nameId}
                        </div>
                        <div className="text-xs font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                          No. Atom {el.number} · Massa {el.mass} · Gol. {el.group}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" strokeWidth={2.5} />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

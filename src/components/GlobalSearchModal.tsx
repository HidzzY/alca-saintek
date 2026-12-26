import { ArrowRight, BookOpen, FlaskConical, Search, Sigma, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { SUBJECT_STYLES } from '../data';
import { useContent } from '../context/ContentContext';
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
        className="w-full h-full sm:h-auto sm:max-h-[80vh] sm:max-w-xl sm:rounded-2xl bg-white dark:bg-slate-900 border-b sm:border border-slate-200 dark:border-slate-800 flex flex-col shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-slate-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari bab, konsep, rumus, atau unsur..."
            className="w-full bg-transparent text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none min-h-[36px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 px-2 py-1"
            >
              Hapus
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors shrink-0"
            aria-label="Tutup pencarian"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-5">
          {!q && (
            <p className="text-xs text-slate-500 dark:text-slate-400 px-1">
              Mulai ketik kata kunci seperti <button type="button" onClick={() => setQuery('pythagoras')} className="underline hover:text-slate-900 dark:hover:text-white">pythagoras</button>, <button type="button" onClick={() => setQuery('ohm')} className="underline hover:text-slate-900 dark:hover:text-white">ohm</button>, <button type="button" onClick={() => setQuery('molaritas')} className="underline hover:text-slate-900 dark:hover:text-white">molaritas</button>, atau <button type="button" onClick={() => setQuery('natrium')} className="underline hover:text-slate-900 dark:hover:text-white">natrium</button>.
            </p>
          )}

          {!hasAny && (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              Tidak ditemukan hasil untuk &ldquo;{query}&rdquo;. Coba kata kunci lain yang lebih singkat.
            </div>
          )}

          {results.chapters.length > 0 && (
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 px-2 mb-1.5">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                {q ? 'Materi & Bab' : 'Rekomendasi Bab'}
              </h3>
              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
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
                      className="w-full min-h-[52px] flex items-center justify-between gap-3 px-2 py-2.5 text-left rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${style.bgSoft} ${style.text}`}>
                          <SubjectIcon subjectId={ch.subjectId} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                            {ch.title}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {subjectMap[ch.subjectId].name} · Bab {ch.order} · {ch.level}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {results.formulas.length > 0 && (
            <div>
              <h3 className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 px-2 mb-1.5">
                <Sigma className="w-3.5 h-3.5" aria-hidden="true" />
                Rumus Cepat
              </h3>
              <div className="space-y-1.5">
                {results.formulas.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      onOpenFormula(f.name);
                      onClose();
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                      <span className={`font-medium ${SUBJECT_STYLES[f.subjectId].text}`}>
                        {subjectMap[f.subjectId].name}
                      </span>
                      <span className="truncate">{f.chapterTitle}</span>
                    </div>
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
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
              <h3 className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 px-2 mb-1.5">
                <FlaskConical className="w-3.5 h-3.5" aria-hidden="true" />
                Unsur Kimia
              </h3>
              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {results.elements.map((el) => (
                  <button
                    key={el.number}
                    type="button"
                    onClick={() => {
                      onOpenElement(el.number);
                      onClose();
                    }}
                    className="w-full min-h-[48px] flex items-center justify-between gap-3 px-2 py-2 text-left rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/50 text-green-800 dark:text-green-300 font-mono text-sm font-semibold flex items-center justify-center shrink-0">
                        {el.symbol}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                          {el.nameId}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          No. Atom {el.number} · Massa {el.mass} · Gol. {el.group}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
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

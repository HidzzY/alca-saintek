import { Delete, History } from 'lucide-react';
import { useState } from 'react';
import { AngleMode, evaluateExpression, formatCalcNumber } from '../../utils/mathParser';

interface HistoryItem {
  expr: string;
  result: string;
}

export function ScientificCalculator() {
  const [expr, setExpr] = useState('');
  const [output, setOutput] = useState('0');
  const [error, setError] = useState('');
  const [angleMode, setAngleMode] = useState<AngleMode>('DEG');
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const append = (token: string) => {
    setError('');
    setExpr((prev) => prev + token);
  };

  const clearAll = () => {
    setExpr('');
    setOutput('0');
    setError('');
  };

  const backspace = () => {
    setError('');
    setExpr((prev) => prev.slice(0, -1));
  };

  const calculate = () => {
    if (!expr.trim()) return;
    try {
      const val = evaluateExpression(expr, angleMode);
      const formatted = formatCalcNumber(val);
      setOutput(formatted);
      setError('');
      setHistory((prev) => [{ expr, result: formatted }, ...prev].slice(0, 6));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Input tidak valid');
    }
  };

  const sciButtons: { label: string; insert: string }[] = [
    { label: 'sin', insert: 'sin(' },
    { label: 'cos', insert: 'cos(' },
    { label: 'tan', insert: 'tan(' },
    { label: 'log', insert: 'log(' },
    { label: 'ln', insert: 'ln(' },
    { label: '√', insert: 'sqrt(' },
    { label: 'x^y', insert: '^' },
    { label: 'x²', insert: '^2' },
    { label: 'π', insert: 'π' },
    { label: 'e', insert: 'e' },
    { label: 'n!', insert: '!' },
    { label: '%', insert: '%' },
  ];

  const mainButtons: {
    label: string;
    action: () => void;
    variant: 'op' | 'eq' | 'ctrl' | 'clear' | 'num';
  }[] = [
    { label: 'AC', action: clearAll, variant: 'clear' },
    { label: '(', action: () => append('('), variant: 'ctrl' },
    { label: ')', action: () => append(')'), variant: 'ctrl' },
    { label: '÷', action: () => append('÷'), variant: 'op' },

    { label: '7', action: () => append('7'), variant: 'num' },
    { label: '8', action: () => append('8'), variant: 'num' },
    { label: '9', action: () => append('9'), variant: 'num' },
    { label: '×', action: () => append('×'), variant: 'op' },

    { label: '4', action: () => append('4'), variant: 'num' },
    { label: '5', action: () => append('5'), variant: 'num' },
    { label: '6', action: () => append('6'), variant: 'num' },
    { label: '−', action: () => append('−'), variant: 'op' },

    { label: '1', action: () => append('1'), variant: 'num' },
    { label: '2', action: () => append('2'), variant: 'num' },
    { label: '3', action: () => append('3'), variant: 'num' },
    { label: '+', action: () => append('+'), variant: 'op' },

    { label: '0', action: () => append('0'), variant: 'num' },
    { label: '.', action: () => append('.'), variant: 'num' },
    { label: '⌫', action: backspace, variant: 'ctrl' },
    { label: '=', action: calculate, variant: 'eq' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-4 items-start">
      <div className="chunky-card p-4 sm:p-5 space-y-4">
        {/* Chunky recessed LCD-style display */}
        <div className="rounded-2xl bg-[#EEF3F8] dark:bg-[#0E191E] border-2 border-slate-300 dark:border-[#2C424E] p-4 sm:p-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex rounded-xl p-1 bg-white dark:bg-[#1B2B33] border-2 border-slate-200 dark:border-[#2C424E]">
              {(['DEG', 'RAD'] as AngleMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setAngleMode(m)}
                  className={`px-3 py-1 rounded-lg font-mono text-xs font-bold transition-all ${
                    angleMode === m
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {m === 'DEG' ? 'DER' : 'RAD'}
                </button>
              ))}
            </div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              {angleMode === 'DEG' ? 'Derajat' : 'Radian'}
            </span>
          </div>

          <input
            type="text"
            value={expr}
            onChange={(e) => {
              setError('');
              setExpr(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') calculate();
            }}
            placeholder="sin(30) + sqrt(16)"
            aria-label="Ekspresi matematika"
            className="w-full bg-transparent text-right font-mono text-base sm:text-lg font-semibold text-slate-600 dark:text-slate-300 placeholder:text-slate-400 focus:outline-none"
          />

          <div className="text-right font-mono text-3xl sm:text-[42px] font-bold leading-tight tabular-nums text-slate-900 dark:text-white break-all">
            {error ? (
              <span className="text-base font-bold text-rose-600 dark:text-rose-400">{error}</span>
            ) : (
              output
            )}
          </div>
        </div>

        {/* Chunky Scientific function row */}
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
          {sciButtons.map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={() => append(btn.insert)}
              className="chunky-surface-btn min-h-[44px] font-mono text-xs sm:text-sm font-bold"
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Main 3D chunky tactile keypad */}
        <div className="grid grid-cols-4 gap-2.5">
          {mainButtons.map((btn) => {
            let cls = 'chunky-surface-btn text-slate-900 dark:text-white';
            if (btn.variant === 'op') {
              cls =
                'bg-blue-100 text-blue-800 border-2 border-blue-300 dark:bg-blue-500/20 dark:text-blue-200 dark:border-blue-500/50 rounded-2xl chunky-btn shadow-[0_4px_0_#93c5fd] dark:shadow-[0_4px_0_#1e3a8a]';
            } else if (btn.variant === 'clear') {
              cls =
                'bg-[#EA580C] text-white border-2 border-[#C2410C] rounded-2xl chunky-btn lip-orange';
            } else if (btn.variant === 'ctrl') {
              cls =
                'bg-slate-200 text-slate-800 border-2 border-slate-300 dark:bg-[#253842] dark:text-slate-100 dark:border-[#344e5c] rounded-2xl chunky-press shadow-[0_4px_0_#94a3b8] dark:shadow-[0_4px_0_#0e191e] active:shadow-[0_1px_0_#94a3b8]';
            } else if (btn.variant === 'eq') {
              cls =
                'bg-[#2563EB] text-white border-2 border-[#1D4ED8] rounded-2xl chunky-btn lip-blue';
            }

            return (
              <button
                key={btn.label}
                type="button"
                onClick={btn.action}
                aria-label={btn.label === '⌫' ? 'Hapus satu karakter' : btn.label}
                className={`min-h-[56px] sm:min-h-[60px] font-mono text-xl font-bold flex items-center justify-center ${cls}`}
              >
                {btn.label === '⌫' ? <Delete className="w-6 h-6" strokeWidth={2.5} /> : btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chunky History panel */}
      <aside className="chunky-card p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-2 font-display text-base font-black text-slate-900 dark:text-slate-100">
            <History className="w-4 h-4 text-blue-600 dark:text-blue-400" strokeWidth={2.5} aria-hidden="true" />
            Riwayat
          </h3>
          {history.length > 0 && (
            <button
              type="button"
              onClick={() => setHistory([])}
              className="text-xs font-extrabold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
            >
              Bersihkan
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="py-6 text-center space-y-2">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-slate-100 dark:bg-[#131F24] border-2 border-slate-200 dark:border-[#2C424E] flex items-center justify-center">
              <History className="w-5 h-5 text-slate-400" />
            </div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 leading-relaxed">
              Hasil hitunganmu muncul di sini. Ketuk untuk memakai ulang.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {history.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setExpr(item.expr);
                  setOutput(item.result);
                  setError('');
                }}
                className="w-full py-2.5 px-3 rounded-xl border-2 border-slate-200 dark:border-[#2C424E] bg-slate-50 dark:bg-[#131F24] text-right hover:border-blue-300 chunky-press"
              >
                <div className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate">
                  {item.expr}
                </div>
                <div className="font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  = {item.result}
                </div>
              </button>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
}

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

  const mainButtons: { label: string; action: () => void; variant?: 'op' | 'eq' | 'ctrl' | 'num' }[] = [
    { label: 'AC', action: clearAll, variant: 'ctrl' },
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
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4 items-start">
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-4">
        {/* Display */}
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex rounded-lg p-0.5 bg-slate-200/80 dark:bg-slate-800">
              {(['DEG', 'RAD'] as AngleMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setAngleMode(m)}
                  className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold transition-colors ${
                    angleMode === m
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {m === 'DEG' ? 'DER' : 'RAD'}
                </button>
              ))}
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Mode {angleMode === 'DEG' ? 'Derajat' : 'Radian'}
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
            placeholder="Contoh: sin(30) + sqrt(16)"
            aria-label="Ekspresi matematika"
            className="w-full bg-transparent text-right font-mono text-base sm:text-lg text-slate-700 dark:text-slate-300 placeholder:text-slate-400 focus:outline-none"
          />

          <div className="text-right font-mono text-3xl sm:text-4xl font-semibold tabular-nums text-slate-900 dark:text-slate-100 break-all">
            {error ? <span className="text-base text-red-600 dark:text-red-400">{error}</span> : output}
          </div>
        </div>

        {/* Scientific functions */}
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
          {sciButtons.map((btn) => (
            <button
              key={btn.label}
              type="button"
              onClick={() => append(btn.insert)}
              className="min-h-[42px] rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-mono text-xs sm:text-sm font-medium transition-colors active:scale-[0.98]"
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Standard keypad */}
        <div className="grid grid-cols-4 gap-2">
          {mainButtons.map((btn) => {
            let cls =
              'bg-white hover:bg-slate-50 border border-slate-200 text-slate-900 dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-slate-700 dark:text-slate-100';
            if (btn.variant === 'op') {
              cls =
                'bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 dark:text-blue-300 dark:border-blue-800';
            } else if (btn.variant === 'ctrl') {
              cls =
                'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-transparent dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-300';
            } else if (btn.variant === 'eq') {
              cls =
                'bg-blue-600 hover:bg-blue-700 text-white border border-transparent dark:bg-blue-500 dark:hover:bg-blue-400';
            }

            return (
              <button
                key={btn.label}
                type="button"
                onClick={btn.action}
                aria-label={btn.label === '⌫' ? 'Hapus satu karakter' : btn.label}
                className={`min-h-[50px] rounded-xl font-mono text-base sm:text-lg font-semibold flex items-center justify-center transition-colors active:scale-[0.98] ${cls}`}
              >
                {btn.label === '⌫' ? <Delete className="w-5 h-5" /> : btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* History panel */}
      <aside className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
            <History className="w-4 h-4 text-slate-400" />
            Riwayat
          </h3>
          {history.length > 0 && (
            <button
              type="button"
              onClick={() => setHistory([])}
              className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
            >
              Bersihkan
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Hasil hitungan terakhirmu akan muncul di sini. Ketuk untuk memakai ulang ekspresi.
          </p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {history.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setExpr(item.expr);
                  setOutput(item.result);
                  setError('');
                }}
                className="w-full py-2.5 text-right hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg px-2 transition-colors"
              >
                <div className="font-mono text-xs text-slate-500 dark:text-slate-400 truncate">
                  {item.expr}
                </div>
                <div className="font-mono text-sm font-semibold tabular-nums text-slate-900 dark:text-slate-100">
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

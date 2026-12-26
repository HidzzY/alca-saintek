// Safe recursive-descent scientific math expression parser (no eval / Function)

export type AngleMode = 'DEG' | 'RAD';

type Token =
  | { type: 'number'; value: number }
  | { type: 'op'; value: string }
  | { type: 'ident'; value: string }
  | { type: 'paren'; value: '(' | ')' }
  | { type: 'postfix'; value: '!' | '%' };

function factorial(n: number): number {
  if (n < 0 || !Number.isFinite(n)) throw new Error('Faktorial tidak valid');
  if (Math.floor(n) !== n) throw new Error('Faktorial harus bilangan bulat');
  if (n > 170) throw new Error('Angka terlalu besar');
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function tokenize(input: string): Token[] {
  const s = input
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/,/g, '.')
    .replace(/√/g, 'sqrt')
    .replace(/π/g, 'pi')
    .replace(/\s+/g, '');

  const tokens: Token[] = [];
  let i = 0;

  while (i < s.length) {
    const ch = s[i];
    if (/[0-9.]/.test(ch)) {
      let num = '';
      let dots = 0;
      while (i < s.length && /[0-9.]/.test(s[i])) {
        if (s[i] === '.') dots++;
        if (dots > 1) throw new Error('Format angka tidak valid');
        num += s[i++];
      }
      if (i < s.length && (s[i] === 'e' || s[i] === 'E') && /[0-9+-]/.test(s[i + 1] ?? '')) {
        num += s[i++];
        if (s[i] === '+' || s[i] === '-') num += s[i++];
        while (i < s.length && /[0-9]/.test(s[i])) num += s[i++];
      }
      const val = Number(num);
      if (!Number.isFinite(val)) throw new Error('Angka tidak valid');
      tokens.push({ type: 'number', value: val });
      continue;
    }

    if (/[a-zA-Z]/.test(ch)) {
      let ident = '';
      while (i < s.length && /[a-zA-Z]/.test(s[i])) ident += s[i++];
      tokens.push({ type: 'ident', value: ident.toLowerCase() });
      continue;
    }

    if ('+-*/^'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i++;
      continue;
    }

    if (ch === '(' || ch === ')') {
      tokens.push({ type: 'paren', value: ch });
      i++;
      continue;
    }

    if (ch === '!' || ch === '%') {
      tokens.push({ type: 'postfix', value: ch });
      i++;
      continue;
    }

    throw new Error(`Simbol tidak dikenal: ${ch}`);
  }

  // Insert implicit multiplication (e.g., 2pi, 2(3), (2)(3), 3sin(30))
  const out: Token[] = [];
  for (let idx = 0; idx < tokens.length; idx++) {
    const curr = tokens[idx];
    const prev = out[out.length - 1];
    if (prev) {
      const prevEndsValue =
        prev.type === 'number' ||
        (prev.type === 'paren' && prev.value === ')') ||
        prev.type === 'postfix' ||
        (prev.type === 'ident' && (prev.value === 'pi' || prev.value === 'e'));
      const currStartsValue =
        curr.type === 'number' ||
        (curr.type === 'paren' && curr.value === '(') ||
        curr.type === 'ident';
      if (prevEndsValue && currStartsValue) {
        out.push({ type: 'op', value: '*' });
      }
    }
    out.push(curr);
  }
  return out;
}

export function evaluateExpression(raw: string, angleMode: AngleMode): number {
  if (!raw.trim()) throw new Error('Ekspresi kosong');
  const tokens = tokenize(raw);
  let pos = 0;

  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  const toRad = (x: number) => (angleMode === 'DEG' ? (x * Math.PI) / 180 : x);

  const cleanTrig = (val: number) => (Math.abs(val) < 1e-12 ? 0 : val);

  function parseExpr(): number {
    let left = parseTerm();
    while (peek()?.type === 'op' && (peek() as { value: string }).value.match(/^[+-]$/)) {
      const op = (consume() as { value: string }).value;
      const right = parseTerm();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number {
    let left = parseUnary();
    while (peek()?.type === 'op' && (peek() as { value: string }).value.match(/^[*/]$/)) {
      const op = (consume() as { value: string }).value;
      const right = parseUnary();
      if (op === '/') {
        if (right === 0) throw new Error('Tidak bisa dibagi nol');
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }

  function parseUnary(): number {
    const t = peek();
    if (t?.type === 'op' && (t.value === '+' || t.value === '-')) {
      consume();
      const val = parseUnary();
      return t.value === '-' ? -val : val;
    }
    return parsePower();
  }

  function parsePower(): number {
    const base = parsePostfix();
    if (peek()?.type === 'op' && (peek() as { value: string }).value === '^') {
      consume();
      const exp = parseUnary();
      return Math.pow(base, exp);
    }
    return base;
  }

  function parsePostfix(): number {
    let val = parsePrimary();
    while (peek()?.type === 'postfix') {
      const p = (consume() as { value: '!' | '%' }).value;
      if (p === '!') val = factorial(val);
      if (p === '%') val = val / 100;
    }
    return val;
  }

  function parsePrimary(): number {
    const t = peek();
    if (!t) throw new Error('Ekspresi belum lengkap');

    if (t.type === 'number') {
      consume();
      return t.value;
    }

    if (t.type === 'paren' && t.value === '(') {
      consume();
      const val = parseExpr();
      const closing = peek();
      if (closing?.type === 'paren' && closing.value === ')') {
        consume();
      }
      return val;
    }

    if (t.type === 'ident') {
      consume();
      if (t.value === 'pi') return Math.PI;
      if (t.value === 'e') return Math.E;

      // Expect argument in parens or direct unary/primary
      let arg: number;
      if (peek()?.type === 'paren' && (peek() as { value: string }).value === '(') {
        consume();
        arg = parseExpr();
        const closing = peek();
        if (closing?.type === 'paren' && closing.value === ')') {
          consume();
        }
      } else {
        arg = parseUnary();
      }

      switch (t.value) {
        case 'sin':
          return cleanTrig(Math.sin(toRad(arg)));
        case 'cos':
          return cleanTrig(Math.cos(toRad(arg)));
        case 'tan': {
          if (angleMode === 'DEG' && Math.abs(((arg % 180) + 180) % 180 - 90) < 1e-10) {
            throw new Error('tan(90°) tak terdefinisi');
          }
          const c = Math.cos(toRad(arg));
          if (Math.abs(c) < 1e-12) throw new Error('Tak terdefinisi');
          return cleanTrig(Math.sin(toRad(arg)) / c);
        }
        case 'log':
          if (arg <= 0) throw new Error('log harus lebih dari 0');
          return Math.log10(arg);
        case 'ln':
          if (arg <= 0) throw new Error('ln harus lebih dari 0');
          return Math.log(arg);
        case 'sqrt':
          if (arg < 0) throw new Error('Akar negatif tidak real');
          return Math.sqrt(arg);
        case 'abs':
          return Math.abs(arg);
        default:
          throw new Error(`Fungsi tidak dikenal: ${t.value}`);
      }
    }

    throw new Error('Input tidak valid');
  }

  const result = parseExpr();
  if (pos < tokens.length) throw new Error('Format ekspresi tidak valid');
  if (!Number.isFinite(result)) throw new Error('Hasil di luar batas');
  return Number(result.toPrecision(12));
}

export function formatCalcNumber(n: number): string {
  if (!Number.isFinite(n)) return 'Error';
  if (n === 0) return '0';
  const abs = Math.abs(n);
  if (abs >= 1e12 || abs < 1e-7) {
    return n.toExponential(6).replace('.', ',');
  }
  return String(Number(n.toPrecision(10))).replace('.', ',');
}

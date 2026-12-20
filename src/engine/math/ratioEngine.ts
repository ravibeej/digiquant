import { gcd } from './fractionEngine';

export function simplifyRatio(a: number, b: number) {
  if (b === 0) return { a: 1, b: 0, string: `${a}:0` };
  const d = gcd(a, b);
  return {
    a: a / d,
    b: b / d,
    string: `${a / d}:${b / d}`,
    decimal: Math.round((a / b) * 10000) / 10000,
  };
}

export function solveProportion(a: number | null, b: number | null, c: number | null, d: number | null) {
  // A : B = C : D  =>  A * D = B * C
  if (a === null && b && c && d) return { solved: 'A', value: (b * c) / d };
  if (b === null && a && c && d) return { solved: 'B', value: (a * d) / c };
  if (c === null && a && b && d) return { solved: 'C', value: (a * d) / b };
  if (d === null && a && b && c) return { solved: 'D', value: (b * c) / a };
  return { solved: 'none', value: 0 };
}

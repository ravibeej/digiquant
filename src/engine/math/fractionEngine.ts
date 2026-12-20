export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

export function simplifyFraction(num: number, den: number) {
  if (den === 0) return { numerator: 0, denominator: 1, decimal: 0 };
  const d = gcd(num, den);
  const sign = den < 0 ? -1 : 1;
  const n = (sign * num) / d;
  const denFinal = (sign * den) / d;
  return {
    numerator: n,
    denominator: denFinal,
    decimal: Math.round((n / denFinal) * 10000) / 10000,
  };
}

export function calculateFractionOperation(n1: number, d1: number, n2: number, d2: number, op: '+' | '-' | '*' | '/') {
  if (d1 === 0 || d2 === 0) return { numerator: 0, denominator: 1, decimal: 0 };

  let num = 0;
  let den = 1;

  if (op === '+') {
    num = n1 * d2 + n2 * d1;
    den = d1 * d2;
  } else if (op === '-') {
    num = n1 * d2 - n2 * d1;
    den = d1 * d2;
  } else if (op === '*') {
    num = n1 * n2;
    den = d1 * d2;
  } else if (op === '/') {
    if (n2 === 0) return { numerator: 0, denominator: 1, decimal: 0 };
    num = n1 * d2;
    den = d1 * n2;
  }

  return simplifyFraction(num, den);
}

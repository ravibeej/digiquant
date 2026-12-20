export function calculateStandardDeviation(numbers: number[]) {
  if (!numbers || numbers.length === 0) {
    return { mean: 0, sampleStdDev: 0, populationStdDev: 0, count: 0, sum: 0 };
  }

  const n = numbers.length;
  const sum = numbers.reduce((a, b) => a + b, 0);
  const mean = sum / n;

  const squaredDiffs = numbers.map(x => Math.pow(x - mean, 2));
  const variancePop = squaredDiffs.reduce((a, b) => a + b, 0) / n;
  const varianceSample = n > 1 ? squaredDiffs.reduce((a, b) => a + b, 0) / (n - 1) : 0;

  return {
    count: n,
    sum: Math.round(sum * 100) / 100,
    mean: Math.round(mean * 10000) / 10000,
    populationVariance: Math.round(variancePop * 10000) / 10000,
    sampleVariance: Math.round(varianceSample * 10000) / 10000,
    populationStdDev: Math.round(Math.sqrt(variancePop) * 10000) / 10000,
    sampleStdDev: Math.round(Math.sqrt(varianceSample) * 10000) / 10000,
  };
}

export function calculateVariance(numbers: number[]) {
  return calculateStandardDeviation(numbers);
}

export function calculateZScore(value: number, mean: number, stdDev: number) {
  if (stdDev === 0) return { zScore: 0, percentile: 50 };
  const z = (value - mean) / stdDev;

  // Approximate error function for normal CDF
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  let p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  if (z > 0) p = 1 - p;

  return {
    zScore: Math.round(z * 1000) / 1000,
    percentile: Math.round(p * 10000) / 100,
  };
}

export function calculatePermutation(n: number, r: number) {
  if (n < 0 || r < 0 || n < r) return { result: 0 };
  let res = 1;
  for (let i = 0; i < r; i++) {
    res *= n - i;
  }
  return { result: res };
}

export function calculateCombination(n: number, r: number) {
  if (n < 0 || r < 0 || n < r) return { result: 0 };
  const k = Math.min(r, n - r);
  let num = 1;
  let den = 1;
  for (let i = 1; i <= k; i++) {
    num *= n - i + 1;
    den *= i;
  }
  return { result: Math.round(num / den) };
}

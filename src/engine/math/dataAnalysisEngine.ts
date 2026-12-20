import { calculateStandardDeviation } from './statisticsEngine';

export function parseDataset(input: string): number[] {
  if (!input) return [];
  return input
    .split(/[\s,;\n\t]+/)
    .map(s => parseFloat(s.trim()))
    .filter(n => !isNaN(n) && isFinite(n));
}

export function analyzeDataset(input: string | number[]) {
  const numbers = typeof input === 'string' ? parseDataset(input) : input;

  if (!numbers || numbers.length === 0) {
    return {
      count: 0,
      sum: 0,
      mean: 0,
      median: 0,
      mode: [],
      min: 0,
      max: 0,
      range: 0,
      q1: 0,
      q3: 0,
      iqr: 0,
      sampleStdDev: 0,
      populationStdDev: 0,
    };
  }

  const sorted = [...numbers].sort((a, b) => a - b);
  const n = sorted.length;
  const sum = sorted.reduce((a, b) => a + b, 0);
  const mean = sum / n;
  const min = sorted[0];
  const max = sorted[n - 1];
  const range = max - min;

  // Median
  let median = 0;
  if (n % 2 === 1) {
    median = sorted[Math.floor(n / 2)];
  } else {
    median = (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
  }

  // Quartiles
  const getMedian = (arr: number[]) => {
    const len = arr.length;
    if (len === 0) return 0;
    if (len % 2 === 1) return arr[Math.floor(len / 2)];
    return (arr[len / 2 - 1] + arr[len / 2]) / 2;
  };

  const lowerHalf = n % 2 === 0 ? sorted.slice(0, n / 2) : sorted.slice(0, Math.floor(n / 2));
  const upperHalf = n % 2 === 0 ? sorted.slice(n / 2) : sorted.slice(Math.floor(n / 2) + 1);
  const q1 = getMedian(lowerHalf);
  const q3 = getMedian(upperHalf);
  const iqr = q3 - q1;

  // Mode
  const counts: Record<number, number> = {};
  let maxFreq = 0;
  sorted.forEach(num => {
    counts[num] = (counts[num] || 0) + 1;
    if (counts[num] > maxFreq) maxFreq = counts[num];
  });
  const mode = Object.keys(counts)
    .filter(k => counts[Number(k)] === maxFreq && maxFreq > 1)
    .map(Number);

  const stats = calculateStandardDeviation(sorted);

  return {
    count: n,
    sum: Math.round(sum * 100) / 100,
    mean: Math.round(mean * 10000) / 10000,
    median: Math.round(median * 10000) / 10000,
    mode,
    min,
    max,
    range: Math.round(range * 100) / 100,
    q1: Math.round(q1 * 100) / 100,
    q3: Math.round(q3 * 100) / 100,
    iqr: Math.round(iqr * 100) / 100,
    sampleStdDev: stats.sampleStdDev,
    populationStdDev: stats.populationStdDev,
  };
}

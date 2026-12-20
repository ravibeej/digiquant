import { calculateCombination } from './statisticsEngine';

export function calculateNormalDistribution(input: { mean: number; standardDeviation: number; xValue: number }) {
  const mu = input.mean || 0;
  const sigma = Math.max(0.0001, input.standardDeviation || 1);
  const x = input.xValue || 0;

  const z = (x - mu) / sigma;

  // Abramowitz and Stegun approximation for standard normal CDF
  const b1 = 0.319381530;
  const b2 = -0.356563782;
  const b3 = 1.781477937;
  const b4 = -1.821255978;
  const b5 = 1.330274429;
  const p = 0.2316419;
  const c = 0.39894228;

  const absZ = Math.abs(z);
  const t = 1.0 / (1.0 + p * absZ);
  const pdf = (c / sigma) * Math.exp(-0.5 * z * z);
  let cdf = 1.0 - c * Math.exp(-0.5 * absZ * absZ) * (b1 * t + b2 * Math.pow(t, 2) + b3 * Math.pow(t, 3) + b4 * Math.pow(t, 4) + b5 * Math.pow(t, 5));

  if (z < 0) {
    cdf = 1.0 - cdf;
  }

  return {
    zScore: Math.round(z * 1000) / 1000,
    probabilityDensity: Math.round(pdf * 100000) / 100000,
    probabilityLessEqual: Math.round(cdf * 10000) / 10000,
    probabilityGreater: Math.round((1 - cdf) * 10000) / 10000,
  };
}

export function calculateBinomialProbability(input: { numberOfTrials: number; probabilityOfSuccess: number; numberOfSuccesses: number }) {
  const n = Math.max(0, Math.floor(input.numberOfTrials || 0));
  const p = Math.max(0, Math.min(1, input.probabilityOfSuccess || 0));
  const k = Math.max(0, Math.floor(input.numberOfSuccesses || 0));

  if (k > n) {
    return { exactProbability: 0, cumulativeLessEqual: 0, cumulativeGreater: 0, mean: n * p };
  }

  const comb = calculateCombination(n, k).result;
  const exact = comb * Math.pow(p, k) * Math.pow(1 - p, n - k);

  let cumulative = 0;
  for (let i = 0; i <= k; i++) {
    const c = calculateCombination(n, i).result;
    cumulative += c * Math.pow(p, i) * Math.pow(1 - p, n - i);
  }

  return {
    exactProbability: Math.round(exact * 1000000) / 1000000,
    cumulativeLessEqual: Math.round(cumulative * 1000000) / 1000000,
    cumulativeGreater: Math.round((1 - cumulative) * 1000000) / 1000000,
    mean: Math.round(n * p * 100) / 100,
    variance: Math.round(n * p * (1 - p) * 100) / 100,
  };
}

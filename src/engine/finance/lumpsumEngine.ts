export interface LumpsumInput {
  initialInvestment: number;
  expectedAnnualReturn: number;
  durationYears: number;
}

export function calculateLumpsum(input: LumpsumInput) {
  const P = Math.max(0, input.initialInvestment || 0);
  const R = Math.max(0, input.expectedAnnualReturn || 0) / 100;
  const N = Math.max(0, input.durationYears || 0);

  const futureValue = P * Math.pow(1 + R, N);
  const estimatedReturns = futureValue - P;

  const yearlyBreakdown = [];
  for (let y = 1; y <= N; y++) {
    const val = P * Math.pow(1 + R, y);
    yearlyBreakdown.push({
      year: y,
      invested: P,
      value: Math.round(val),
    });
  }

  return {
    totalInvested: P,
    maturityValue: Math.round(futureValue),
    futureValue: Math.round(futureValue),
    estimatedReturns: Math.round(estimatedReturns),
    yearlyBreakdown,
  };
}

export interface SIPInput {
  monthlyInvestment: number;
  expectedAnnualReturn: number;
  durationYears: number;
  stepUpPercentage?: number;
}

export function calculateSIP(input: SIPInput) {
  const P = Math.max(0, input.monthlyInvestment || 0);
  const annualRate = Math.max(0, input.expectedAnnualReturn || 0);
  const years = Math.max(0, input.durationYears || 0);
  const totalMonths = years * 12;
  const stepUp = Math.max(0, input.stepUpPercentage || 0);

  if (P === 0 || totalMonths === 0) {
    return {
      totalInvested: 0,
      totalCorpus: 0,
      futureValue: 0,
      estimatedReturns: 0,
      yearlyBreakdown: [],
    };
  }

  const monthlyRate = annualRate / 12 / 100;
  let totalInvested = 0;
  let totalCorpus = 0;
  let currentMonthly = P;
  const yearlyBreakdown: { year: number; invested: number; value: number }[] = [];

  for (let y = 1; y <= years; y++) {
    for (let m = 1; m <= 12; m++) {
      totalInvested += currentMonthly;
      totalCorpus = (totalCorpus + currentMonthly) * (1 + monthlyRate);
    }
    yearlyBreakdown.push({
      year: y,
      invested: Math.round(totalInvested),
      value: Math.round(totalCorpus),
    });
    if (stepUp > 0) {
      currentMonthly = currentMonthly * (1 + stepUp / 100);
    }
  }

  return {
    totalInvested: Math.round(totalInvested),
    totalCorpus: Math.round(totalCorpus),
    futureValue: Math.round(totalCorpus),
    estimatedReturns: Math.round(totalCorpus - totalInvested),
    yearlyBreakdown,
  };
}

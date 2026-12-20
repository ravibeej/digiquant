export function calculateCAGR(initialValue: number, finalValue: number, periodYears: number) {
  const v0 = Math.max(0, initialValue || 0);
  const v1 = Math.max(0, finalValue || 0);
  const t = Math.max(0, periodYears || 0);

  if (v0 <= 0 || v1 <= 0 || t <= 0) {
    return {
      cagrPercent: 0,
      totalGrowthPercent: 0,
      absoluteGain: 0,
    };
  }

  const cagr = Math.pow(v1 / v0, 1 / t) - 1;
  const totalGrowth = ((v1 - v0) / v0) * 100;

  return {
    cagrPercent: Math.round(cagr * 10000) / 100,
    totalGrowthPercent: Math.round(totalGrowth * 100) / 100,
    absoluteGain: Math.round((v1 - v0) * 100) / 100,
  };
}

export function calculateInvestmentReturn(initialInvestment: number, finalValue: number, dividends: number = 0) {
  const inv = Math.max(0, initialInvestment || 0);
  const fin = Math.max(0, finalValue || 0);
  const div = Math.max(0, dividends || 0);

  const totalReturn = fin + div - inv;
  const returnPercentage = inv > 0 ? (totalReturn / inv) * 100 : 0;

  return {
    initialInvestment: inv,
    finalValue: fin,
    totalReturn: Math.round(totalReturn * 100) / 100,
    returnPercentage: Math.round(returnPercentage * 100) / 100,
  };
}

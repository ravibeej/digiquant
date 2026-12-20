export function calculateAnnualizedReturn(initialValue: number, finalValue: number, days: number) {
  const v0 = Math.max(0, initialValue || 0);
  const v1 = Math.max(0, finalValue || 0);
  const d = Math.max(1, days || 1);

  const totalReturn = (v1 - v0) / (v0 || 1);
  const annualized = Math.pow(1 + totalReturn, 365 / d) - 1;

  return {
    totalReturnPercent: Math.round(totalReturn * 10000) / 100,
    annualizedReturnPercent: Math.round(annualized * 10000) / 100,
    absoluteGain: Math.round((v1 - v0) * 100) / 100,
  };
}

export function calculateExpenseRatioImpact(investmentAmount: number, annualReturnRate: number, expenseRatioRate: number, years: number) {
  const p = Math.max(0, investmentAmount || 0);
  const rGross = Math.max(0, annualReturnRate || 0) / 100;
  const exp = Math.max(0, expenseRatioRate || 0) / 100;
  const rNet = Math.max(0, rGross - exp);
  const t = Math.max(0, years || 0);

  const grossValue = p * Math.pow(1 + rGross, t);
  const netValue = p * Math.pow(1 + rNet, t);
  const totalFeesLost = grossValue - netValue;

  return {
    grossFutureValue: Math.round(grossValue),
    netFutureValue: Math.round(netValue),
    totalFeesLost: Math.round(totalFeesLost),
    feeReductionPercent: grossValue > 0 ? Math.round((totalFeesLost / grossValue) * 10000) / 100 : 0,
  };
}

export function calculateRealReturn(nominalReturnRate: number, inflationRate: number) {
  const n = (nominalReturnRate || 0) / 100;
  const i = (inflationRate || 0) / 100;

  // Fisher equation: (1 + r) = (1 + n) / (1 + i)
  const r = (1 + n) / (1 + i) - 1;

  return {
    nominalRatePercent: nominalReturnRate,
    inflationRatePercent: inflationRate,
    realReturnPercent: Math.round(r * 10000) / 100,
  };
}

export function calculateTaxAdjustedReturn(preTaxReturnRate: number, taxRatePercent: number) {
  const r = (preTaxReturnRate || 0) / 100;
  const t = (taxRatePercent || 0) / 100;

  const postTaxReturn = r * (1 - t);

  return {
    preTaxReturnPercent: preTaxReturnRate,
    taxRatePercent: taxRatePercent,
    postTaxReturnPercent: Math.round(postTaxReturn * 10000) / 100,
    taxDragPercent: Math.round((r - postTaxReturn) * 10000) / 100,
  };
}

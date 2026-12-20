export function calculateTargetPrice(costPrice: number, desiredMarginPercent: number) {
  const cp = Math.max(0, costPrice || 0);
  const m = Math.min(99.9, Math.max(0, desiredMarginPercent || 0)) / 100;

  const targetPrice = cp / (1 - m);
  const targetProfit = targetPrice - cp;

  return {
    costPrice: cp,
    desiredMarginPercent,
    targetPrice: Math.round(targetPrice * 100) / 100,
    profitPerUnit: Math.round(targetProfit * 100) / 100,
  };
}

export function calculateCostPerUnit(fixedCosts: number, variableCostPerUnit: number, totalUnitsProduced: number) {
  const fc = Math.max(0, fixedCosts || 0);
  const vc = Math.max(0, variableCostPerUnit || 0);
  const n = Math.max(1, totalUnitsProduced || 1);

  const totalCost = fc + vc * n;
  const costPerUnit = totalCost / n;

  return {
    totalCost: Math.round(totalCost * 100) / 100,
    costPerUnit: Math.round(costPerUnit * 100) / 100,
    fixedCostPerUnit: Math.round((fc / n) * 100) / 100,
    variableCostPerUnit: vc,
  };
}

export function calculateBusinessGrowth(currentRevenue: number, targetRevenue: number, years: number) {
  const r0 = Math.max(1, currentRevenue || 1);
  const r1 = Math.max(1, targetRevenue || 1);
  const t = Math.max(1, years || 1);

  const requiredCagr = Math.pow(r1 / r0, 1 / t) - 1;

  return {
    requiredAnnualGrowthPercent: Math.round(requiredCagr * 10000) / 100,
    totalGrowthMultiple: Math.round((r1 / r0) * 100) / 100,
  };
}

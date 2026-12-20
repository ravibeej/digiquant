export function calculateBreakEven(fixedCosts: number, unitPrice: number, variableCostPerUnit: number) {
  const fc = Math.max(0, fixedCosts || 0);
  const p = Math.max(0, unitPrice || 0);
  const vc = Math.max(0, variableCostPerUnit || 0);

  const contributionMargin = p - vc;
  const cmRatio = p > 0 ? (contributionMargin / p) * 100 : 0;
  const breakEvenUnits = contributionMargin > 0 ? fc / contributionMargin : 0;
  const breakEvenRevenue = breakEvenUnits * p;

  return {
    contributionMarginPerUnit: Math.round(contributionMargin * 100) / 100,
    contributionMarginRatio: Math.round(cmRatio * 100) / 100,
    breakEvenUnits: Math.ceil(breakEvenUnits),
    breakEvenRevenue: Math.round(breakEvenRevenue),
  };
}

export function calculateOperatingLeverage(revenue: number, variableCosts: number, fixedCosts: number) {
  const r = Math.max(0, revenue || 0);
  const vc = Math.max(0, variableCosts || 0);
  const fc = Math.max(0, fixedCosts || 0);

  const cm = r - vc;
  const operatingIncome = cm - fc;
  const dol = operatingIncome > 0 ? cm / operatingIncome : 0;

  return {
    operatingIncome: Math.round(operatingIncome * 100) / 100,
    degreeOfOperatingLeverage: Math.round(dol * 100) / 100,
  };
}

export function calculateBusinessValuation(annualEbitda: number, multiple: number, cash: number = 0, debt: number = 0) {
  const ebitda = Math.max(0, annualEbitda || 0);
  const m = Math.max(0, multiple || 0);

  const enterpriseValue = ebitda * m;
  const equityValue = enterpriseValue + (cash || 0) - (debt || 0);

  return {
    enterpriseValue: Math.round(enterpriseValue),
    equityValue: Math.round(equityValue),
  };
}

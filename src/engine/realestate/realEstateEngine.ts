export function calculateRentalYield(propertyPrice: number, monthlyRent: number, annualMaintenance: number = 0) {
  const annualRent = Math.max(0, (monthlyRent || 0) * 12);
  if (!propertyPrice || propertyPrice <= 0) {
    return {
      annualRent,
      grossYieldPercent: 0,
      netYieldPercent: 0,
    };
  }
  const p = propertyPrice;
  const netAnnualRent = Math.max(0, annualRent - (annualMaintenance || 0));

  const grossYield = (annualRent / p) * 100;
  const netYield = (netAnnualRent / p) * 100;

  return {
    annualRent,
    grossYieldPercent: Math.round(grossYield * 100) / 100,
    netYieldPercent: Math.round(netYield * 100) / 100,
  };
}

export function calculateRentVsBuy(propertyPrice: number, downPaymentPercent: number, loanInterestRate: number, loanTenureYears: number, monthlyRent: number, investmentReturnRate: number, propertyAppreciationRate: number, horizonYears: number) {
  const downPayment = (propertyPrice * (downPaymentPercent || 20)) / 100;
  const loanAmount = propertyPrice - downPayment;
  const monthlyLoanRate = (loanInterestRate || 8.5) / 12 / 100;
  const totalMonths = (loanTenureYears || 20) * 12;

  const emi = loanAmount > 0
    ? (loanAmount * monthlyLoanRate * Math.pow(1 + monthlyLoanRate, totalMonths)) / (Math.pow(1 + monthlyLoanRate, totalMonths) - 1)
    : 0;

  const futurePropertyValue = propertyPrice * Math.pow(1 + (propertyAppreciationRate || 5) / 100, horizonYears);

  // If renting: down payment + monthly delta (EMI - rent) invested in market
  const marketReturn = (investmentReturnRate || 10) / 100;
  let rentInvestmentCorpus = downPayment * Math.pow(1 + marketReturn, horizonYears);
  const monthlyDelta = Math.max(0, emi - monthlyRent);
  const monthlyInvestRate = marketReturn / 12;

  for (let m = 1; m <= horizonYears * 12; m++) {
    rentInvestmentCorpus += monthlyDelta * Math.pow(1 + monthlyInvestRate, horizonYears * 12 - m);
  }

  const netWorthBuy = futurePropertyValue;
  const netWorthRent = rentInvestmentCorpus;

  return {
    monthlyEmi: Math.round(emi),
    futurePropertyValue: Math.round(futurePropertyValue),
    futureRentCorpus: Math.round(rentInvestmentCorpus),
    recommendation: netWorthBuy > netWorthRent ? 'Buy Property' : 'Rent & Invest Difference',
    netAdvantage: Math.round(Math.abs(netWorthBuy - netWorthRent)),
  };
}

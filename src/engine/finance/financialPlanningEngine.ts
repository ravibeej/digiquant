export function calculateEmergencyFund(monthlyExpenses: number, monthsOfRunway: number = 6) {
  const exp = Math.max(0, monthlyExpenses || 0);
  const m = Math.max(1, monthsOfRunway || 6);

  const targetFund = exp * m;
  return {
    monthlyExpenses: exp,
    targetMonths: m,
    targetFund: Math.round(targetFund),
    tierEssential: Math.round(exp * 3),
    tierComfort: Math.round(exp * 6),
    tierUltraSafe: Math.round(exp * 12),
  };
}

export function calculateRetirementCorpus(currentAge: number, retirementAge: number, lifeExpectancy: number, currentMonthlyExpense: number, expectedInflation: number, postRetirementReturn: number) {
  const yearsToRetire = Math.max(0, retirementAge - currentAge);
  const retirementDuration = Math.max(1, lifeExpectancy - retirementAge);
  const inf = (expectedInflation || 0) / 100;
  const retReturn = (postRetirementReturn || 0) / 100;

  // Future annual expense at retirement
  const futureAnnualExpense = currentMonthlyExpense * 12 * Math.pow(1 + inf, yearsToRetire);

  // Real rate of return post-retirement
  const realRate = (1 + retReturn) / (1 + inf) - 1;

  let corpusNeeded = 0;
  if (Math.abs(realRate) < 0.0001) {
    corpusNeeded = futureAnnualExpense * retirementDuration;
  } else {
    corpusNeeded = futureAnnualExpense * ((1 - Math.pow(1 + realRate, -retirementDuration)) / realRate);
  }

  return {
    yearsToRetire,
    retirementDuration,
    futureMonthlyExpenseAtRetirement: Math.round(futureAnnualExpense / 12),
    requiredCorpus: Math.round(corpusNeeded),
  };
}

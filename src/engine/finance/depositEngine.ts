export function calculateFD(principal: number, interestRate: number, tenureYears: number, compounding: 'monthly' | 'quarterly' | 'annually' = 'quarterly') {
  const P = Math.max(0, principal || 0);
  const r = Math.max(0, interestRate || 0) / 100;
  const t = Math.max(0, tenureYears || 0);
  const n = compounding === 'monthly' ? 12 : compounding === 'quarterly' ? 4 : 1;

  const maturityAmount = P * Math.pow(1 + r / n, n * t);
  const totalInterest = maturityAmount - P;

  return {
    principal: P,
    maturityAmount: Math.round(maturityAmount),
    totalInterest: Math.round(totalInterest),
  };
}

export function calculateRD(monthlyDeposit: number, interestRate: number, tenureMonths: number) {
  const P = Math.max(0, monthlyDeposit || 0);
  const r = Math.max(0, interestRate || 0) / 100;
  const n = Math.max(0, tenureMonths || 0);

  // Quarterly compounding standard RD formula
  let maturityAmount = 0;
  for (let i = 1; i <= n; i++) {
    const monthsRemaining = n - i + 1;
    maturityAmount += P * Math.pow(1 + r / 4, (monthsRemaining * 4) / 12);
  }
  const totalDeposited = P * n;
  const totalInterest = maturityAmount - totalDeposited;

  return {
    totalDeposited,
    maturityAmount: Math.round(maturityAmount),
    totalInterest: Math.round(totalInterest),
  };
}

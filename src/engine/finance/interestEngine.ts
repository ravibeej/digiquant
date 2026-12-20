export interface InterestInput {
  principal: number;
  annualInterestRate: number;
  time: number;
  timeUnit: 'years' | 'months' | 'days';
}

export interface CompoundInterestInput {
  principal: number;
  annualInterestRate: number;
  timeYears: number;
  compoundingFrequency: 'annually' | 'semi-annually' | 'quarterly' | 'monthly' | 'daily';
}

export function calculateSimpleInterest(input: InterestInput) {
  const P = Math.max(0, input.principal || 0);
  const R = Math.max(0, input.annualInterestRate || 0);
  let T = Math.max(0, input.time || 0);

  if (input.timeUnit === 'months') T /= 12;
  if (input.timeUnit === 'days') T /= 365;

  const interestEarned = (P * R * T) / 100;
  const totalAmount = P + interestEarned;

  return {
    principal: P,
    interestEarned: Math.round(interestEarned * 100) / 100,
    totalAmount: Math.round(totalAmount * 100) / 100,
    effectiveRate: R,
  };
}

export function calculateCompoundInterest(input: CompoundInterestInput) {
  const P = Math.max(0, input.principal || 0);
  const R = Math.max(0, input.annualInterestRate || 0) / 100;
  const T = Math.max(0, input.timeYears || 0);

  let n = 1;
  switch (input.compoundingFrequency) {
    case 'daily': n = 365; break;
    case 'monthly': n = 12; break;
    case 'quarterly': n = 4; break;
    case 'semi-annually': n = 2; break;
    default: n = 1; break;
  }

  const finalAmount = P * Math.pow(1 + R / n, n * T);
  const interestEarned = finalAmount - P;

  return {
    principal: P,
    interestEarned: Math.round(interestEarned * 100) / 100,
    finalAmount: Math.round(finalAmount * 100) / 100,
    totalAmount: Math.round(finalAmount * 100) / 100,
  };
}

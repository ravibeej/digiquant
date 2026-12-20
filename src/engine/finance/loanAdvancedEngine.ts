import { calculateEMI } from './emiEngine';

export function calculateLoanPrepayment(loanAmount: number, interestRate: number, tenureYears: number, prepayMonth: number, prepayAmount: number) {
  const base = calculateEMI({ loanAmount, annualInterestRate: interestRate, tenure: tenureYears, tenureUnit: 'years' });
  const P = loanAmount;
  const R = interestRate / 12 / 100;
  const emi = base.monthlyEmi;

  let balance = P;
  let totalInterestWithPrepay = 0;
  let newTenureMonths = 0;

  for (let m = 1; m <= tenureYears * 12; m++) {
    if (balance <= 0) break;
    const interest = balance * R;
    let principal = emi - interest;

    if (m === prepayMonth) {
      principal += prepayAmount;
    }

    balance = Math.max(0, balance - principal);
    totalInterestWithPrepay += interest;
    newTenureMonths = m;
  }

  const interestSaved = Math.max(0, base.totalInterest - totalInterestWithPrepay);
  const monthsSaved = Math.max(0, tenureYears * 12 - newTenureMonths);

  return {
    originalInterest: base.totalInterest,
    newInterest: Math.round(totalInterestWithPrepay),
    interestSaved: Math.round(interestSaved),
    originalMonths: tenureYears * 12,
    newMonths: newTenureMonths,
    monthsSaved,
  };
}

export function calculateLoanRefinance(existingBalance: number, currentRate: number, remainingMonths: number, newRate: number, newTenureMonths: number, refinanceFees: number) {
  const currentEMI = calculateEMI({ loanAmount: existingBalance, annualInterestRate: currentRate, tenure: remainingMonths, tenureUnit: 'months' });
  const newEMI = calculateEMI({ loanAmount: existingBalance + refinanceFees, annualInterestRate: newRate, tenure: newTenureMonths, tenureUnit: 'months' });

  const currentTotalRemaining = currentEMI.monthlyEmi * remainingMonths;
  const newTotalPayment = newEMI.monthlyEmi * newTenureMonths;
  const netSavings = currentTotalRemaining - newTotalPayment;

  return {
    currentEmi: currentEMI.monthlyEmi,
    newEmi: newEMI.monthlyEmi,
    monthlySavings: Math.round((currentEMI.monthlyEmi - newEMI.monthlyEmi) * 100) / 100,
    netLifetimeSavings: Math.round(netSavings),
    isBeneficial: netSavings > 0,
  };
}

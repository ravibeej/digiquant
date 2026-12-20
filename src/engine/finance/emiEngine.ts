export interface EMIInput {
  loanAmount: number;
  annualInterestRate: number;
  tenure: number;
  tenureUnit: 'years' | 'months';
}

export interface EMIAmortizationRow {
  month: number;
  emi: number;
  principalPaid: number;
  interestPaid: number;
  balance: number;
}

export interface EMIResult {
  monthlyEmi: number;
  totalInterest: number;
  totalPayment: number;
  principalAmount: number;
  schedule: EMIAmortizationRow[];
}

export function calculateEMI(input: EMIInput): EMIResult {
  const P = Math.max(0, input.loanAmount || 0);
  const annualRate = Math.max(0, input.annualInterestRate || 0);
  const N = Math.max(0, input.tenureUnit === 'years' ? (input.tenure || 0) * 12 : (input.tenure || 0));

  if (P === 0 || N === 0) {
    return {
      monthlyEmi: 0,
      totalInterest: 0,
      totalPayment: P,
      principalAmount: P,
      schedule: [],
    };
  }

  if (annualRate === 0) {
    const monthlyEmi = P / N;
    const schedule: EMIAmortizationRow[] = [];
    let balance = P;
    for (let m = 1; m <= Math.min(N, 120); m++) {
      balance = Math.max(0, balance - monthlyEmi);
      schedule.push({
        month: m,
        emi: Math.round(monthlyEmi * 100) / 100,
        principalPaid: Math.round(monthlyEmi * 100) / 100,
        interestPaid: 0,
        balance: Math.round(balance * 100) / 100,
      });
    }
    return {
      monthlyEmi: Math.round(monthlyEmi * 100) / 100,
      totalInterest: 0,
      totalPayment: P,
      principalAmount: P,
      schedule,
    };
  }

  const R = annualRate / 12 / 100;
  const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
  const totalPayment = emi * N;
  const totalInterest = totalPayment - P;

  const schedule: EMIAmortizationRow[] = [];
  let balance = P;
  for (let m = 1; m <= Math.min(N, 120); m++) {
    const interestPaid = balance * R;
    const principalPaid = emi - interestPaid;
    balance = Math.max(0, balance - principalPaid);
    schedule.push({
      month: m,
      emi: Math.round(emi * 100) / 100,
      principalPaid: Math.round(principalPaid * 100) / 100,
      interestPaid: Math.round(interestPaid * 100) / 100,
      balance: Math.round(balance * 100) / 100,
    });
  }

  return {
    monthlyEmi: Math.round(emi * 100) / 100,
    totalInterest: Math.round(totalInterest * 100) / 100,
    totalPayment: Math.round(totalPayment * 100) / 100,
    principalAmount: P,
    schedule,
  };
}

export function calculateAmortizationSchedule(input: EMIInput) {
  return calculateEMI(input).schedule;
}

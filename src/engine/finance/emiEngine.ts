export interface EMIInput {
  loanAmount: number;
  annualInterestRate: number;
  tenure: number;
  tenureUnit: 'years' | 'months';
  rateType?: 'reducing' | 'flat';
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
  rateType: 'reducing' | 'flat';
  effectiveAnnualRate: number;
  schedule: EMIAmortizationRow[];
}

function solveEffectiveReducingRate(P: number, N: number, targetEmi: number): number {
  if (P <= 0 || N <= 0 || targetEmi * N <= P) return 0;
  let low = 0;
  let high = 200; // up to 200% APR
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    const r = mid / 12 / 100;
    const factor = Math.pow(1 + r, N);
    const estEmi = (P * r * factor) / (factor - 1);
    if (estEmi < targetEmi) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return Math.round(((low + high) / 2) * 100) / 100;
}

export function calculateEMI(input: EMIInput): EMIResult {
  const P = Math.max(0, input.loanAmount || 0);
  const annualRate = Math.max(0, input.annualInterestRate || 0);
  const N = Math.max(0, Math.round(input.tenureUnit === 'years' ? (input.tenure || 0) * 12 : (input.tenure || 0)));
  const rateType: 'reducing' | 'flat' = input.rateType === 'flat' ? 'flat' : 'reducing';

  if (P === 0 || N === 0) {
    return {
      monthlyEmi: 0,
      totalInterest: 0,
      totalPayment: P,
      principalAmount: P,
      rateType,
      effectiveAnnualRate: 0,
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
      rateType,
      effectiveAnnualRate: 0,
      schedule,
    };
  }

  // Flat Interest Rate mode (common for 2-wheelers, bikes, showroom & NBFC loans)
  if (rateType === 'flat') {
    const years = N / 12;
    const totalInterest = P * (annualRate / 100) * years;
    const totalPayment = P + totalInterest;
    const emi = totalPayment / N;
    const monthlyPrincipal = P / N;
    const monthlyInterest = totalInterest / N;
    const effectiveAnnualRate = solveEffectiveReducingRate(P, N, emi);

    const schedule: EMIAmortizationRow[] = [];
    let balance = P;
    for (let m = 1; m <= Math.min(N, 120); m++) {
      balance = Math.max(0, balance - monthlyPrincipal);
      schedule.push({
        month: m,
        emi: Math.round(emi * 100) / 100,
        principalPaid: Math.round(monthlyPrincipal * 100) / 100,
        interestPaid: Math.round(monthlyInterest * 100) / 100,
        balance: Math.round(balance * 100) / 100,
      });
    }

    return {
      monthlyEmi: Math.round(emi * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      totalPayment: Math.round(totalPayment * 100) / 100,
      principalAmount: P,
      rateType: 'flat',
      effectiveAnnualRate,
      schedule,
    };
  }

  // Reducing Balance mode (standard RBI bank formula for Home, Car & Personal loans)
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
    rateType: 'reducing',
    effectiveAnnualRate: Math.round(annualRate * 100) / 100,
    schedule,
  };
}

export function calculateAmortizationSchedule(input: EMIInput) {
  return calculateEMI(input).schedule;
}

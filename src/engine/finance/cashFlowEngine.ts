export interface CashFlowDateItem {
  date: string;
  amount: number;
}

export function calculateROI(gain: number, cost: number) {
  const g = gain || 0;
  const c = cost || 0;
  if (c === 0) return { roiPercent: 0, netProfit: g };
  const roi = ((g - c) / c) * 100;
  return {
    roiPercent: Math.round(roi * 100) / 100,
    netProfit: Math.round((g - c) * 100) / 100,
  };
}

export function calculateNPV(discountRatePercent: number, cashFlows: number[]) {
  const r = (discountRatePercent || 0) / 100;
  let npv = 0;
  cashFlows.forEach((cf, t) => {
    npv += cf / Math.pow(1 + r, t);
  });
  return { npv: Math.round(npv * 100) / 100 };
}

export function calculateIRR(cashFlows: number[], maxIterations: number = 1000, tolerance: number = 1e-6) {
  if (!cashFlows || cashFlows.length < 2) return { irrPercent: 0 };
  let guess = 0.1;

  for (let i = 0; i < maxIterations; i++) {
    let npv = 0;
    let dNpv = 0;
    for (let t = 0; t < cashFlows.length; t++) {
      const cf = cashFlows[t];
      const denom = Math.pow(1 + guess, t);
      npv += cf / denom;
      if (t > 0) {
        dNpv -= (t * cf) / Math.pow(1 + guess, t + 1);
      }
    }
    if (Math.abs(npv) < tolerance) {
      return { irrPercent: Math.round(guess * 10000) / 100 };
    }
    if (Math.abs(dNpv) < 1e-10) break;
    guess -= npv / dNpv;
    if (guess <= -1) guess = -0.99;
  }
  return { irrPercent: Math.round(guess * 10000) / 100 };
}

export function calculateXNPV(ratePercent: number, cashFlows: CashFlowDateItem[]) {
  if (!cashFlows || cashFlows.length === 0) return { xnpv: 0 };
  const r = (ratePercent || 0) / 100;
  const d0 = new Date(cashFlows[0].date).getTime();
  let xnpv = 0;

  cashFlows.forEach(item => {
    const dt = (new Date(item.date).getTime() - d0) / (1000 * 60 * 60 * 24 * 365);
    xnpv += item.amount / Math.pow(1 + r, dt);
  });
  return { xnpv: Math.round(xnpv * 100) / 100 };
}

export function calculateXIRR(cashFlows: CashFlowDateItem[]) {
  if (!cashFlows || cashFlows.length < 2) return { xirrPercent: 0 };
  const d0 = new Date(cashFlows[0].date).getTime();
  let rate = 0.1;

  for (let iter = 0; iter < 500; iter++) {
    let f = 0;
    let df = 0;
    for (const cf of cashFlows) {
      const dt = (new Date(cf.date).getTime() - d0) / (1000 * 60 * 60 * 24 * 365);
      const denom = Math.pow(1 + rate, dt);
      f += cf.amount / denom;
      if (dt !== 0) {
        df -= (dt * cf.amount) / Math.pow(1 + rate, dt + 1);
      }
    }
    if (Math.abs(f) < 1e-5) {
      return { xirrPercent: Math.round(rate * 10000) / 100 };
    }
    if (Math.abs(df) < 1e-12) break;
    rate -= f / df;
    if (rate <= -0.99) rate = -0.98;
  }
  return { xirrPercent: Math.round(rate * 10000) / 100 };
}

export function calculatePaybackPeriod(initialCost: number, annualCashInflows: number[]) {
  let remaining = initialCost;
  let period = 0;

  for (let i = 0; i < annualCashInflows.length; i++) {
    const flow = annualCashInflows[i];
    if (remaining <= flow) {
      period += remaining / (flow || 1);
      remaining = 0;
      break;
    }
    remaining -= flow;
    period += 1;
  }

  return {
    paybackPeriodYears: Math.round(period * 100) / 100,
    isRecovered: remaining === 0,
  };
}

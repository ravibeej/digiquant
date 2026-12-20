export function calculateProfitLoss(costPrice: number, sellingPrice: number) {
  const cp = Math.max(0, costPrice || 0);
  const sp = Math.max(0, sellingPrice || 0);

  const difference = sp - cp;
  const isProfit = difference >= 0;
  const percentage = cp > 0 ? (Math.abs(difference) / cp) * 100 : 0;

  return {
    costPrice: cp,
    sellingPrice: sp,
    difference: Math.round(Math.abs(difference) * 100) / 100,
    percentage: Math.round(percentage * 100) / 100,
    isProfit,
    marginPercentage: sp > 0 ? Math.round(((sp - cp) / sp) * 10000) / 100 : 0,
  };
}

export function calculateDiscount(originalPrice: number, discountPercent: number) {
  const p = Math.max(0, originalPrice || 0);
  const d = Math.max(0, discountPercent || 0);

  const discountAmount = (p * d) / 100;
  const finalPrice = Math.max(0, p - discountAmount);

  return {
    originalPrice: p,
    discountAmount: Math.round(discountAmount * 100) / 100,
    finalPrice: Math.round(finalPrice * 100) / 100,
  };
}

export function calculateMargin(cost: number, revenue: number) {
  const c = Math.max(0, cost || 0);
  const r = Math.max(0, revenue || 0);
  const grossProfit = r - c;
  const margin = r > 0 ? (grossProfit / r) * 100 : 0;
  const markup = c > 0 ? (grossProfit / c) * 100 : 0;

  return {
    cost: c,
    revenue: r,
    grossProfit: Math.round(grossProfit * 100) / 100,
    grossMarginPercent: Math.round(margin * 100) / 100,
    markupPercent: Math.round(markup * 100) / 100,
  };
}

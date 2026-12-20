export function calculateGST(amount: number, gstRate: number, type: 'exclusive' | 'inclusive' = 'exclusive') {
  const A = Math.max(0, amount || 0);
  const R = Math.max(0, gstRate || 0);

  if (type === 'exclusive') {
    const gstAmount = (A * R) / 100;
    const totalAmount = A + gstAmount;
    const cgst = gstAmount / 2;
    const sgst = gstAmount / 2;
    return {
      netAmount: A,
      gstAmount: Math.round(gstAmount * 100) / 100,
      totalAmount: Math.round(totalAmount * 100) / 100,
      cgst: Math.round(cgst * 100) / 100,
      sgst: Math.round(sgst * 100) / 100,
    };
  } else {
    const netAmount = (A * 100) / (100 + R);
    const gstAmount = A - netAmount;
    const cgst = gstAmount / 2;
    const sgst = gstAmount / 2;
    return {
      netAmount: Math.round(netAmount * 100) / 100,
      gstAmount: Math.round(gstAmount * 100) / 100,
      totalAmount: A,
      cgst: Math.round(cgst * 100) / 100,
      sgst: Math.round(sgst * 100) / 100,
    };
  }
}

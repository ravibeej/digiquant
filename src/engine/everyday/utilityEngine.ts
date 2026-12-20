export function calculateFuelCost(distanceKm: number, fuelEfficiencyKmpl: number, fuelPricePerLiter: number) {
  const dist = Math.max(0, distanceKm || 0);
  const eff = Math.max(0.1, fuelEfficiencyKmpl || 15);
  const price = Math.max(0, fuelPricePerLiter || 0);

  const fuelConsumed = dist / eff;
  const totalCost = fuelConsumed * price;

  return {
    fuelConsumedLiters: Math.round(fuelConsumed * 100) / 100,
    totalFuelCost: Math.round(totalCost * 100) / 100,
    costPerKm: dist > 0 ? Math.round((totalCost / dist) * 100) / 100 : 0,
  };
}

export function calculateSplitBill(totalBill: number, tipPercent: number, numberOfPeople: number) {
  const bill = Math.max(0, totalBill || 0);
  const tip = Math.max(0, tipPercent || 0);
  const n = Math.max(1, numberOfPeople || 1);

  const tipAmount = (bill * tip) / 100;
  const grandTotal = bill + tipAmount;
  const perPerson = grandTotal / n;

  return {
    tipAmount: Math.round(tipAmount * 100) / 100,
    grandTotal: Math.round(grandTotal * 100) / 100,
    perPersonAmount: Math.round(perPerson * 100) / 100,
  };
}

export function calculateElectricityCost(powerWatts: number, hoursPerDay: number, costPerKwh: number, days: number = 30) {
  const p = Math.max(0, powerWatts || 0);
  const h = Math.max(0, hoursPerDay || 0);
  const rate = Math.max(0, costPerKwh || 0);

  const totalKwh = (p * h * days) / 1000;
  const totalCost = totalKwh * rate;

  return {
    totalKwh: Math.round(totalKwh * 100) / 100,
    totalCost: Math.round(totalCost * 100) / 100,
    dailyCost: days > 0 ? Math.round((totalCost / days) * 100) / 100 : 0,
  };
}

export function calculateGPA(grades: { credits: number; gradePoint: number }[]) {
  if (!grades || grades.length === 0) return { gpa: 0, totalCredits: 0 };
  let totalPoints = 0;
  let totalCredits = 0;

  grades.forEach(g => {
    const cred = Math.max(0, g.credits || 0);
    const pt = Math.max(0, g.gradePoint || 0);
    totalPoints += cred * pt;
    totalCredits += cred;
  });

  const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;

  return {
    gpa: Math.round(gpa * 100) / 100,
    totalCredits,
  };
}

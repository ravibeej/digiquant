export function calculateBMI(heightVal: number, heightUnit: 'cm' | 'm' | 'in' | 'ft', weightVal: number, weightUnit: 'kg' | 'lbs') {
  let heightMeters = heightVal;
  if (heightUnit === 'cm') heightMeters = heightVal / 100;
  if (heightUnit === 'in') heightMeters = heightVal * 0.0254;
  if (heightUnit === 'ft') heightMeters = heightVal * 0.3048;

  let weightKg = weightVal;
  if (weightUnit === 'lbs') weightKg = weightVal * 0.453592;

  if (heightMeters <= 0 || weightKg <= 0) {
    return { bmi: 0, category: 'Unknown', healthyRange: '18.5 - 24.9' };
  }

  const bmi = weightKg / (heightMeters * heightMeters);
  let category = 'Normal';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal weight';
  else if (bmi < 30) category = 'Overweight';
  else category = 'Obese';

  return {
    bmi: Math.round(bmi * 10) / 10,
    category,
    healthyRange: `${Math.round(18.5 * heightMeters * heightMeters * 10) / 10} kg - ${Math.round(24.9 * heightMeters * heightMeters * 10) / 10} kg`,
  };
}

export function calculateBMR(age: number, gender: 'male' | 'female', heightCm: number, weightKg: number) {
  const a = Math.max(1, age || 25);
  const h = Math.max(1, heightCm || 170);
  const w = Math.max(1, weightKg || 70);

  // Mifflin-St Jeor Formula
  let mifflin = 10 * w + 6.25 * h - 5 * a;
  if (gender === 'male') mifflin += 5;
  else mifflin -= 161;

  // Harris-Benedict Formula
  let harris = 0;
  if (gender === 'male') {
    harris = 88.362 + 13.397 * w + 4.799 * h - 5.677 * a;
  } else {
    harris = 447.593 + 9.247 * w + 3.098 * h - 4.330 * a;
  }

  return {
    selectedBmr: Math.round(mifflin),
    mifflinStJeor: Math.round(mifflin),
    harrisBenedict: Math.round(harris),
    sedentary: Math.round(mifflin * 1.2),
    lightActive: Math.round(mifflin * 1.375),
    moderateActive: Math.round(mifflin * 1.55),
    veryActive: Math.round(mifflin * 1.725),
  };
}

export function calculateCalories(bmr: number, activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'extra', goal: 'maintain' | 'mild_loss' | 'loss' | 'gain') {
  let multiplier = 1.2;
  if (activityLevel === 'light') multiplier = 1.375;
  if (activityLevel === 'moderate') multiplier = 1.55;
  if (activityLevel === 'active') multiplier = 1.725;
  if (activityLevel === 'extra') multiplier = 1.9;

  const tdee = bmr * multiplier;
  let target = tdee;
  if (goal === 'mild_loss') target -= 250;
  if (goal === 'loss') target -= 500;
  if (goal === 'gain') target += 500;

  return {
    tdee: Math.round(tdee),
    targetCalories: Math.round(Math.max(1000, target)),
  };
}

export function calculateBodyFat(gender: 'male' | 'female', waistCm: number, neckCm: number, heightCm: number, hipCm: number = 0) {
  const w = waistCm;
  const n = neckCm;
  const h = heightCm;
  const hip = hipCm;

  if (w <= 0 || n <= 0 || h <= 0) return { bodyFatPercent: 0, category: 'Unknown' };

  let bf = 0;
  if (gender === 'male') {
    bf = 495 / (1.0324 - 0.19077 * Math.log10(Math.max(1, w - n)) + 0.15456 * Math.log10(h)) - 450;
  } else {
    bf = 495 / (1.29579 - 0.35004 * Math.log10(Math.max(1, w + hip - n)) + 0.22100 * Math.log10(h)) - 450;
  }

  bf = Math.max(2, Math.min(60, bf));
  return {
    bodyFatPercent: Math.round(bf * 10) / 10,
    category: bf < 14 ? 'Athletic' : bf < 24 ? 'Fitness/Normal' : 'Higher body fat',
  };
}

export function calculateIdealWeight(gender: 'male' | 'female', heightCm: number) {
  const inchesOver5Feet = Math.max(0, (heightCm - 152.4) / 2.54);
  let devine = 0;
  let robinson = 0;

  if (gender === 'male') {
    devine = 50 + 2.3 * inchesOver5Feet;
    robinson = 52 + 1.9 * inchesOver5Feet;
  } else {
    devine = 45.5 + 2.3 * inchesOver5Feet;
    robinson = 49 + 1.7 * inchesOver5Feet;
  }

  return {
    idealWeightKg: Math.round(devine * 10) / 10,
    robinsonFormulaKg: Math.round(robinson * 10) / 10,
  };
}

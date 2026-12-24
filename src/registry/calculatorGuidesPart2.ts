import { CalculatorGuide } from './calculatorGuidesPart1';

export const GUIDES_PART_2: Record<string, CalculatorGuide> = {
  // === 4. HEALTH & FITNESS (8) ===
  'bmi-calculator': {
    formula: 'BMI = Weight (kg) ÷ [Height (m)]²',
    formulaNote: 'WHO adult ranges: Underweight < 18.5 • Normal 18.5–24.9 • Overweight 25–29.9 • Obese ≥ 30.',
    exampleTitle: 'Person weighing 70 kg with height 175 cm',
    exampleInputs: 'Weight: 70 kg • Height: 175 cm (1.75 m)',
    exampleResult: 'BMI: 22.9 (Normal weight range)',
    howToUse: [
      'Choose cm or Feet & Inches for height.',
      'Enter body weight in kilograms.',
      'Review BMI score, category, and healthy target range.',
    ],
    steps: [
      'Convert height to meters: 175 ÷ 100 = 1.75 m.',
      'Square height: 1.75 × 1.75 = 3.0625 m².',
      'Divide: 70 ÷ 3.0625 = 22.86 ≈ 22.9.',
    ],
  },
  'bmr-calculator': {
    formula: 'Male: 10W + 6.25H − 5A + 5  |  Female: 10W + 6.25H − 5A − 161',
    formulaNote: 'Mifflin-St Jeor equation estimating calories burned at complete rest (W = kg, H = cm, A = years).',
    exampleTitle: '30-year-old male, 70 kg, 175 cm',
    exampleInputs: 'Gender: Male • Age: 30 • Weight: 70 kg • Height: 175 cm',
    exampleResult: 'Resting BMR ≈ 1,649 kcal/day',
    howToUse: [
      'Select gender and enter age, weight (kg), and height (cm).',
      'Read daily resting calorie expenditure immediately.',
    ],
    steps: [
      '10 × 70 = 700 and 6.25 × 175 = 1,093.75.',
      'Subtract 5 × 30 = 150 and add 5.',
      '700 + 1,093.75 − 150 + 5 = 1,648.75 ≈ 1,649 kcal/day.',
    ],
  },
  'calorie-calculator': {
    formula: 'TDEE = BMR × Activity Factor (1.2 to 1.9)',
    formulaNote: 'Sedentary 1.2 • Light 1.375 • Moderate 1.55 • Very Active 1.725 • Athlete 1.9.',
    exampleTitle: 'Male with BMR 1,649 kcal and Moderate exercise',
    exampleInputs: 'BMR: 1,649 kcal • Activity: Moderate (1.55×)',
    exampleResult: 'Maintenance Calories ≈ 2,556 kcal/day',
    howToUse: [
      'Enter age, gender, weight, height, and activity level.',
      'Review maintenance, gentle deficit, and surplus targets.',
    ],
    steps: [
      'Calculate resting BMR = 1,649 kcal/day.',
      'Multiply by moderate factor 1.55 = 2,555.95 kcal/day.',
      'Subtract ~400–500 kcal for gradual sustainable fat loss.',
    ],
  },
  'body-fat-calculator': {
    formula: 'US Navy Method using log₁₀(Waist, Neck, Hip, Height)',
    formulaNote: 'Estimates subcutaneous body fat % from tape measurements.',
    exampleTitle: 'Male: Waist 86 cm, Neck 38 cm, Height 175 cm',
    exampleInputs: 'Gender: Male • Waist: 86 • Neck: 38 • Height: 175',
    exampleResult: 'Estimated Body Fat ≈ 17.7% (Fitness / Average border)',
    howToUse: [
      'Select gender and measure neck, waist (and hip for females) in cm.',
      'Enter height in cm and check estimated body fat %.',
    ],
    steps: [
      'Compute Waist − Neck = 86 − 38 = 48 cm.',
      'Apply US Navy formula: 495 ÷ [1.0324 − 0.19077·log₁₀(48) + 0.15456·log₁₀(175)] − 450.',
      'Evaluates to 17.71% estimated body fat.',
    ],
  },
  'ideal-weight-calculator': {
    formula: 'Devine Formula (Male): 50 kg + 2.3 × (in − 60)  |  Female: 45.5 kg + 2.3 × (in − 60)',
    formulaNote: 'Gives a classic clinical reference weight based on height above 5 feet (60 inches).',
    exampleTitle: 'Ideal reference weight for a 175 cm (68.9 in) male',
    exampleInputs: 'Gender: Male • Height: 175 cm',
    exampleResult: 'Devine Reference ≈ 70.5 kg',
    howToUse: [
      'Select gender and enter your height in cm.',
      'Compare Devine weight with healthy BMI weight range.',
    ],
    steps: [
      'Convert 175 cm to inches: 175 ÷ 2.54 = 68.9 in.',
      'Inches above 60: 8.9 in.',
      '50 + (2.3 × 8.9) = 50 + 20.47 ≈ 70.5 kg.',
    ],
  },
  'water-intake-calculator': {
    formula: 'Daily Liters ≈ Weight (kg) × 0.035 + Exercise Adjustment',
    formulaNote: 'Individual needs vary with climate, sweat rate, and diet.',
    exampleTitle: '70 kg adult exercising 30 minutes daily',
    exampleInputs: 'Weight: 70 kg • Workout: 30 min • Moderate climate',
    exampleResult: 'Suggested Intake ≈ 2.8–3.0 Liters/day',
    howToUse: [
      'Enter body weight (kg), daily exercise minutes, and climate.',
      'Adjust higher during hot Indian summers or heavy sweating.',
    ],
    steps: [
      'Baseline: 70 × 0.035 = 2.45 L.',
      'Add ~0.35 L per 30 min workout = 2.80 L.',
    ],
  },
  'target-heart-rate-calculator': {
    formula: 'Max HR = 220 − Age  |  Karvonen: [(Max − Rest) × %] + Rest',
    formulaNote: 'Moderate cardio typically targets 50%–70% of heart rate reserve.',
    exampleTitle: '28-year-old with resting heart rate 65 bpm',
    exampleInputs: 'Age: 28 • Resting HR: 65 bpm',
    exampleResult: 'Max HR: 192 bpm • Aerobic Zone: ~141–167 bpm',
    howToUse: [
      'Enter your age and morning resting pulse (bpm).',
      'Check warm-up, fat-burn, and aerobic workout zones.',
    ],
    steps: [
      'Max HR = 220 − 28 = 192 bpm.',
      'Reserve HR = 192 − 65 = 127 bpm.',
      '60% target = (127 × 0.60) + 65 ≈ 141 bpm.',
    ],
  },
  'macro-nutrient-calculator': {
    formula: 'Protein & Carbs = 4 kcal/g  |  Fat = 9 kcal/g',
    formulaNote: 'Balanced split example: 30% Protein, 40% Carbs, 30% Fat.',
    exampleTitle: 'Daily target of 2,200 kcal (Balanced split)',
    exampleInputs: 'Calories: 2,200 kcal • Split: Balanced (30/40/30)',
    exampleResult: 'Protein: 165 g • Carbs: 220 g • Fat: 73 g',
    howToUse: [
      'Enter your daily calorie target.',
      'Select Balanced, High-Protein, or Low-Carb preset.',
      'Read daily grams of protein, carbs, and healthy fats.',
    ],
    steps: [
      'Protein: 30% of 2,200 = 660 kcal ÷ 4 = 165 g.',
      'Carbs: 40% of 2,200 = 880 kcal ÷ 4 = 220 g.',
      'Fat: 30% of 2,200 = 660 kcal ÷ 9 ≈ 73 g.',
    ],
  },

  // === 5. CONVERSION (11) ===
  'currency-converter': {
    formula: 'Converted = Amount × (Target FX Rate ÷ Source FX Rate)',
    formulaNote: 'Fetches live free public FX rates (ExchangeRate-API + jsDelivr fallback) cached 1 hr locally.',
    exampleTitle: 'Convert $100 USD to INR (at ₹92.58 reference rate)',
    exampleInputs: 'Amount: 100 • From: USD • To: INR',
    exampleResult: '≈ ₹9,258 INR (auto-updates live)',
    howToUse: [
      'Enter amount, pick source and target currencies.',
      'Use Swap to reverse instantly or Refresh for latest live rates.',
    ],
    steps: [
      'Retrieve latest live mid-market rate.',
      'Multiply source amount by cross rate.',
      'Note banks add forex markup on actual card/wire transfers.',
    ],
  },
  'length-converter': {
    formula: '1 km = 1,000 m  |  1 m = 3.28084 ft  |  1 mi = 1.60934 km',
    formulaNote: 'Converts through base SI meter (m) for consistent accuracy.',
    exampleTitle: 'Convert 5 meters to feet',
    exampleInputs: 'Value: 5 • From: Meters • To: Feet',
    exampleResult: '16.4042 ft',
    howToUse: [
      'Enter length value and pick From / To units.',
      'Instant metric-to-imperial conversion appears immediately.',
    ],
    steps: [
      'Base meters = 5 m.',
      'Multiply by 3.28084 ft/m = 16.4042 ft.',
    ],
  },
  'weight-converter': {
    formula: '1 kg = 1,000 g = 2.20462 lb  |  1 ton = 1,000 kg',
    formulaNote: 'Exact avoirdupois pound definition: 1 lb = 0.45359237 kg.',
    exampleTitle: 'Convert 10 kg to pounds (lbs)',
    exampleInputs: 'Value: 10 • From: kg • To: lb',
    exampleResult: '22.0462 lb',
    howToUse: [
      'Enter weight value and choose From / To units.',
      'Read exact converted mass instantaneously.',
    ],
    steps: [
      '10 ÷ 0.45359237 = 22.0462 lb.',
    ],
  },
  'temperature-converter': {
    formula: '°F = (°C × 9/5) + 32  |  K = °C + 273.15',
    formulaNote: 'Unlike linear units, temperature uses affine offset scaling.',
    exampleTitle: 'Convert 100 °C (water boiling point) to °F and K',
    exampleInputs: 'Value: 100 • From: °C • To: °F',
    exampleResult: '212 °F (and 373.15 K)',
    howToUse: [
      'Enter temperature and pick Celsius, Fahrenheit, or Kelvin.',
      'Check converted value cleanly including negatives.',
    ],
    steps: [
      'Multiply: 100 × (9 ÷ 5) = 180.',
      'Add 32: 180 + 32 = 212 °F.',
    ],
  },
  'area-converter': {
    formula: '1 Acre = 43,560 sq ft  |  1 Hectare = 10,000 sq m  |  1 Gaj = 9 sq ft',
    formulaNote: 'Essential for Indian residential plots, agricultural land, and property deeds.',
    exampleTitle: 'Convert 1,000 sq ft to sq meters',
    exampleInputs: 'Value: 1,000 • From: sq ft • To: sq m',
    exampleResult: '≈ 92.903 sq m (≈ 111.11 sq yd / Gaj)',
    howToUse: [
      'Enter plot/floor area value.',
      'Choose sq ft, sq m, sq yd (Gaj), sq km, Acre, or Hectare.',
    ],
    steps: [
      '1 sq ft = 0.092903 sq m.',
      '1,000 × 0.092903 = 92.903 sq m.',
    ],
  },
  'speed-converter': {
    formula: '1 km/h = 0.621371 mph = 0.277778 m/s  |  1 knot = 1.852 km/h',
    formulaNote: 'Converts highway, aviation, and physics speeds accurately.',
    exampleTitle: 'Convert 100 km/h to mph',
    exampleInputs: 'Value: 100 • From: km/h • To: mph',
    exampleResult: '62.1371 mph (27.78 m/s)',
    howToUse: [
      'Enter speed magnitude and select From / To units.',
      'Instant reading for km/h, mph, m/s, and knots.',
    ],
    steps: [
      '100 ÷ 1.609344 = 62.1371 mph.',
    ],
  },
  'volume-converter': {
    formula: '1 US Gal = 3.78541 L  |  1 m³ = 1,000 L  |  1 L = 1,000 mL',
    formulaNote: 'Uses exact US liquid gallon, quart, pint, cup, and cubic meter factors.',
    exampleTitle: 'Convert 10 Liters to US Gallons',
    exampleInputs: 'Value: 10 • From: L • To: gal',
    exampleResult: '≈ 2.6417 US Gallons',
    howToUse: [
      'Enter liquid volume and pick From / To units.',
      'Useful for fuel, cooking, and water tank sizing.',
    ],
    steps: [
      '10 ÷ 3.78541 = 2.6417 gal.',
    ],
  },
  'data-converter': {
    formula: 'Binary Base-1024: 1 KB = 1,024 B  |  1 MB = 1,024 KB  |  1 GB = 1,024 MB',
    formulaNote: 'Operating systems report binary sizes (1024), while storage labels often use decimal (1000).',
    exampleTitle: 'Convert 1 GB to Megabytes (MB)',
    exampleInputs: 'Value: 1 • From: GB • To: MB',
    exampleResult: '1,024 MB',
    howToUse: [
      'Enter file or drive capacity.',
      'Pick Bytes, KB, MB, GB, or TB.',
    ],
    steps: [
      '1 GB × 1,024 = 1,024 MB.',
    ],
  },
  'energy-converter': {
    formula: '1 kWh = 3,600 kJ  |  1 kcal = 4.184 kJ  |  1 kJ = 1,000 J',
    formulaNote: 'Bridges electrical energy (kWh), food energy (kcal), and physics (Joules).',
    exampleTitle: 'Convert 1 kWh (1 electricity unit) to kJ',
    exampleInputs: 'Value: 1 • From: kWh • To: kJ',
    exampleResult: '3,600 kJ (≈ 860.42 kcal)',
    howToUse: [
      'Enter energy value and pick J, kJ, cal, kcal, or kWh.',
    ],
    steps: [
      '1 kWh = 1,000 W × 3,600 s = 3,600,000 J = 3,600 kJ.',
    ],
  },
  'pressure-converter': {
    formula: '1 atm = 101.325 kPa = 1.01325 bar = 14.6959 psi',
    formulaNote: 'Commonly used for tyre pressure (psi/bar) and engineering (Pa/kPa).',
    exampleTitle: 'Convert 1 bar to psi',
    exampleInputs: 'Value: 1 • From: bar • To: psi',
    exampleResult: '14.5038 psi',
    howToUse: [
      'Enter pressure value and pick Pa, kPa, bar, psi, or atm.',
    ],
    steps: [
      '1 bar = 100,000 Pa ÷ 6,894.76 Pa/psi = 14.5038 psi.',
    ],
  },
  'power-converter': {
    formula: '1 hp = 745.7 W  |  1 kW = 1,000 W  |  1 W ≈ 3.41214 BTU/hr',
    formulaNote: 'Compares motor horsepower, solar/AC kilowatts, and cooling BTU/hr ratings.',
    exampleTitle: 'Convert 1 Horsepower (hp) to Watts',
    exampleInputs: 'Value: 1 • From: hp • To: W',
    exampleResult: '745.7 W (0.7457 kW)',
    howToUse: [
      'Enter power rating and select W, kW, MW, hp, or BTU/hr.',
    ],
    steps: [
      'Mechanical horsepower definition: 1 hp = 745.7 Watts.',
    ],
  },

  // === 6. DATE & TIME (6) ===
  'age-calculator': {
    formula: 'Exact Age = Target Date − Date of Birth (Leap-Year Adjusted)',
    formulaNote: 'Borrow days cleanly from previous month lengths (28/29/30/31).',
    exampleTitle: 'DOB: 15 May 1998 on 23 Dec 2026',
    exampleInputs: 'DOB: 1998-05-15 • Target: 2026-12-23',
    exampleResult: '28 Years, 7 Months, 8 Days',
    howToUse: [
      'Pick Date of Birth and Target Date.',
      'Check exact years, months, days, and total days lived.',
    ],
    steps: [
      'Years: 2026 − 1998 = 28; Months: 12 − 5 = 7; Days: 23 − 15 = 8.',
    ],
  },
  'date-difference-calculator': {
    formula: 'Days Between = |Date₂ − Date₁| ÷ 86,400,000 ms',
    formulaNote: 'Counts exact calendar days including leap days.',
    exampleTitle: 'Days from 1 Jan 2026 to 1 Apr 2026',
    exampleInputs: 'Start: 2026-01-01 • End: 2026-04-01',
    exampleResult: '90 Days (12 Weeks, 6 Days)',
    howToUse: [
      'Select Start Date and End Date.',
      'Read total days, weeks, and approximate months.',
    ],
    steps: [
      'Jan (30 left) + Feb (28) + Mar (31) + Apr (1) = 90 days.',
    ],
  },
  'date-add-subtract-calculator': {
    formula: 'Result Date = Start Date ± Offset (Days / Weeks / Months / Years)',
    formulaNote: 'Useful for warranty expiries, notice periods, and visa stays.',
    exampleTitle: 'Add 90 days to 1 Jan 2026',
    exampleInputs: 'Start: 2026-01-01 • Offset: +90 days',
    exampleResult: '1 Apr 2026',
    howToUse: [
      'Pick start date, enter offset number, choose unit and Add/Subtract.',
    ],
    steps: [
      'Advance calendar sequentially across month lengths to reach 1 Apr 2026.',
    ],
  },
  'business-days-calculator': {
    formula: 'Working Days = Total Days − Saturdays − Sundays',
    formulaNote: 'Excludes weekends (add public holidays separately if applicable).',
    exampleTitle: 'Working days across 2 full weeks (14 days)',
    exampleInputs: 'Start: Monday • End: Sunday (2 weeks later)',
    exampleResult: '10 Business Days (4 weekend days excluded)',
    howToUse: [
      'Pick project start and end dates.',
      'Read exact Mon–Fri working days count.',
    ],
    steps: [
      'Iterate each date between Start and End and count weekdays (Mon–Fri).',
    ],
  },
  'time-duration-calculator': {
    formula: 'Duration = (End HH:MM − Start HH:MM) mod 1,440 min',
    formulaNote: 'Safely wraps across midnight for night shifts.',
    exampleTitle: 'Work shift from 09:30 to 17:45',
    exampleInputs: 'Start: 09:30 • End: 17:45',
    exampleResult: '8 Hours 15 Minutes (8.25 decimal hours)',
    howToUse: [
      'Enter 24-hour Start Hour/Minute and End Hour/Minute.',
      'Check total hours, minutes, and decimal hours for timesheets.',
    ],
    steps: [
      'Start: 9×60 + 30 = 570 min; End: 17×60 + 45 = 1,065 min.',
      'Difference: 1,065 − 570 = 495 min = 8 h 15 m.',
    ],
  },
  'time-zone-converter': {
    formula: 'Target Time = Source Time − Source UTC Offset + Target UTC Offset',
    formulaNote: 'Supports IST (+5:30), UTC (+0), EST (−5), PST (−8), GST (+4), SGT (+8).',
    exampleTitle: 'Convert 14:00 IST to UTC',
    exampleInputs: 'Time: 14:00 • From: IST (+5:30) • To: UTC (+0:00)',
    exampleResult: '08:30 UTC (Same day)',
    howToUse: [
      'Enter hour (0–23), minute (0–59), From zone, and To zone.',
      'Read exact shifted clock time and day indicator.',
    ],
    steps: [
      'Subtract IST offset: 14:00 − 5:30 = 08:30 UTC.',
    ],
  },

  // === 7. EVERYDAY LIFE (6) ===
  'fuel-cost-calculator': {
    formula: 'Fuel Needed = Distance ÷ Mileage  |  Trip Cost = Fuel Needed × Price/L',
    formulaNote: 'Useful for budgeting road trips, commuting, and petrol vs diesel comparisons.',
    exampleTitle: '350 km trip, 18 km/L mileage, ₹100/L fuel',
    exampleInputs: 'Distance: 350 km • Mileage: 18 km/L • Price: ₹100/L',
    exampleResult: 'Fuel: 19.44 L • Total Cost: ₹1,944 (₹5.56/km)',
    howToUse: [
      'Enter trip distance (km), vehicle mileage (km/L), and fuel price (₹/L).',
      'Check fuel liters needed and per-km running cost.',
    ],
    steps: [
      'Fuel = 350 ÷ 18 = 19.44 L.',
      'Cost = 19.44 × 100 = ₹1,944.',
    ],
  },
  'split-bill-calculator': {
    formula: 'Per Person = [Bill × (1 + Tip/100)] ÷ People',
    formulaNote: 'Splits restaurant bills cleanly including optional service tip.',
    exampleTitle: '₹1,200 bill + 5% tip split among 4 friends',
    exampleInputs: 'Bill: ₹1,200 • Tip: 5% • People: 4',
    exampleResult: 'Total: ₹1,260 • Per Person: ₹315',
    howToUse: [
      'Enter total bill amount, tip percentage, and group size.',
      'Read exact share per person immediately.',
    ],
    steps: [
      'Tip = ₹1,200 × 5% = ₹60 → Total = ₹1,260.',
      'Divide by 4 = ₹315 each.',
    ],
  },
  'tip-calculator': {
    formula: 'Tip = Bill × (Tip% ÷ 100)  |  Total = Bill + Tip',
    formulaNote: 'Quickly calculate gratuity and optional equal split.',
    exampleTitle: '₹1,500 dinner with 10% tip split by 2',
    exampleInputs: 'Bill: ₹1,500 • Tip: 10% • People: 2',
    exampleResult: 'Tip: ₹150 • Total: ₹1,650 (₹825/person)',
    howToUse: [
      'Enter bill amount, desired tip %, and number of diners.',
    ],
    steps: [
      '10% of ₹1,500 = ₹150 → Total ₹1,650 ÷ 2 = ₹825 each.',
    ],
  },
  'electricity-usage-calculator': {
    formula: 'kWh = (Watts × Hours × Days) ÷ 1,000  |  Cost = kWh × Rate/Unit',
    formulaNote: '1 Indian electricity "unit" equals exactly 1 kWh (1,000 Watt-hours).',
    exampleTitle: '1,500 W AC running 4 hrs/day for 30 days at ₹8/unit',
    exampleInputs: 'Power: 1,500 W • Hours/day: 4 • Days: 30 • Tariff: ₹8/unit',
    exampleResult: 'Usage: 180 kWh (units) • Monthly Cost: ₹1,440',
    howToUse: [
      'Enter appliance wattage (W), daily hours, tariff (₹/kWh), and days.',
      'Check monthly unit consumption and rupee bill impact.',
    ],
    steps: [
      'Daily kWh = (1,500 × 4) ÷ 1,000 = 6 units.',
      '30 days = 180 units × ₹8 = ₹1,440.',
    ],
  },
  'gpa-calculator': {
    formula: 'GPA = Σ (Creditsᵢ × GradePointsᵢ) ÷ Σ Creditsᵢ',
    formulaNote: 'Credit-weighted average across all courses in a semester.',
    exampleTitle: 'Weighted GPA across 5 courses (16 total credits)',
    exampleInputs: '4:9, 3:8, 4:10, 3:7, 2:9 (credit:grade)',
    exampleResult: 'Weighted GPA = 8.69 / 10',
    howToUse: [
      'Enter credit:grade pairs separated by commas (e.g., 4:9, 3:8).',
      'Read exact credit-weighted SGPA/GPA.',
    ],
    steps: [
      'Weighted sum = 36 + 24 + 40 + 21 + 18 = 139.',
      'Total credits = 4 + 3 + 4 + 3 + 2 = 16 → 139 ÷ 16 = 8.69.',
    ],
  },
  'grade-calculator': {
    formula: 'Needed Final = [Target% − Current% × (1 − w)] ÷ w',
    formulaNote: 'Shows exact score needed on your remaining exam weight w.',
    exampleTitle: 'Current 78%, target 85%, final exam weight 30%',
    exampleInputs: 'Current: 78% • Target: 85% • Final Weight: 30%',
    exampleResult: 'Score Needed on Final ≈ 101.33% (stretch goal!)',
    howToUse: [
      'Enter current grade %, target overall %, and remaining final exam weight %.',
    ],
    steps: [
      'Current weighted contribution: 78 × 0.70 = 54.6%.',
      'Remaining needed: (85 − 54.6) ÷ 0.30 = 101.33%.',
    ],
  },

  // === 8. BUSINESS (9) ===
  'salary-calculator': {
    formula: 'Est. In-Hand = Gross CTC − PF − Taxes/Deductions',
    formulaNote: 'Helps translate annual offer-letter CTC into approximate monthly bank credit.',
    exampleTitle: '₹12,00,000 annual CTC (12% PF, 10% est. tax)',
    exampleInputs: 'CTC: ₹12,00,000 • PF: 12% • Est. Tax: 10%',
    exampleResult: 'Annual Net ≈ ₹9,36,000 • Monthly ≈ ₹78,000',
    howToUse: [
      'Enter annual CTC and adjust PF/tax percentage estimates.',
      'Always verify exact statutory deductions on your payslip.',
    ],
    steps: [
      'Total deductions: 22% of ₹12L = ₹2,64,000.',
      'Estimated net: ₹9,36,000 ÷ 12 = ₹78,000/month.',
    ],
  },
  'break-even-calculator': {
    formula: 'Break-Even Units = Fixed Costs ÷ (Price − Variable Cost)',
    formulaNote: 'Selling price minus variable cost is your unit Contribution Margin.',
    exampleTitle: 'Fixed ₹1,00,000, Price ₹1,200, Variable ₹700',
    exampleInputs: 'Fixed: ₹1,00,000 • Price: ₹1,200 • Variable: ₹700',
    exampleResult: 'Break-Even: 200 units (₹2,40,000 revenue)',
    howToUse: [
      'Enter total monthly fixed costs, selling price/unit, and variable cost/unit.',
    ],
    steps: [
      'Contribution margin = ₹1,200 − ₹700 = ₹500/unit.',
      'Units needed = ₹1,00,000 ÷ ₹500 = 200 units.',
    ],
  },
  'operating-leverage-calculator': {
    formula: 'DOL = Contribution Margin ÷ Operating Income (EBIT)',
    formulaNote: 'Higher DOL means profits swing faster when sales rise or fall.',
    exampleTitle: 'Revenue ₹10L, Variable ₹4.5L, Fixed ₹3L',
    exampleInputs: 'Sales: ₹10L • Var: ₹4.5L • Fixed: ₹3L',
    exampleResult: 'Contribution: ₹5.5L • EBIT: ₹2.5L • DOL: 2.20×',
    howToUse: [
      'Enter revenue, variable costs, and fixed costs.',
    ],
    steps: [
      'Contribution = ₹10L − ₹4.5L = ₹5.5L.',
      'EBIT = ₹5.5L − ₹3L = ₹2.5L → DOL = 5.5 ÷ 2.5 = 2.20×.',
    ],
  },
  'business-valuation-calculator': {
    formula: 'Enterprise Value = EBITDA × Multiple  |  Equity = EV − Debt + Cash',
    formulaNote: 'Illustrative multiple-based valuation benchmark for small businesses.',
    exampleTitle: 'EBITDA ₹25L × 6 multiple, Debt ₹5L, Cash ₹3L',
    exampleInputs: 'EBITDA: ₹25L • Multiple: 6× • Debt: ₹5L • Cash: ₹3L',
    exampleResult: 'EV: ₹1.50 Cr • Est. Equity Value: ₹1.48 Cr',
    howToUse: [
      'Enter annual EBITDA, industry multiple, total debt, and cash.',
    ],
    steps: [
      'Enterprise Value = ₹25L × 6 = ₹1.50 Cr.',
      'Equity Value = ₹1.50 Cr − ₹5L + ₹3L = ₹1.48 Cr.',
    ],
  },
  'contribution-margin-calculator': {
    formula: 'CM/Unit = Price − Variable Cost  |  CM Ratio = (CM ÷ Price) × 100',
    formulaNote: 'Shows how much each sale contributes toward paying fixed costs and profit.',
    exampleTitle: 'Price ₹1,200, Variable ₹700, 500 units sold',
    exampleInputs: 'Price: ₹1,200 • Var: ₹700 • Units: 500',
    exampleResult: 'CM/Unit: ₹500 (41.67%) • Total CM: ₹2,50,000',
    howToUse: [
      'Enter selling price, variable cost per unit, and volume.',
    ],
    steps: [
      'CM/Unit = ₹1,200 − ₹700 = ₹500.',
      'Ratio = (500 ÷ 1,200) × 100 = 41.67%.',
    ],
  },
  'revenue-growth-calculator': {
    formula: 'Growth % = [(Current Rev − Prior Rev) ÷ Prior Rev] × 100',
    formulaNote: 'Tracks quarter-over-quarter or year-over-year top-line expansion.',
    exampleTitle: 'Revenue grows from ₹10L to ₹13.5L',
    exampleInputs: 'Previous: ₹10,00,000 • Current: ₹13,50,000',
    exampleResult: 'Growth: +35% (+₹3,50,000)',
    howToUse: [
      'Enter previous period revenue and current period revenue.',
    ],
    steps: [
      '(13.5L − 10L) ÷ 10L × 100 = +35%.',
    ],
  },
  'cost-per-unit-calculator': {
    formula: 'Unit Cost = (Fixed Costs ÷ Units) + Variable Cost/Unit',
    formulaNote: 'Reveals economies of scale as production volume increases.',
    exampleTitle: 'Fixed ₹1L, Variable ₹50/unit, 1,000 units',
    exampleInputs: 'Fixed: ₹1,00,000 • Variable: ₹50 • Units: 1,000',
    exampleResult: 'Unit Cost: ₹150 (Total Cost: ₹1,50,000)',
    howToUse: [
      'Enter fixed overhead, per-unit variable cost, and units produced.',
    ],
    steps: [
      'Fixed per unit = ₹1,00,000 ÷ 1,000 = ₹100.',
      'Add variable cost ₹50 → ₹150/unit.',
    ],
  },
  'target-price-calculator': {
    formula: 'Selling Price = Cost ÷ (1 − Desired Margin% / 100)',
    formulaNote: 'Prevents underpricing caused by confusing markup with margin.',
    exampleTitle: 'Unit cost ₹600 targeting 25% profit margin',
    exampleInputs: 'Cost: ₹600 • Target Margin: 25%',
    exampleResult: 'Selling Price: ₹800 (Profit: ₹200/unit)',
    howToUse: [
      'Enter unit cost and desired profit margin % (below 100%).',
    ],
    steps: [
      'Divide: ₹600 ÷ (1 − 0.25) = ₹600 ÷ 0.75 = ₹800.',
    ],
  },
  'business-growth-calculator': {
    formula: 'CAGR % = [(End Revenue ÷ Start Revenue)^(1/Years) − 1] × 100',
    formulaNote: 'Converts multi-year revenue expansion into an annual growth pace.',
    exampleTitle: 'Revenue scales ₹10L → ₹50L in 5 years',
    exampleInputs: 'Start: ₹10L • End: ₹50L • Years: 5',
    exampleResult: 'Annualized Growth (CAGR): 37.97% p.a.',
    howToUse: [
      'Enter starting revenue, ending revenue, and number of years.',
    ],
    steps: [
      '50L ÷ 10L = 5.0 → 5^(0.2) − 1 = 0.3797 = 37.97%.',
    ],
  },

  // === 9. REAL ESTATE (6) ===
  'rent-vs-buy-calculator': {
    formula: 'Compare Net Home Equity vs Invested Down Payment + (EMI − Rent) Corpus',
    formulaNote: 'Frames long-term housing decisions using real opportunity cost.',
    exampleTitle: '₹50L home (20% down, 8.5%) vs ₹20,000/mo rent (10 yrs)',
    exampleInputs: 'Price: ₹50L • Down: 20% • Loan: 8.5% • Rent: ₹20k/mo • 10 yrs',
    exampleResult: 'Side-by-side wealth estimate for buying vs renting',
    howToUse: [
      'Enter home price, down payment %, loan rate, monthly rent, and horizon.',
    ],
    steps: [
      'Compute monthly EMI on 80% financed loan.',
      'Project home equity vs disciplined rental savings investment.',
    ],
  },
  'rental-yield-calculator': {
    formula: 'Net Yield % = [(Annual Rent − Maintenance) ÷ Property Price] × 100',
    formulaNote: 'Compares property income directly against FD or home-loan interest rates.',
    exampleTitle: '₹35L flat renting for ₹20,000/mo (₹15k annual maint.)',
    exampleInputs: 'Value: ₹35L • Rent: ₹20k/mo • Maintenance: ₹15k/yr',
    exampleResult: 'Gross Yield: 6.86% • Net Yield: 6.43%',
    howToUse: [
      'Enter property price, monthly rent, and yearly maintenance cost.',
    ],
    steps: [
      'Annual rent = ₹20,000 × 12 = ₹2,40,000.',
      'Net income = ₹2,40,000 − ₹15,000 = ₹2,25,000.',
      'Yield = (2,25,000 ÷ 35,00,000) × 100 = 6.43%.',
    ],
  },
  'property-appreciation-calculator': {
    formula: 'Future Value = Current Value × (1 + Rate/100)^Years',
    formulaNote: 'Uses compound annual appreciation over your holding horizon.',
    exampleTitle: '₹50L flat appreciating at 7% p.a. for 10 years',
    exampleInputs: 'Value: ₹50L • Appreciation: 7% • Years: 10',
    exampleResult: 'Projected Value ≈ ₹98.36 Lakh',
    howToUse: [
      'Enter current market value, realistic growth %, and holding years.',
    ],
    steps: [
      '(1.07)¹⁰ ≈ 1.96715 → ₹50L × 1.96715 ≈ ₹98.36 Lakh.',
    ],
  },
  'real-estate-roi-calculator': {
    formula: 'Cash-on-Cash ROI % = [(Annual Rent − Expenses) ÷ Cash Invested] × 100',
    formulaNote: 'Measures annual net rental return relative to cash down payment paid.',
    exampleTitle: '₹10L cash down, ₹2.4L rent, ₹60k annual costs',
    exampleInputs: 'Price: ₹50L • Cash Down: ₹10L • Rent: ₹2.4L • Costs: ₹60k',
    exampleResult: 'Net Cash Flow: ₹1.8L/yr • Cash-on-Cash ROI: 18%',
    howToUse: [
      'Enter property price, cash invested, annual rent, and operating costs.',
    ],
    steps: [
      'Net income = ₹2,40,000 − ₹60,000 = ₹1,80,000.',
      'ROI = (1,80,000 ÷ 10,00,000) × 100 = 18%.',
    ],
  },
  'mortgage-calculator': {
    formula: 'EMI = [P × R × (1 + R)ⁿ] / [(1 + R)ⁿ − 1]',
    formulaNote: 'Standard monthly amortized mortgage payment for residential loans.',
    exampleTitle: '₹40L mortgage at 8.5% p.a. for 20 years',
    exampleInputs: 'Loan: ₹40L • Rate: 8.5% • Tenure: 20 years',
    exampleResult: 'Monthly Payment: ₹34,713 • Total Interest: ₹43,31,103',
    howToUse: [
      'Enter loan principal, annual interest rate, and tenure in years.',
    ],
    steps: [
      'R = 0.0070833; n = 240.',
      'Apply standard amortization formula → ₹34,713/mo.',
    ],
  },
  'cap-rate-calculator': {
    formula: 'Cap Rate % = (Net Operating Income ÷ Property Value) × 100',
    formulaNote: 'Compares unleveraged commercial or residential yields across properties.',
    exampleTitle: 'NOI ₹3,60,000 on ₹50,00,000 property',
    exampleInputs: 'NOI: ₹3,60,000 • Property Value: ₹50,00,000',
    exampleResult: 'Cap Rate: 7.20%',
    howToUse: [
      'Enter Net Operating Income (annual rent minus operating expenses) and property value.',
    ],
    steps: [
      '(3,60,000 ÷ 50,00,000) × 100 = 7.20%.',
    ],
  },

  // === 10. STATISTICS (6) ===
  'standard-deviation-calculator': {
    formula: 's = √[ Σ(xᵢ − x̄)² ÷ (n − 1) ]  |  σ = √[ Σ(xᵢ − x̄)² ÷ n ]',
    formulaNote: 'Measures how tightly data points cluster around the mean.',
    exampleTitle: 'Sample spread of 10, 12, 23, 23, 16, 23, 21, 16',
    exampleInputs: 'Dataset: 10, 12, 23, 23, 16, 23, 21, 16',
    exampleResult: 'Mean: 18 • Population SD (σ): 4.90 • Sample SD (s): 5.24',
    howToUse: [
      'Paste comma-separated values into the dataset box.',
      'Read both Sample SD (s) and Population SD (σ).',
    ],
    steps: [
      'Mean = 144 ÷ 8 = 18.',
      'Sum of squared deviations = 192.',
      'σ = √(192 ÷ 8) = 4.90; s = √(192 ÷ 7) = 5.24.',
    ],
  },
  'variance-calculator': {
    formula: 's² = Σ(xᵢ − x̄)² ÷ (n − 1)  |  σ² = Σ(xᵢ − x̄)² ÷ n',
    formulaNote: 'Variance equals the square of Standard Deviation.',
    exampleTitle: 'Variance of 10, 12, 23, 23, 16, 23, 21, 16',
    exampleInputs: 'Dataset: 10, 12, 23, 23, 16, 23, 21, 16',
    exampleResult: 'Pop. Variance (σ²): 24.00 • Sample Variance (s²): 27.43',
    howToUse: [
      'Enter comma-separated numbers.',
      'Compare sample and population variance side by side.',
    ],
    steps: [
      'Sum squared deviations around mean 18 = 192.',
      'σ² = 192 ÷ 8 = 24.00; s² = 192 ÷ 7 = 27.43.',
    ],
  },
  'z-score-calculator': {
    formula: 'Z = (X − μ) ÷ σ',
    formulaNote: 'Shows how many standard deviations value X sits above or below mean μ.',
    exampleTitle: 'Score 85 when mean is 70 and SD is 10',
    exampleInputs: 'Value X: 85 • Mean μ: 70 • SD σ: 10',
    exampleResult: 'Z-Score: +1.50 (≈ 93.32nd percentile)',
    howToUse: [
      'Enter observed value X, dataset mean μ, and standard deviation σ.',
    ],
    steps: [
      'Z = (85 − 70) ÷ 10 = 15 ÷ 10 = +1.50.',
    ],
  },
  'permutation-calculator': {
    formula: 'nPr = n! ÷ (n − r)!',
    formulaNote: 'Counts ordered arrangements where sequence matters (ABC ≠ BAC).',
    exampleTitle: 'Arrange 3 medals among 10 runners (10P3)',
    exampleInputs: 'n = 10 • r = 3',
    exampleResult: '10P3 = 720 ordered ways',
    howToUse: [
      'Enter total items n and items selected r (0 ≤ r ≤ n).',
    ],
    steps: [
      '10 × 9 × 8 = 720 distinct podium orders.',
    ],
  },
  'combination-calculator': {
    formula: 'nCr = n! ÷ [r! × (n − r)!]',
    formulaNote: 'Counts unordered selections where sequence does NOT matter (ABC = BAC).',
    exampleTitle: 'Choose a team of 3 from 10 people (10C3)',
    exampleInputs: 'n = 10 • r = 3',
    exampleResult: '10C3 = 120 unique teams',
    howToUse: [
      'Enter total items n and group size r (0 ≤ r ≤ n).',
    ],
    steps: [
      'Numerator: 10 × 9 × 8 = 720.',
      'Divide by 3! = 6 → 720 ÷ 6 = 120.',
    ],
  },
  'statistical-data-analysis': {
    formula: 'Mean, Median, Mode, Range, Quartiles (Q1/Q3/IQR), SD & Variance',
    formulaNote: 'Full descriptive summary of any numeric dataset in one pass.',
    exampleTitle: 'Analyze 12, 15, 18, 22, 25, 29, 31, 35, 42, 50',
    exampleInputs: '10 sample values entered comma-separated',
    exampleResult: 'Mean: 27.9 • Median: 27.0 • Range: 38',
    howToUse: [
      'Paste comma-separated values into the dataset input.',
      'Inspect central tendency and dispersion metrics together.',
    ],
    steps: [
      'Sort ascending to locate Median, Q1, Q3, Min, and Max.',
      'Sum values ÷ n for Mean, then compute deviations for SD & Variance.',
    ],
  },
};

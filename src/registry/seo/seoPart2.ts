import { CalculatorSeoProfile } from './seoPart1';

export const SEO_PROFILES_PART_2: Record<string, CalculatorSeoProfile> = {
  // ======================== 4. HEALTH & FITNESS (43-50) ========================
  'bmi-calculator': {
    title: 'BMI Calculator — Body Mass Index & Healthy Weight | DigiQuant',
    description: 'Check your Body Mass Index (BMI) and healthy weight range using WHO standards. Fast, private, and free online BMI Calculator on DigiQuant.',
    keywords: ['bmi calculator', 'body mass index calculator', 'bmi chart india', 'healthy weight calculator', 'bmi calulater'],
    h2Heading: 'BMI Categories & Healthy Weight Guide',
    seoOverview: 'Compute your BMI from height (cm) and weight (kg) instantly to check whether you fall in Underweight, Normal, Overweight, or Obese categories.',
    applicationCategory: 'HealthApplication',
    faqs: [
      { q: 'What is a normal healthy BMI range?', a: 'According to WHO global guidelines, a BMI between 18.5 and 24.9 is considered normal; for South Asian adults, doctors often target 18.5 to 22.9.' },
      { q: 'Does BMI measure body fat directly?', a: 'No, BMI is a screening ratio of weight to height squared and does not distinguish muscle mass from body fat.' }
    ]
  },
  'bmr-calculator': {
    title: 'BMR Calculator — Basal Metabolic Rate & Resting Burn | DigiQuant',
    description: 'Calculate your Basal Metabolic Rate (BMR) using the Mifflin-St Jeor equation to see daily resting calories burned for fitness & diet planning.',
    keywords: ['bmr calculator', 'basal metabolic rate calculator', 'resting calorie burn', 'mifflin st jeor calculator'],
    h2Heading: 'Understanding Basal Metabolic Rate (BMR)',
    seoOverview: 'Your BMR represents the minimum daily calories your body needs at complete rest to sustain breathing, circulation, and organ function.',
    applicationCategory: 'HealthApplication',
    faqs: [
      { q: 'Which BMR formula is most accurate?', a: 'The Mifflin-St Jeor equation is widely recognized by clinical dietitians as the most reliable BMR estimator for modern adults.' },
      { q: 'Should I eat fewer calories than my BMR?', a: 'Generally no—eating sustainably below BMR without medical supervision can cause fatigue and muscle loss; base deficits on TDEE instead.' }
    ]
  },
  'calorie-calculator': {
    title: 'Calorie & TDEE Calculator — Weight Loss & Gain | DigiQuant',
    description: 'Calculate your Total Daily Energy Expenditure (TDEE) and exact daily calorie targets for healthy fat loss, maintenance, or muscle gain.',
    keywords: ['calorie calculator', 'tdee calculator', 'calorie deficit calculator', 'weight loss calories', 'daily calorie needs'],
    h2Heading: 'Daily Calorie Targets Explained',
    seoOverview: 'Combines your BMR with daily activity multiplier to determine exact maintenance calories and safe fat-loss deficit targets.',
    applicationCategory: 'HealthApplication',
    faqs: [
      { q: 'What is a safe daily calorie deficit for weight loss?', a: 'A moderate deficit of 300 to 500 kcal below your TDEE typically supports steady, sustainable fat loss of ~0.5 kg per week.' },
      { q: 'What is TDEE?', a: 'Total Daily Energy Expenditure (TDEE) is the total calories you burn in 24 hours including resting metabolism, daily movement, and workouts.' }
    ]
  },
  'body-fat-calculator': {
    title: 'Body Fat Percentage Calculator (US Navy Method) | DigiQuant',
    description: 'Estimate your body fat percentage, fat mass, and lean body mass accurately using the US Navy circumference measurement method on DigiQuant.',
    keywords: ['body fat calculator', 'us navy body fat formula', 'body fat percentage online', 'lean body mass calculator'],
    h2Heading: 'How the US Navy Body Fat Method Works',
    seoOverview: 'Uses simple tape measurements of height, neck, waist (and hip for women) to estimate body composition more accurately than BMI alone.',
    applicationCategory: 'HealthApplication',
    faqs: [
      { q: 'What is a healthy body fat percentage?', a: 'Fitness ranges are typically 14%–17% for men and 21%–24% for women, while acceptable general ranges extend up to ~24% (men) and ~31% (women).' },
      { q: 'How should I measure my waist for accuracy?', a: 'Measure horizontally at navel level for men and at the narrowest point for women, keeping the tape snug without compressing skin.' }
    ]
  },
  'ideal-weight-calculator': {
    title: 'Ideal Body Weight Calculator — Height to Weight | DigiQuant',
    description: 'Find your ideal healthy body weight in kg based on height and gender using trusted Devine and Robinson clinical formulas on DigiQuant.',
    keywords: ['ideal weight calculator', 'ideal body weight for height', 'target weight calculator', 'devine formula weight'],
    h2Heading: 'Clinical Ideal Weight Formulas',
    seoOverview: 'Calculates medical reference weight targets for men and women based on stature to guide realistic health and fitness goals.',
    applicationCategory: 'HealthApplication',
    faqs: [
      { q: 'How is Ideal Body Weight calculated?', a: 'The Devine formula sets a baseline weight at 5 feet (50 kg for men, 45.5 kg for women) and adds 2.3 kg for every additional inch of height.' },
      { q: 'Is ideal weight a strict single number?', a: 'No, frame size and muscle mass matter—treat ideal body weight as the midpoint of a healthy range.' }
    ]
  },
  'water-intake-calculator': {
    title: 'Daily Water Intake Calculator — Hydration Needs | DigiQuant',
    description: 'Calculate how many liters and glasses of water you should drink daily based on your body weight and physical activity level on DigiQuant.',
    keywords: ['water intake calculator', 'daily water needs', 'hydration calculator', 'how much water to drink'],
    h2Heading: 'Personalized Daily Hydration Formula',
    seoOverview: 'Estimates optimal daily fluid intake in liters and glasses, accounting for body mass and workout sweat losses.',
    applicationCategory: 'HealthApplication',
    faqs: [
      { q: 'How much water per kg of body weight is recommended?', a: 'A common baseline is roughly 30–35 ml of water per kilogram of body weight, plus extra fluid for exercise and hot climates.' },
      { q: 'Does water in fruits and tea count toward hydration?', a: 'Yes, roughly 20% of daily hydration typically comes from water-rich foods and beverages, with plain water covering the rest.' }
    ]
  },
  'target-heart-rate-calculator': {
    title: 'Target Heart Rate Calculator — Cardio & Fat Burn Zones | DigiQuant',
    description: 'Find your maximum heart rate and optimal BPM zones for warm-up, fat burn, aerobic endurance, and peak HIIT cardio training on DigiQuant.',
    keywords: ['target heart rate calculator', 'fat burn heart rate zone', 'max heart rate bpm', 'cardio training zones'],
    h2Heading: 'Cardiovascular Training Heart Rate Zones',
    seoOverview: 'Uses age-based maximum heart rate (220 - Age) to map precise BPM ranges for safe, effective endurance and fat-burning workouts.',
    applicationCategory: 'HealthApplication',
    faqs: [
      { q: 'What is the fat-burning heart rate zone?', a: 'Typically 60% to 70% of your maximum heart rate, where the body utilizes a higher proportion of fat for steady aerobic energy.' },
      { q: 'How is Maximum Heart Rate estimated?', a: 'The standard formula is 220 minus your age in years.' }
    ]
  },
  'macro-nutrient-calculator': {
    title: 'Macro Calculator — Daily Protein, Carbs & Fats | DigiQuant',
    description: 'Calculate exact daily grams of Protein, Carbohydrates, and Fats tailored to your calorie target for balanced, keto, or high-protein diets.',
    keywords: ['macro calculator', 'protein carbs fat calculator', 'macronutrient split', 'fitness diet calculator'],
    h2Heading: 'Balancing Protein, Carbs & Healthy Fats',
    seoOverview: 'Converts daily calorie targets into exact gram portions using 4 kcal/g for protein and carbs and 9 kcal/g for dietary fats.',
    applicationCategory: 'HealthApplication',
    faqs: [
      { q: 'How many calories are in 1 gram of protein, carbs, and fat?', a: 'Protein and carbohydrates provide 4 calories per gram, while fats provide 9 calories per gram.' },
      { q: 'What is a standard balanced macro split?', a: 'A popular balanced starting split is 30% protein, 40% carbohydrates, and 30% healthy fats.' }
    ]
  },

  // ======================== 5. UNIT CONVERSION (51-61) ========================
  'currency-converter': {
    title: 'Currency Converter — Live USD to INR, EUR & AED | DigiQuant',
    description: 'Convert USD to INR (₹), Euro, GBP, AED, CAD, AUD, and 20+ global currencies instantly with Indian Rupee base precision on DigiQuant.',
    keywords: ['currency converter', 'usd to inr', 'dollar to rupee calculator', 'aed to inr', 'forex converter', 'curence excenge'],
    h2Heading: 'Indian Rupee (₹) & Global Currency Exchange',
    seoOverview: 'Fast two-way currency conversion tailored for Indian travelers, NRIs, freelancers, and importers with instant INR formatting.',
    applicationCategory: 'FinanceApplication',
    faqs: [
      { q: 'How do I convert US Dollars (USD) to Indian Rupees (INR)?', a: 'Select USD as the source currency and INR as the target currency, enter the dollar amount, and view the converted ₹ value immediately.' },
      { q: 'Why do bank forex rates differ slightly from reference rates?', a: 'Banks and card issuers add a foreign exchange markup spread (typically 1%–3.5%) plus GST on currency conversion.' }
    ]
  },
  'length-converter': {
    title: 'Length Converter — Meters, Feet, Inches, Km & Miles | DigiQuant',
    description: 'Convert length and distance accurately between Meters, Kilometers, Feet, Inches, Yards, and Miles with DigiQuant free Length Converter.',
    keywords: ['length converter', 'feet to meter', 'km to miles', 'inches to cm', 'distance unit converter'],
    h2Heading: 'Metric & Imperial Length Conversion',
    seoOverview: 'Switch seamlessly between SI metric units (mm, cm, m, km) and imperial measurements (in, ft, yd, mi) for construction, travel, and study.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'How many feet are in 1 meter?', a: '1 meter equals approximately 3.28084 feet (or 39.37 inches).' },
      { q: 'How many kilometers are in 1 mile?', a: '1 international mile equals exactly 1.609344 kilometers.' }
    ]
  },
  'weight-converter': {
    title: 'Weight Converter — Kg to Lbs, Grams, Ounces & Tons | DigiQuant',
    description: 'Convert mass and weight instantly between Kilograms (kg), Grams (g), Pounds (lbs), Ounces (oz), and Metric Tons on DigiQuant.',
    keywords: ['weight converter', 'kg to lbs', 'pounds to kg', 'grams to ounces', 'mass unit converter'],
    h2Heading: 'Accurate Weight & Mass Conversions',
    seoOverview: 'Essential for fitness tracking, international shipping, cooking measurements, and industrial cargo weight conversions.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'How many pounds (lbs) are in 1 kilogram?', a: '1 kilogram equals approximately 2.20462 pounds.' },
      { q: 'How many grams are in 1 ounce?', a: '1 avoirdupois ounce equals approximately 28.3495 grams.' }
    ]
  },
  'temperature-converter': {
    title: 'Temperature Converter — Celsius, Fahrenheit & Kelvin | DigiQuant',
    description: 'Convert temperatures accurately between Celsius (°C), Fahrenheit (°F), and Kelvin (K) for weather, cooking, fever checks, and science.',
    keywords: ['temperature converter', 'celsius to fahrenheit', 'fahrenheit to celsius', 'kelvin converter', 'body temperature converter'],
    h2Heading: 'Celsius, Fahrenheit & Kelvin Formulas',
    seoOverview: 'Instantly check fever readings (98.6°F = 37°C), oven temperatures, or laboratory Kelvin scales with exact precision.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'What is the formula to convert Celsius to Fahrenheit?', a: '°F = (°C × 9/5) + 32. For example, 100°C equals 212°F.' },
      { q: 'What is normal human body temperature in °C and °F?', a: 'Normal average body temperature is 37°C, which equals 98.6°F.' }
    ]
  },
  'area-converter': {
    title: 'Area & Land Converter — Sq Ft, Sq Meter, Acre & Hectare | DigiQuant',
    description: 'Convert land and floor area instantly between Square Feet, Square Meters, Acres, and Hectares for real estate and agriculture on DigiQuant.',
    keywords: ['area converter', 'sq ft to sq meter', 'acre to sq ft', 'hectare to acre', 'land area calculator india'],
    h2Heading: 'Real Estate & Land Measurement Guide',
    seoOverview: 'Verify apartment carpet areas, residential plots, and farmland dimensions accurately across metric and imperial area units.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'How many square feet are in 1 acre?', a: '1 acre equals exactly 43,560 square feet (or ~4,046.86 square meters).' },
      { q: 'How many square feet equal 1 square meter?', a: '1 square meter equals approximately 10.7639 square feet.' }
    ]
  },
  'speed-converter': {
    title: 'Speed Converter — km/h, mph, m/s & Knots | DigiQuant',
    description: 'Convert velocity and travel speed between Kilometers per hour (km/h), Miles per hour (mph), Meters per second (m/s), and Knots.',
    keywords: ['speed converter', 'kmh to mph', 'mph to kmh', 'm/s to km/h', 'knots converter'],
    h2Heading: 'Converting Velocity Units Accurately',
    seoOverview: 'Handy for road speed limits, physics kinematics problems, aviation airspeed, and maritime navigation.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'How do I convert m/s to km/h?', a: 'Multiply meters per second (m/s) by 3.6 to get kilometers per hour (km/h).' },
      { q: 'How many km/h is 60 mph?', a: '60 miles per hour equals approximately 96.56 kilometers per hour.' }
    ]
  },
  'volume-converter': {
    title: 'Volume Converter — Liters, mL, Gallons & Cubic Meters | DigiQuant',
    description: 'Convert liquid capacity and 3D volume between Liters, Milliliters, US Gallons, Quarts, and Cubic Meters accurately on DigiQuant.',
    keywords: ['volume converter', 'liters to gallons', 'ml to liters', 'cubic meter to liter', 'liquid converter'],
    h2Heading: 'Liquid & Capacity Unit Conversions',
    seoOverview: 'Quickly convert fuel tank capacities, water storage volumes, kitchen liquids, and chemistry lab solutions.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'How many liters are in 1 US gallon?', a: '1 US liquid gallon equals approximately 3.78541 liters.' },
      { q: 'How many liters fit in 1 cubic meter?', a: '1 cubic meter (m³) holds exactly 1,000 liters.' }
    ]
  },
  'data-converter': {
    title: 'Data Storage Converter — KB, MB, GB, TB & Bytes | DigiQuant',
    description: 'Convert digital file sizes and storage units between Bytes, KB, MB, GB, TB, and Petabytes instantaneously on DigiQuant.',
    keywords: ['data storage converter', 'mb to gb', 'gb to tb', 'bytes converter', 'file size calculator'],
    h2Heading: 'Understanding Digital Storage Units',
    seoOverview: 'Calculate cloud storage plans, download sizes, server disk capacities, and memory allocations effortlessly.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'How many MB are in 1 GB?', a: 'In binary computing (GiB), 1 GB = 1,024 MB; in decimal SI storage marketing, 1 GB = 1,000 MB.' },
      { q: 'How many GB make 1 TB?', a: '1 Terabyte equals 1,024 Gigabytes (binary) or 1,000 Gigabytes (decimal).' }
    ]
  },
  'energy-converter': {
    title: 'Energy Converter — Joules, Calories, kcal & kWh | DigiQuant',
    description: 'Convert physics energy and work units between Joules (J), Kilojoules (kJ), Calories, Kilocalories (kcal), and Kilowatt-hours (kWh).',
    keywords: ['energy converter', 'joules to calories', 'kwh to joules', 'kcal to kj', 'physics energy calculator'],
    h2Heading: 'Thermal, Electrical & Mechanical Energy Units',
    seoOverview: 'Bridge physics mechanics (Joules), nutrition labels (kcal/kJ), and electrical billing (kWh) in a single converter.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'How many Joules are in 1 kWh?', a: '1 Kilowatt-hour (kWh) equals exactly 3,600,000 Joules (3.6 MJ).' },
      { q: 'How many Joules are in 1 food Calorie (kcal)?', a: '1 kilocalorie (food Calorie) equals approximately 4,184 Joules.' }
    ]
  },
  'pressure-converter': {
    title: 'Pressure Converter — PSI, Bar, Pascal & Atmosphere | DigiQuant',
    description: 'Convert pressure units accurately between Pascals (Pa), Bar, PSI (pounds per sq inch), and Standard Atmospheres (atm) on DigiQuant.',
    keywords: ['pressure converter', 'psi to bar', 'bar to psi', 'pascal to atm', 'tyre pressure converter'],
    h2Heading: 'Engineering & Tire Pressure Conversions',
    seoOverview: 'Perfect for automotive tire pressure checks (PSI vs. Bar), HVAC systems, hydraulics, and atmospheric physics.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'How many PSI are in 1 Bar?', a: '1 Bar equals approximately 14.5038 PSI.' },
      { q: 'What is standard atmospheric pressure at sea level?', a: '1 atm equals 101,325 Pascals, 1.01325 Bar, or 14.696 PSI.' }
    ]
  },
  'power-converter': {
    title: 'Power Converter — Watts, kW, Horsepower (HP) & BTU | DigiQuant',
    description: 'Convert mechanical and electrical power between Watts (W), Kilowatts (kW), Horsepower (HP), and BTU/hr on DigiQuant.',
    keywords: ['power converter', 'hp to kw', 'watts to kw', 'horsepower calculator', 'btu to watts'],
    h2Heading: 'Electrical & Engine Power Conversion',
    seoOverview: 'Compare car engine horsepower, solar panel kilowatts, water pump ratings, and air conditioner BTU cooling output.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'How many Watts are in 1 Horsepower (HP)?', a: '1 mechanical horsepower equals approximately 745.7 Watts (0.7457 kW).' },
      { q: 'How do I convert kW to HP?', a: 'Multiply Kilowatts by 1.34102 to obtain mechanical Horsepower.' }
    ]
  },

  // ======================== 6. DATE & TIME (62-67) ========================
  'age-calculator': {
    title: 'Age Calculator by Date of Birth — Exact Years & Days | DigiQuant',
    description: 'Calculate your exact chronological age in years, months, weeks, days, and next birthday countdown from your Date of Birth on DigiQuant.',
    keywords: ['age calculator', 'age caluculater', 'date of birth calculator', 'umar calculator', 'exact age finder india'],
    h2Heading: 'Exact Age & Government Exam Eligibility',
    seoOverview: 'Accurately accounts for leap years and varying month lengths to verify your exact age as of today or any cut-off date for UPSC, SSC, and passport forms.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'Does the Age Calculator account for leap years?', a: 'Yes, it calculates exact calendar differences including 29-day February leap years.' },
      { q: 'Can I check my age on a future or past cut-off date?', a: 'Yes, simply change the Target Age Date field to any exam or application cut-off date.' }
    ]
  },
  'date-difference-calculator': {
    title: 'Date Difference Calculator — Days Between Two Dates | DigiQuant',
    description: 'Count the exact number of calendar days, weeks, months, and years between any two start and end dates instantly on DigiQuant.',
    keywords: ['date difference calculator', 'days between two dates', 'date duration counter', 'tarikh antar calculator'],
    h2Heading: 'Count Days & Duration Between Dates',
    seoOverview: 'Useful for contract deadlines, notice periods, pregnancy tracking, project timelines, and visa stay duration checks.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'Does it include leap day (February 29)?', a: 'Yes, any leap year occurring between the start and end dates is automatically counted.' },
      { q: 'Can I calculate days between a past date and today?', a: 'Yes, select any historical start date and leave the end date as today.' }
    ]
  },
  'date-add-subtract-calculator': {
    title: 'Date Add / Subtract Calculator — Find Future Date | DigiQuant',
    description: 'Add or subtract days, weeks, months, or years from any calendar date to determine exact due dates, warranties, and milestones.',
    keywords: ['add days to date', 'subtract date calculator', 'future date finder', '90 days from today'],
    h2Heading: 'Calculate Exact Deadlines & Due Dates',
    seoOverview: 'Instantly find what date falls 30, 60, 90, or 180 days from any start date for legal notices, billing cycles, and travel plans.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'How do I find the date 90 days from today?', a: 'Select today as the starting date, enter 90 days, and view the exact resulting calendar date and weekday.' },
      { q: 'Can I subtract days to find a past date?', a: 'Yes, enter a negative number or select subtract to count backward cleanly across months and years.' }
    ]
  },
  'business-days-calculator': {
    title: 'Business Days & Working Days Calculator | DigiQuant',
    description: 'Calculate net working days between two dates automatically excluding Saturdays, Sundays, and optional holidays on DigiQuant.',
    keywords: ['business days calculator', 'working days counter', 'exclude weekends calculator', 'office days calculator'],
    h2Heading: 'Net Working Days for Projects & HR',
    seoOverview: 'Essential for HR notice period calculation, banking SLA timelines, shipping estimates, and corporate sprint planning.',
    applicationCategory: 'BusinessApplication',
    faqs: [
      { q: 'Which weekend days are excluded?', a: 'Standard Saturday and Sunday weekends are excluded automatically when counting net working days.' },
      { q: 'Can I also see total calendar days alongside working days?', a: 'Yes, both net working days and total calendar span are displayed clearly.' }
    ]
  },
  'time-duration-calculator': {
    title: 'Time Duration Calculator — Hours & Minutes Between | DigiQuant',
    description: 'Calculate total hours, minutes, and seconds between two clock times for timesheets, work shifts, flights, and study logs on DigiQuant.',
    keywords: ['time duration calculator', 'hours between times', 'work shift hours calculator', 'time interval online'],
    h2Heading: 'Track Shift Hours & Time Intervals',
    seoOverview: 'Eliminate manual base-60 math errors when computing employee shift hours, overtime duration, or event schedules.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'How do I convert minutes into decimal hours for payroll?', a: 'Divide the remaining minutes by 60; for example, 7 hours 30 minutes equals 7.5 decimal hours.' },
      { q: 'Does it work for 24-hour clock intervals?', a: 'Yes, it handles standard elapsed hours and minutes accurately.' }
    ]
  },
  'time-zone-converter': {
    title: 'World Time Zone Converter — IST, EST, PST, GMT & UTC | DigiQuant',
    description: 'Convert international meeting times easily across India (IST), US (EST/PST), UK (GMT/BST), Dubai (GST), and UTC on DigiQuant.',
    keywords: ['time zone converter', 'ist to est', 'pst to ist', 'utc to ist', 'world meeting time planner'],
    h2Heading: 'Global Remote Team Time Zone Guide',
    seoOverview: 'Coordinate global client calls and remote engineering standups across major world time zones without scheduling mix-ups.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'What is India Standard Time (IST) offset from UTC?', a: 'IST is UTC +5:30 and does not observe Daylight Saving Time.' },
      { q: 'How many hours ahead is IST compared to US EST?', a: 'IST is 10 hours 30 minutes ahead of EST (and 9 hours 30 minutes ahead of EDT during US Daylight Saving Time).' }
    ]
  },

  // ======================== 7. EVERYDAY LIFE (68-74) ========================
  'fuel-cost-calculator': {
    title: 'Fuel Cost & Mileage Calculator India — Petrol & Diesel | DigiQuant',
    description: 'Estimate total petrol or diesel trip cost, fuel required in liters, and cost per kilometer based on vehicle mileage on DigiQuant.',
    keywords: ['fuel cost calculator', 'petrol cost calculator india', 'trip fuel calculator', 'mileage cost per km'],
    h2Heading: 'Calculate Road Trip Petrol & Diesel Budget',
    seoOverview: 'Plan highway road trips or daily office commutes by entering total distance (km), vehicle mileage (km/l), and local fuel price per liter.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'How is trip fuel cost calculated?', a: 'Fuel Cost = (Distance in km / Mileage in km per liter) × Fuel Price per Liter.' },
      { q: 'How can I find my cost per kilometer?', a: 'Divide the fuel price per liter by your vehicle’s average mileage (km/l).' }
    ]
  },
  'split-bill-calculator': {
    title: 'Split Bill Calculator — Divide Restaurant & Trip Costs | DigiQuant',
    description: 'Split restaurant bills, group vacation expenses, and shared apartment rent evenly per person with optional tip included on DigiQuant.',
    keywords: ['split bill calculator', 'group expense splitter', 'divide restaurant bill', 'bill share calculator'],
    h2Heading: 'Fair & Instant Group Bill Splitting',
    seoOverview: 'Avoid awkward dinner math—enter the total check, number of friends, and optional tip percentage to see each person’s exact share.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'Can I include GST or restaurant tip before splitting?', a: 'Yes, include any service charge or tip percentage and the calculator divides the grand total evenly.' },
      { q: 'Is there a limit on group size?', a: 'No, you can split expenses among any number of participants.' }
    ]
  },
  'tip-calculator': {
    title: 'Tip Calculator Online — Gratuity & Total Bill | DigiQuant',
    description: 'Calculate restaurant and service gratuity tips (5%, 10%, 15%, 20%), total bill payable, and per-person split instantly on DigiQuant.',
    keywords: ['tip calculator', 'gratuity calculator', 'restaurant tip online', 'service tip calculator'],
    h2Heading: 'Quick Dining Tip & Service Charge Estimator',
    seoOverview: 'Compute exact tip amounts cleanly when dining locally or traveling internationally where tipping norms vary.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'What is a standard restaurant tip percentage?', a: 'In India, 5%–10% is customary when no service charge is already billed; in the US/Canada, 15%–20% is standard.' },
      { q: 'Should I tip on pre-tax or post-tax bill?', a: 'Either works, though traditionally tipping is calculated on the pre-tax food subtotal.' }
    ]
  },
  'electricity-usage-calculator': {
    title: 'Electricity Bill & Appliance Power Cost Calculator | DigiQuant',
    description: 'Estimate daily and monthly electricity bill cost (₹) for AC, fridge, geyser, and home appliances based on Wattage, hours, and unit tariff.',
    keywords: ['electricity bill calculator', 'ac power consumption calculator', 'kwh cost calculator india', 'bijli bill calculator'],
    h2Heading: 'How Home Electricity Units (kWh) Are Billed',
    seoOverview: 'Understand which appliances drive up your monthly power bill by converting Watts and daily usage hours into exact kWh units and ₹ cost.',
    applicationCategory: 'UtilitiesApplication',
    faqs: [
      { q: 'How many Watts make 1 electricity unit?', a: '1 electricity unit equals 1 Kilowatt-hour (1,000 Watts running for 1 full hour).' },
      { q: 'How much electricity does a 1.5 Ton AC consume per hour?', a: 'A typical 1.5 Ton 5-star inverter AC averages roughly 0.9 to 1.4 units (kWh) per hour depending on ambient temperature.' }
    ]
  },
  'gpa-calculator': {
    title: 'GPA & CGPA Calculator — College & School Grades | DigiQuant',
    description: 'Calculate semester GPA and cumulative grade point average accurately from course credits and letter/numeric grades on DigiQuant.',
    keywords: ['gpa calculator', 'cgpa calculator', 'college grade point average', 'semester gpa online'],
    h2Heading: 'Credit-Weighted GPA Calculation Guide',
    seoOverview: 'Track academic standing, scholarship eligibility, and university admission requirements with credit-weighted GPA computation.',
    applicationCategory: 'EducationalApplication',
    faqs: [
      { q: 'How is weighted GPA calculated?', a: 'Multiply each course’s grade points by its credit hours, sum all quality points, and divide by total attempted credits.' },
      { q: 'How do I convert Indian 10-point CGPA to percentage?', a: 'CBSE and many Indian universities use Percentage ≈ CGPA × 9.5 (check your specific university ordinance).' }
    ]
  },
  'grade-calculator': {
    title: 'Final Exam Grade Calculator — Target Score Needed | DigiQuant',
    description: 'Find out the exact score you need on your final exam to achieve your target course grade based on current grade and exam weight.',
    keywords: ['final grade calculator', 'exam target score calculator', 'what grade do i need', 'course grade estimator'],
    h2Heading: 'Plan Your Final Exam Target Score',
    seoOverview: 'Input your current course average, desired final grade, and final exam weightage to focus your exam prep efficiently.',
    applicationCategory: 'EducationalApplication',
    faqs: [
      { q: 'How is the required final exam score calculated?', a: 'Required Final = [Target Grade - Current Grade × (1 - Final Weight)] / Final Weight.' },
      { q: 'What if the required score is above 100%?', a: 'That means the target grade cannot mathematically be reached without extra credit.' }
    ]
  },
  'salary-calculator': {
    title: 'Salary Calculator India — CTC to In-Hand Take Home | DigiQuant',
    description: 'Convert annual CTC package into monthly gross salary, PF & tax deductions, and net In-Hand take-home pay in Indian Rupees (₹).',
    keywords: ['salary calculator india', 'ctc to in hand salary', 'take home pay calculator', 'monthly salary calculator'],
    h2Heading: 'Understanding CTC vs. In-Hand Salary in India',
    seoOverview: 'Decode job offer letters quickly by separating employer PF, gratuity, and tax deductions from your actual monthly bank credit.',
    applicationCategory: 'FinanceApplication',
    faqs: [
      { q: 'Why is monthly in-hand salary lower than CTC ÷ 12?', a: 'CTC includes employer PF contribution, gratuity, variable bonuses, and insurance, plus employee PF, professional tax, and income tax TDS are deducted.' },
      { q: 'Does this help compare two job offers?', a: 'Yes, compare net monthly take-home pay side by side before accepting a new offer.' }
    ]
  },

  // ======================== 8. BUSINESS & COMMERCIAL (75-82) ========================
  'break-even-calculator': {
    title: 'Break-Even Point (BEP) Calculator — Units & Sales | DigiQuant',
    description: 'Calculate exact Break-Even sales volume (units) and break-even revenue (₹) from fixed costs, variable unit cost, and selling price.',
    keywords: ['break even calculator', 'bep calculator', 'break even point formula', 'startup unit economics'],
    h2Heading: 'Break-Even Analysis for Startups & Retail',
    seoOverview: 'Find the exact sales threshold where total revenue covers all fixed and variable costs so every subsequent unit sold generates pure profit.',
    applicationCategory: 'BusinessApplication',
    faqs: [
      { q: 'What is the Break-Even Units formula?', a: 'Break-Even Units = Fixed Costs / (Selling Price per Unit - Variable Cost per Unit).' },
      { q: 'How can a business lower its break-even point?', a: 'Lower fixed overheads, reduce variable manufacturing cost per unit, or increase unit selling price.' }
    ]
  },
  'operating-leverage-calculator': {
    title: 'Operating Leverage (DOL) Calculator — EBIT Sensitivity | DigiQuant',
    description: 'Compute Degree of Operating Leverage (DOL) to measure how strongly changes in sales revenue amplify operating profit (EBIT).',
    keywords: ['operating leverage calculator', 'dol calculator', 'ebit sensitivity', 'fixed cost leverage'],
    h2Heading: 'Interpreting Degree of Operating Leverage',
    seoOverview: 'Companies with high fixed costs and low variable costs exhibit high operating leverage—boosting profits rapidly during growth but magnifying downturn risk.',
    applicationCategory: 'BusinessApplication',
    faqs: [
      { q: 'What is the formula for Degree of Operating Leverage?', a: 'DOL = Contribution Margin / Operating Income (EBIT).' },
      { q: 'What does a DOL of 3.0 mean?', a: 'A 10% increase in sales revenue is expected to produce a 30% (3 × 10%) increase in operating profit (EBIT).' }
    ]
  },
  'business-valuation-calculator': {
    title: 'Business Valuation Calculator — EBITDA Multiple & EV | DigiQuant',
    description: 'Estimate Enterprise Value (EV) and Equity Value of a startup or SME using EBITDA multiples, cash reserves, and total debt on DigiQuant.',
    keywords: ['business valuation calculator', 'ebitda multiple valuation', 'company worth estimator', 'enterprise value calculator'],
    h2Heading: 'EBITDA Multiple Valuation Methodology',
    seoOverview: 'Used by founders, M&A advisors, and investors to benchmark private company worth before fundraising or acquisitions.',
    applicationCategory: 'BusinessApplication',
    faqs: [
      { q: 'How is Equity Value derived from Enterprise Value?', a: 'Equity Value = Enterprise Value + Cash & Equivalents - Total Debt.' },
      { q: 'What is a typical SME EBITDA multiple?', a: 'Depending on industry growth and recurring revenue, SME multiples typically range from 3x to 8x EBITDA, while high-growth SaaS commands higher multiples.' }
    ]
  },
  'contribution-margin-calculator': {
    title: 'Contribution Margin & CM Ratio Calculator | DigiQuant',
    description: 'Calculate unit Contribution Margin (₹) and Contribution Margin Ratio (%) to evaluate product profitability and fixed-cost coverage.',
    keywords: ['contribution margin calculator', 'cm ratio formula', 'unit profitability', 'variable cost margin'],
    h2Heading: 'Product Profitability with Contribution Margin',
    seoOverview: 'Isolate how much cash each unit sold contributes toward covering fixed rent, salaries, and net profit after variable costs.',
    applicationCategory: 'BusinessApplication',
    faqs: [
      { q: 'What is the Contribution Margin formula?', a: 'Contribution Margin = Selling Price - Variable Cost per Unit; CM Ratio = (Contribution Margin / Selling Price) × 100.' },
      { q: 'How does Contribution Margin help prioritize SKUs?', a: 'Products with higher CM ratios generate more cash per sales rupee and deserve stronger marketing focus.' }
    ]
  },
  'revenue-growth-calculator': {
    title: 'Revenue Growth Calculator — YoY & QoQ Sales % | DigiQuant',
    description: 'Calculate Year-over-Year (YoY) and Quarter-over-Quarter (QoQ) revenue growth rate (%) and net sales expansion for business reporting.',
    keywords: ['revenue growth calculator', 'yoy growth calculator', 'sales growth percentage', 'qoq revenue formula'],
    h2Heading: 'Tracking YoY and QoQ Sales Velocity',
    seoOverview: 'Quickly quantify top-line expansion for investor pitch decks, board reviews, and quarterly sales target audits.',
    applicationCategory: 'BusinessApplication',
    faqs: [
      { q: 'How is YoY revenue growth calculated?', a: 'YoY Growth (%) = [(Current Year Revenue - Prior Year Revenue) / Prior Year Revenue] × 100.' },
      { q: 'Why compare YoY instead of QoQ for seasonal businesses?', a: 'Year-over-Year comparisons remove seasonal festival or quarterly spikes, giving a cleaner view of true growth.' }
    ]
  },
  'cost-per-unit-calculator': {
    title: 'Cost Per Unit Calculator — COGS & Production Cost | DigiQuant',
    description: 'Calculate exact total manufacturing Cost Per Unit combining fixed overhead allocation and variable production expenses on DigiQuant.',
    keywords: ['cost per unit calculator', 'unit cost formula', 'manufacturing cost calculator', 'cogs per unit'],
    h2Heading: 'Production Economics & Unit Costing',
    seoOverview: 'Understand economies of scale by seeing how higher production volume lowers fixed overhead cost per unit.',
    applicationCategory: 'BusinessApplication',
    faqs: [
      { q: 'What is the Cost Per Unit formula?', a: 'Cost Per Unit = (Total Fixed Costs + Total Variable Costs) / Total Units Produced.' },
      { q: 'Why does unit cost drop as volume increases?', a: 'Fixed factory overhead is spread across more units, lowering the fixed cost component per item.' }
    ]
  },
  'target-price-calculator': {
    title: 'Target Selling Price Calculator — Margin Pricing | DigiQuant',
    description: 'Calculate the exact wholesale or retail selling price required to hit your target gross profit margin (%) from unit cost on DigiQuant.',
    keywords: ['target selling price calculator', 'margin pricing formula', 'retail price calculator', 'product pricing tool'],
    h2Heading: 'Margin-Based Product Pricing',
    seoOverview: 'Stop underpricing products by using exact margin-based pricing instead of confusing markup percentages with profit margin.',
    applicationCategory: 'BusinessApplication',
    faqs: [
      { q: 'What is the formula for Target Selling Price?', a: 'Selling Price = Unit Cost / (1 - Target Margin %). For a ₹100 cost and 40% margin, Selling Price = ₹100 / 0.60 = ₹166.67.' },
      { q: 'Can target margin be 100% or higher?', a: 'No, profit margin on selling price is always strictly less than 100% whenever unit cost is positive.' }
    ]
  },
  'business-growth-calculator': {
    title: 'Business Target Growth Rate (CAGR) Calculator | DigiQuant',
    description: 'Calculate the required annual compounding growth rate needed to scale your current business revenue to your future target valuation.',
    keywords: ['business growth calculator', 'revenue cagr target', 'startup scaling calculator', 'annual growth target'],
    h2Heading: 'Mapping Multi-Year Revenue Targets',
    seoOverview: 'Turn ambitious 3-year or 5-year revenue milestones into concrete annual growth benchmarks for your sales and operations teams.',
    applicationCategory: 'BusinessApplication',
    faqs: [
      { q: 'What annual growth rate doubles revenue in 3 years?', a: 'To double revenue in 3 years, a business needs an annual CAGR of approximately 26%.' },
      { q: 'How is required growth rate computed?', a: 'Required CAGR = [(Target Revenue / Current Revenue)^(1 / Years)] - 1.' }
    ]
  },

  // ======================== 9. REAL ESTATE (83-88) ========================
  'rent-vs-buy-calculator': {
    title: 'Rent vs Buy Calculator India — Home Decision Model | DigiQuant',
    description: 'Compare total net wealth of buying a house with a home loan vs. renting and investing the down payment & EMI savings in India.',
    keywords: ['rent vs buy calculator india', 'buy or rent house calculator', 'home loan vs rent', 'real estate decision'],
    h2Heading: 'Should You Rent or Buy a Home in India?',
    seoOverview: 'Factors in property price, home loan interest, monthly rent, and investment opportunity cost to give an objective financial comparison.',
    applicationCategory: 'FinanceApplication',
    faqs: [
      { q: 'When is renting financially better than buying?', a: 'When rental yields are low (2%–3% in Indian metros) and you invest the down payment and EMI savings into higher-yielding equity funds.' },
      { q: 'When does buying win financially?', a: 'Buying tends to outperform over long holding periods (10+ years) with strong property appreciation and rising local rents.' }
    ]
  },
  'rental-yield-calculator': {
    title: 'Rental Yield Calculator — Gross & Net Property Return | DigiQuant',
    description: 'Calculate Gross and Net annual Rental Yield (%) on flats, villas, and commercial properties in India after maintenance & taxes.',
    keywords: ['rental yield calculator', 'property rental return india', 'gross net rental yield', 'flat rental yield'],
    h2Heading: 'Evaluating Residential & Commercial Rental Yield',
    seoOverview: 'Measure how effectively a property generates annual rental cash flow relative to its total purchase price.',
    applicationCategory: 'FinanceApplication',
    faqs: [
      { q: 'What is a typical rental yield in Indian metro cities?', a: 'Residential properties in India typically yield 2.5%–4% gross annually, while commercial spaces often yield 6%–9%.' },
      { q: 'How is Gross Rental Yield calculated?', a: 'Gross Rental Yield (%) = (Annual Rental Income / Property Value) × 100.' }
    ]
  },
  'property-appreciation-calculator': {
    title: 'Property Appreciation Calculator — Future Land Value | DigiQuant',
    description: 'Forecast the future market value of your plot, flat, or commercial real estate over 5 to 30 years based on expected annual appreciation.',
    keywords: ['property appreciation calculator', 'future land value calculator', 'real estate growth estimator', 'home value projection'],
    h2Heading: 'Projecting Long-Term Real Estate Appreciation',
    seoOverview: 'Estimate future property resale value and capital gains across varying annual growth rates.',
    applicationCategory: 'FinanceApplication',
    faqs: [
      { q: 'How is property appreciation calculated?', a: 'Future Value = Current Property Value × (1 + Annual Appreciation Rate)^Years.' },
      { q: 'Does appreciation include rental income?', a: 'No, appreciation measures capital value growth only; combine it with rental yield for total real estate return.' }
    ]
  },
  'real-estate-roi-calculator': {
    title: 'Real Estate ROI & Cash-on-Cash Return Calculator | DigiQuant',
    description: 'Calculate total Real Estate Investment ROI and Cash-on-Cash return factoring down payment, rental income, expenses, and capital gain.',
    keywords: ['real estate roi calculator', 'cash on cash return', 'property investment roi', 'rental property return'],
    h2Heading: 'Analyzing Leveraged Property Returns',
    seoOverview: 'Evaluate actual return on your out-of-pocket cash invested rather than just total property price.',
    applicationCategory: 'FinanceApplication',
    faqs: [
      { q: 'What is Cash-on-Cash return in real estate?', a: 'It measures annual pre-tax net cash flow divided by the total cash you personally invested (down payment + closing costs).' },
      { q: 'How does leverage impact real estate ROI?', a: 'Using a mortgage amplifies ROI when property appreciation and rent exceed the borrowing interest rate, but also increases risk.' }
    ]
  },
  'mortgage-calculator': {
    title: 'Mortgage Calculator — Monthly Payment & Amortization | DigiQuant',
    description: 'Calculate monthly mortgage payments, total interest cost, and loan payoff schedule with customizable interest rate and tenure on DigiQuant.',
    keywords: ['mortgage calculator', 'home mortgage payment', 'housing loan amortization', 'monthly mortgage estimator'],
    h2Heading: 'Mortgage Amortization & Payment Breakdown',
    seoOverview: 'Plan home financing with clear visibility into how much of each monthly payment reduces principal versus pays interest.',
    applicationCategory: 'FinanceApplication',
    faqs: [
      { q: 'How does a 15-year vs. 30-year mortgage compare?', a: 'A 15-year mortgage has a higher monthly payment but dramatically lowers total lifetime interest paid compared to 30 years.' },
      { q: 'What is amortization?', a: 'Amortization is the gradual repayment of loan principal and interest through fixed scheduled installments over time.' }
    ]
  },
  'cap-rate-calculator': {
    title: 'Cap Rate Calculator — Real Estate NOI & Yield | DigiQuant',
    description: 'Calculate Capitalization Rate (Cap Rate %) from Net Operating Income (NOI) and property price to compare commercial & rental deals.',
    keywords: ['cap rate calculator', 'capitalization rate formula', 'noi real estate calculator', 'commercial property yield'],
    h2Heading: 'Using Cap Rate to Compare Investment Properties',
    seoOverview: 'Cap Rate evaluates a property’s unleveraged annual return independent of mortgage financing, making deal comparisons objective.',
    applicationCategory: 'FinanceApplication',
    faqs: [
      { q: 'What is the Cap Rate formula?', a: 'Cap Rate (%) = (Net Operating Income / Property Purchase Price) × 100.' },
      { q: 'What expenses are deducted to get NOI?', a: 'Deduct property taxes, insurance, maintenance, management fees, and vacancy allowance—exclude mortgage EMI.' }
    ]
  },

  // ======================== 10. STATISTICS & PROBABILITY (89-94) ========================
  'standard-deviation-calculator': {
    title: 'Standard Deviation & Variance Calculator Online | DigiQuant',
    description: 'Compute Sample and Population Standard Deviation (s, σ), Variance, Mean, and Sum of Squares from any dataset instantly on DigiQuant.',
    keywords: ['standard deviation calculator', 'std dev online', 'sample standard deviation', 'variance calculator'],
    h2Heading: 'Sample vs. Population Standard Deviation',
    seoOverview: 'Measures how tightly or widely your data points cluster around the mean—essential for statistics homework, finance volatility, and quality control.',
    applicationCategory: 'EducationalApplication',
    faqs: [
      { q: 'When should I use sample (n-1) vs. population (N) standard deviation?', a: 'Use sample standard deviation (dividing by n - 1) when your dataset is a subset of a larger population, and population SD when you have every single member.' },
      { q: 'What does a low standard deviation mean?', a: 'A low standard deviation indicates data points are clustered closely around the average.' }
    ]
  },
  'variance-calculator': {
    title: 'Variance Calculator — Sample (s²) & Population (σ²) | DigiQuant',
    description: 'Calculate exact statistical Sample Variance and Population Variance alongside dataset mean and count with DigiQuant free statistics tool.',
    keywords: ['variance calculator', 'sample variance online', 'population variance formula', 'statistics dispersion'],
    h2Heading: 'Understanding Statistical Variance',
    seoOverview: 'Variance equals the average of squared deviations from the mean (standard deviation squared), widely used in ANOVA and portfolio risk theory.',
    applicationCategory: 'EducationalApplication',
    faqs: [
      { q: 'How is Variance related to Standard Deviation?', a: 'Variance is the square of Standard Deviation (Variance = SD²), and Standard Deviation is the square root of Variance.' },
      { q: 'Can Variance ever be negative?', a: 'No, because deviations from the mean are squared, variance is always zero or positive.' }
    ]
  },
  'z-score-calculator': {
    title: 'Z-Score & Normal Percentile Calculator Online | DigiQuant',
    description: 'Calculate standard Z-Score from raw value, mean, and standard deviation, plus find cumulative normal distribution percentile rank.',
    keywords: ['z score calculator', 'standard score online', 'normal distribution percentile', 'z value calculator'],
    h2Heading: 'Interpreting Z-Scores & Bell Curve Percentiles',
    seoOverview: 'Determine how many standard deviations a score lies above or below the mean for standardized tests, medical charts, and hypothesis testing.',
    applicationCategory: 'EducationalApplication',
    faqs: [
      { q: 'What is the Z-Score formula?', a: 'Z = (X - μ) / σ, where X is the data value, μ is the mean, and σ is the standard deviation.' },
      { q: 'What does a Z-score of +2.0 mean?', a: 'It means the value is 2 standard deviations above the mean, placing it around the 97.7th percentile in a normal distribution.' }
    ]
  },
  'permutation-calculator': {
    title: 'Permutation Calculator (nPr) — Ordered Arrangements | DigiQuant',
    description: 'Calculate exact Permutations nPr = n! / (n - r)! for ordered arrangements, seating combinations, and probability problems on DigiQuant.',
    keywords: ['permutation calculator', 'npr calculator', 'ordered arrangements math', 'combinatorics calculator'],
    h2Heading: 'When to Use Permutations (nPr)',
    seoOverview: 'Use permutations whenever the order of selected items matters—such as passwords, race rankings, or unique seating orders.',
    applicationCategory: 'EducationalApplication',
    faqs: [
      { q: 'What is the difference between nPr and nCr?', a: 'Permutations (nPr) count ordered arrangements where AB ≠ BA; Combinations (nCr) ignore order where AB = BA.' },
      { q: 'What is nPr when r equals 0?', a: 'nP0 is always equal to 1 because there is exactly one way to arrange zero items.' }
    ]
  },
  'combination-calculator': {
    title: 'Combination Calculator (nCr) — Binomial Coefficient | DigiQuant',
    description: 'Calculate Combinations nCr = n! / [r!(n - r)!] for unordered subset selections, lottery odds, and probability homework on DigiQuant.',
    keywords: ['combination calculator', 'ncr calculator', 'binomial coefficient online', 'n choose r calculator'],
    h2Heading: 'Unordered Selections with nCr',
    seoOverview: 'Quickly compute how many unique teams, committees, or card hands can be chosen from a larger pool where order does not matter.',
    applicationCategory: 'EducationalApplication',
    faqs: [
      { q: 'What is the Combination formula?', a: 'nCr = n! / [r! × (n - r)!], representing the number of ways to choose r items from n items without regard to order.' },
      { q: 'Why is nCr always smaller than or equal to nPr?', a: 'Because nCr divides nPr by r! to eliminate duplicate orderings of the same selected items.' }
    ]
  },
  'statistical-data-analysis': {
    title: 'Statistical Data Analysis Suite — Mean, Median & IQR | DigiQuant',
    description: 'Complete online statistical analyzer: compute Mean, Median, Mode, Standard Deviation, Variance, Quartiles (Q1/Q3), IQR, and Range at once.',
    keywords: ['statistical data analysis online', 'descriptive statistics calculator', 'quartiles iqr calculator', 'summary statistics'],
    h2Heading: 'Full Descriptive Statistics in One Click',
    seoOverview: 'Paste any numeric dataset to generate a comprehensive five-number summary, dispersion metrics, and central tendency profile instantly.',
    applicationCategory: 'EducationalApplication',
    faqs: [
      { q: 'What is the Interquartile Range (IQR)?', a: 'IQR = Q3 - Q1, measuring the spread of the middle 50% of your data and helping detect statistical outliers.' },
      { q: 'How should I format my dataset input?', a: 'Enter numbers separated by commas or spaces (e.g., 12, 18, 21, 25, 30) for immediate analysis.' }
    ]
  },
};

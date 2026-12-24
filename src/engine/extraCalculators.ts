import { calculateEMI } from './finance/emiEngine';
import { calculateLoanPrepayment, calculateLoanRefinance } from './finance/loanAdvancedEngine';
import { calculateNPV, calculateIRR, calculateXIRR, calculateXNPV, calculatePaybackPeriod, CashFlowDateItem } from './finance/cashFlowEngine';
import { calculateEmergencyFund } from './finance/financialPlanningEngine';
import { calculateBodyFat, calculateIdealWeight } from './health/healthEngine';
import { convertArea, convertVolume, convertSpeed, convertData } from './conversion/conversionEngine';
import { addSubtractDate } from './datetime/dateEngine';
import { calculateElectricityCost, calculateGPA } from './everyday/utilityEngine';
import { calculateOperatingLeverage, calculateBusinessValuation } from './business/businessEngine';
import { calculateTargetPrice, calculateCostPerUnit, calculateBusinessGrowth } from './business/businessAdvancedEngine';
import { calculateRentVsBuy } from './realestate/realEstateEngine';
import { calculateZScore } from './math/statisticsEngine';
import { analyzeDataset, parseDataset } from './math/dataAnalysisEngine';
import { gcd } from './math/fractionEngine';

export interface ExtraCalcResult {
  title: string;
  primaryValue: string;
  primaryLabel: string;
  summaryText: string;
  secondaryValue?: string;
  secondaryLabel?: string;
  tertiaryValue?: string;
  tertiaryLabel?: string;
  formula?: string;
  formulaExplanation?: string;
  chartSlices?: Array<{ label: string; value: number; color: string }>;
  growthData?: Array<{ label: string | number; value: number; secondaryValue?: number }>;
  schedule?: (string | number)[][];
  scheduleHeaders?: string[];
}

export interface ExtraInputFieldMeta {
  key: 'num1' | 'num2' | 'num3' | 'num4' | 'num5';
  label: string;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
}

export interface ExtraDefaultState {
  num1?: number;
  num2?: number;
  num3?: number;
  num4?: number;
  num5?: number;
  str1?: string;
  str2?: string;
  str3?: string;
  date1?: string;
  date2?: string;
  datasetText?: string;
}

export function getExtraUnitOptions(id: string): Array<{ value: string; label: string }> | null {
  switch (id) {
    case 'area-converter':
      return [
        { value: 'sqft', label: 'Square Feet (sq ft)' },
        { value: 'sqm', label: 'Square Meters (sq m)' },
        { value: 'sqyd', label: 'Square Yards / Gaj (sq yd)' },
        { value: 'sqkm', label: 'Square Kilometers (sq km)' },
        { value: 'acre', label: 'Acres' },
        { value: 'hectare', label: 'Hectares' },
      ];
    case 'speed-converter':
      return [
        { value: 'kmh', label: 'Kilometers/hour (km/h)' },
        { value: 'mph', label: 'Miles/hour (mph)' },
        { value: 'mps', label: 'Meters/second (m/s)' },
        { value: 'knot', label: 'Knots (nautical)' },
      ];
    case 'volume-converter':
      return [
        { value: 'l', label: 'Liters (L)' },
        { value: 'ml', label: 'Milliliters (mL)' },
        { value: 'gal', label: 'US Gallons (gal)' },
        { value: 'qt', label: 'Quarts (qt)' },
        { value: 'pt', label: 'Pints (pt)' },
        { value: 'cup', label: 'Cups' },
        { value: 'fl_oz', label: 'Fluid Ounces (fl oz)' },
        { value: 'cbm', label: 'Cubic Meters (m³)' },
      ];
    case 'data-converter':
      return [
        { value: 'b', label: 'Bytes (B)' },
        { value: 'kb', label: 'Kilobytes (KB)' },
        { value: 'mb', label: 'Megabytes (MB)' },
        { value: 'gb', label: 'Gigabytes (GB)' },
        { value: 'tb', label: 'Terabytes (TB)' },
      ];
    case 'energy-converter':
      return [
        { value: 'j', label: 'Joules (J)' },
        { value: 'kj', label: 'Kilojoules (kJ)' },
        { value: 'cal', label: 'Calories (cal)' },
        { value: 'kcal', label: 'Kilocalories (kcal)' },
        { value: 'kwh', label: 'Kilowatt-hours (kWh)' },
      ];
    case 'pressure-converter':
      return [
        { value: 'pa', label: 'Pascals (Pa)' },
        { value: 'kpa', label: 'Kilopascals (kPa)' },
        { value: 'bar', label: 'Bar' },
        { value: 'psi', label: 'PSI (lb/in²)' },
        { value: 'atm', label: 'Atmospheres (atm)' },
      ];
    case 'power-converter':
      return [
        { value: 'w', label: 'Watts (W)' },
        { value: 'kw', label: 'Kilowatts (kW)' },
        { value: 'mw', label: 'Megawatts (MW)' },
        { value: 'hp', label: 'Horsepower (hp)' },
        { value: 'btu', label: 'BTU/hour' },
      ];
    default:
      return null;
  }
}

export function getExtraDefaults(id: string): ExtraDefaultState | null {
  const map: Record<string, ExtraDefaultState> = {
    'average-calculator': { datasetText: '12, 18, 24, 30, 36, 42' },
    'random-number-generator': { num1: 1, num2: 100, num3: 5 },
    'matrix-calculator': { num1: 2, num2: 3, num3: 1, num4: 4 },
    'quadratic-equation-solver': { num1: 1, num2: -5, num3: 6 },
    'lcm-gcd-calculator': { num1: 24, num2: 36 },
    'loan-prepayment-calculator': { num1: 2000000, num2: 8.5, num3: 20, num4: 24, num5: 200000 },
    'refinance-calculator': { num1: 1500000, num2: 10.5, num3: 120, num4: 8.75, num5: 15000 },
    'credit-card-payoff-calculator': { num1: 50000, num2: 36, num3: 5000 },
    'home-loan-affordability-calculator': { num1: 100000, num2: 20000, num3: 8.5, num4: 20 },
    'irr-calculator': { datasetText: '-100000, 30000, 35000, 40000, 45000' },
    'xirr-calculator': { num1: 10000, num2: 12, num3: 5, datasetText: '-100000, 25000, 35000, 40000, 50000' },
    'npv-calculator': { num1: 10, datasetText: '-100000, 30000, 40000, 50000, 40000' },
    'xnpv-calculator': { num1: 10, datasetText: '-100000, 30000, 40000, 50000, 40000' },
    'payback-period-calculator': { num1: 100000, datasetText: '25000, 30000, 35000, 40000' },
    'future-value-calculator': { num1: 100000, num2: 10, num3: 10 },
    'present-value-calculator': { num1: 259374, num2: 10, num3: 10 },
    'savings-goal-calculator': { num1: 1000000, num2: 10, num3: 5 },
    'emergency-fund-calculator': { num1: 40000, num2: 6 },
    'wealth-growth-calculator': { num1: 100000, num2: 10000, num3: 12, num4: 15 },
    'body-fat-calculator': { str1: 'male', num1: 86, num2: 38, num3: 175, num4: 95 },
    'ideal-weight-calculator': { str1: 'male', num1: 175 },
    'water-intake-calculator': { num1: 70, num2: 30, str1: 'moderate' },
    'target-heart-rate-calculator': { num1: 28, num2: 65 },
    'macro-nutrient-calculator': { num1: 2200, str1: 'balanced' },
    'area-converter': { num1: 1000, str1: 'sqft', str2: 'sqm' },
    'speed-converter': { num1: 100, str1: 'kmh', str2: 'mph' },
    'volume-converter': { num1: 10, str1: 'l', str2: 'gal' },
    'data-converter': { num1: 1, str1: 'gb', str2: 'mb' },
    'energy-converter': { num1: 1, str1: 'kwh', str2: 'kcal' },
    'pressure-converter': { num1: 1, str1: 'bar', str2: 'psi' },
    'power-converter': { num1: 1, str1: 'hp', str2: 'w' },
    'date-add-subtract-calculator': { date1: new Date().toISOString().split('T')[0], num1: 90, str1: 'days', str2: 'add' },
    'time-duration-calculator': { num1: 9, num2: 30, num3: 17, num4: 45 },
    'time-zone-converter': { num1: 14, num2: 0, str1: 'IST', str2: 'UTC' },
    'tip-calculator': { num1: 1500, num2: 10, num3: 2 },
    'electricity-usage-calculator': { num1: 1500, num2: 4, num3: 8, num4: 30 },
    'gpa-calculator': { datasetText: '4:9, 3:8, 4:10, 3:7, 2:9' },
    'grade-calculator': { num1: 78, num2: 85, num3: 30 },
    'salary-calculator': { num1: 1200000, num2: 12, num3: 10 },
    'operating-leverage-calculator': { num1: 1000000, num2: 450000, num3: 300000 },
    'business-valuation-calculator': { num1: 2500000, num2: 6, num3: 500000, num4: 300000 },
    'contribution-margin-calculator': { num1: 1200, num2: 700, num3: 500 },
    'revenue-growth-calculator': { num1: 1000000, num2: 1350000 },
    'cost-per-unit-calculator': { num1: 100000, num2: 50, num3: 1000 },
    'target-price-calculator': { num1: 600, num2: 25 },
    'business-growth-calculator': { num1: 1000000, num2: 5000000, num3: 5 },
    'rent-vs-buy-calculator': { num1: 5000000, num2: 20, num3: 8.5, num4: 20000, num5: 10 },
    'property-appreciation-calculator': { num1: 5000000, num2: 7, num3: 10 },
    'real-estate-roi-calculator': { num1: 5000000, num2: 1000000, num3: 240000, num4: 60000 },
    'cap-rate-calculator': { num1: 360000, num2: 5000000 },
    'z-score-calculator': { num1: 85, num2: 70, num3: 10 },
  };
  return map[id] || null;
}

export function getExtraInputSchema(id: string): {
  mode: 'fields' | 'dataset' | 'dataset-plus-num' | 'date-offset' | 'gender-fields' | 'select-fields';
  fields?: ExtraInputFieldMeta[];
  datasetLabel?: string;
  select1Label?: string;
  select1Options?: Array<{ value: string; label: string }>;
  select2Label?: string;
  select2Options?: Array<{ value: string; label: string }>;
} | null {
  switch (id) {
    case 'average-calculator':
      return { mode: 'dataset', datasetLabel: 'Numbers (comma or space separated)' };
    case 'random-number-generator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Minimum Value' },
          { key: 'num2', label: 'Maximum Value' },
          { key: 'num3', label: 'How Many Numbers', min: 1, max: 50 },
        ],
      };
    case 'matrix-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Element a (Row 1, Col 1)' },
          { key: 'num2', label: 'Element b (Row 1, Col 2)' },
          { key: 'num3', label: 'Element c (Row 2, Col 1)' },
          { key: 'num4', label: 'Element d (Row 2, Col 2)' },
        ],
      };
    case 'quadratic-equation-solver':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Coefficient a (x²)' },
          { key: 'num2', label: 'Coefficient b (x)' },
          { key: 'num3', label: 'Constant c' },
        ],
      };
    case 'lcm-gcd-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'First Integer (A)' },
          { key: 'num2', label: 'Second Integer (B)' },
        ],
      };
    case 'loan-prepayment-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Loan Amount', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Annual Interest Rate', suffix: '%', min: 0 },
          { key: 'num3', label: 'Original Tenure', suffix: 'years', min: 1 },
          { key: 'num4', label: 'Prepay in Month #', suffix: 'mo', min: 1 },
          { key: 'num5', label: 'Prepayment Lump Sum', prefix: '₹', min: 0 },
        ],
      };
    case 'refinance-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Existing Loan Balance', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Current Interest Rate', suffix: '%', min: 0 },
          { key: 'num3', label: 'Remaining Months', suffix: 'mo', min: 1 },
          { key: 'num4', label: 'New Interest Rate', suffix: '%', min: 0 },
          { key: 'num5', label: 'Refinance / Transfer Fee', prefix: '₹', min: 0 },
        ],
      };
    case 'credit-card-payoff-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Current Card Balance', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Annual Interest Rate (APR)', suffix: '%', min: 0 },
          { key: 'num3', label: 'Monthly Payment', prefix: '₹', min: 1 },
        ],
      };
    case 'home-loan-affordability-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Monthly Net Income', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Existing Monthly EMIs', prefix: '₹', min: 0 },
          { key: 'num3', label: 'Expected Loan Rate', suffix: '%', min: 0 },
          { key: 'num4', label: 'Loan Tenure', suffix: 'years', min: 1 },
        ],
      };
    case 'irr-calculator':
    case 'xirr-calculator':
      return { mode: 'dataset', datasetLabel: 'Annual Cash Flows (start with negative investment, e.g. -100000, 30000, 35000, 40000)' };
    case 'npv-calculator':
    case 'xnpv-calculator':
      return {
        mode: 'dataset-plus-num',
        fields: [{ key: 'num1', label: 'Discount Rate', suffix: '%', min: 0 }],
        datasetLabel: 'Cash Flows per Period (comma separated, e.g. -100000, 30000, 40000)',
      };
    case 'payback-period-calculator':
      return {
        mode: 'dataset-plus-num',
        fields: [{ key: 'num1', label: 'Initial Investment', prefix: '₹', min: 0 }],
        datasetLabel: 'Annual Cash Inflows (comma separated, e.g. 25000, 30000, 35000)',
      };
    case 'future-value-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Present Value (PV)', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Annual Interest / Return Rate', suffix: '%', min: 0 },
          { key: 'num3', label: 'Number of Years', suffix: 'years', min: 0 },
        ],
      };
    case 'present-value-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Future Target Amount (FV)', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Discount Rate (Annual)', suffix: '%', min: 0 },
          { key: 'num3', label: 'Number of Years', suffix: 'years', min: 0 },
        ],
      };
    case 'savings-goal-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Target Savings Goal', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Expected Annual Return', suffix: '%', min: 0 },
          { key: 'num3', label: 'Time Horizon', suffix: 'years', min: 1 },
        ],
      };
    case 'emergency-fund-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Essential Monthly Expenses', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Months of Runway', suffix: 'months', min: 1 },
        ],
      };
    case 'wealth-growth-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Starting Portfolio', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Monthly Contribution', prefix: '₹', min: 0 },
          { key: 'num3', label: 'Annual Return Rate', suffix: '%', min: 0 },
          { key: 'num4', label: 'Horizon', suffix: 'years', min: 1 },
        ],
      };
    case 'body-fat-calculator':
      return {
        mode: 'gender-fields',
        fields: [
          { key: 'num1', label: 'Waist Circumference', suffix: 'cm', min: 20 },
          { key: 'num2', label: 'Neck Circumference', suffix: 'cm', min: 15 },
          { key: 'num3', label: 'Height', suffix: 'cm', min: 50 },
          { key: 'num4', label: 'Hip (for Female)', suffix: 'cm', min: 0 },
        ],
      };
    case 'ideal-weight-calculator':
      return {
        mode: 'gender-fields',
        fields: [{ key: 'num1', label: 'Height', suffix: 'cm', min: 100 }],
      };
    case 'water-intake-calculator':
      return {
        mode: 'select-fields',
        fields: [
          { key: 'num1', label: 'Body Weight', suffix: 'kg', min: 10 },
          { key: 'num2', label: 'Daily Exercise', suffix: 'mins', min: 0 },
        ],
        select1Label: 'Climate',
        select1Options: [
          { value: 'moderate', label: 'Moderate Climate' },
          { value: 'hot', label: 'Hot / Humid Climate (+500 ml)' },
          { value: 'cool', label: 'Cool / Winter Climate' },
        ],
      };
    case 'target-heart-rate-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Your Age', suffix: 'yrs', min: 10, max: 110 },
          { key: 'num2', label: 'Resting Heart Rate', suffix: 'bpm', min: 30, max: 120 },
        ],
      };
    case 'macro-nutrient-calculator':
      return {
        mode: 'select-fields',
        fields: [{ key: 'num1', label: 'Daily Calorie Target', suffix: 'kcal', min: 800 }],
        select1Label: 'Diet Goal / Split',
        select1Options: [
          { value: 'balanced', label: 'Balanced (30% P / 40% C / 30% F)' },
          { value: 'high_protein', label: 'Muscle Gain (40% P / 35% C / 25% F)' },
          { value: 'low_carb', label: 'Low Carb (35% P / 20% C / 45% F)' },
          { value: 'keto', label: 'Keto (25% P / 5% C / 70% F)' },
        ],
      };
    case 'date-add-subtract-calculator':
      return {
        mode: 'date-offset',
        fields: [{ key: 'num1', label: 'Offset Amount', min: 0 }],
        select1Label: 'Unit',
        select1Options: [
          { value: 'days', label: 'Days' },
          { value: 'weeks', label: 'Weeks' },
          { value: 'months', label: 'Months' },
          { value: 'years', label: 'Years' },
        ],
        select2Label: 'Operation',
        select2Options: [
          { value: 'add', label: 'Add (+)' },
          { value: 'subtract', label: 'Subtract (-)' },
        ],
      };
    case 'time-duration-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Start Hour (0-23)', min: 0, max: 23 },
          { key: 'num2', label: 'Start Minute (0-59)', min: 0, max: 59 },
          { key: 'num3', label: 'End Hour (0-23)', min: 0, max: 23 },
          { key: 'num4', label: 'End Minute (0-59)', min: 0, max: 59 },
        ],
      };
    case 'time-zone-converter':
      return {
        mode: 'select-fields',
        fields: [
          { key: 'num1', label: 'Hour (24h, 0-23)', min: 0, max: 23 },
          { key: 'num2', label: 'Minute (0-59)', min: 0, max: 59 },
        ],
        select1Label: 'From Time Zone',
        select1Options: [
          { value: 'IST', label: 'IST (India, UTC+5:30)' },
          { value: 'UTC', label: 'UTC / GMT (UTC+0)' },
          { value: 'EST', label: 'EST (US East, UTC-5)' },
          { value: 'PST', label: 'PST (US West, UTC-8)' },
          { value: 'GST', label: 'GST (Dubai, UTC+4)' },
          { value: 'SGT', label: 'SGT (Singapore, UTC+8)' },
        ],
        select2Label: 'To Time Zone',
        select2Options: [
          { value: 'UTC', label: 'UTC / GMT (UTC+0)' },
          { value: 'IST', label: 'IST (India, UTC+5:30)' },
          { value: 'EST', label: 'EST (US East, UTC-5)' },
          { value: 'PST', label: 'PST (US West, UTC-8)' },
          { value: 'GST', label: 'GST (Dubai, UTC+4)' },
          { value: 'SGT', label: 'SGT (Singapore, UTC+8)' },
        ],
      };
    case 'tip-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Bill Amount', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Tip Percentage', suffix: '%', min: 0 },
          { key: 'num3', label: 'Split Between People', suffix: 'people', min: 1 },
        ],
      };
    case 'electricity-usage-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Appliance Power', suffix: 'Watts', min: 0 },
          { key: 'num2', label: 'Usage per Day', suffix: 'hrs', min: 0, max: 24 },
          { key: 'num3', label: 'Electricity Rate', prefix: '₹', suffix: '/kWh', min: 0 },
          { key: 'num4', label: 'Billing Days', suffix: 'days', min: 1 },
        ],
      };
    case 'gpa-calculator':
      return { mode: 'dataset', datasetLabel: 'Credits:GradePoint pairs (comma separated, e.g. 4:9, 3:8, 4:10)' };
    case 'grade-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Current Score (%)', suffix: '%', min: 0, max: 100 },
          { key: 'num2', label: 'Target Course Grade (%)', suffix: '%', min: 0, max: 100 },
          { key: 'num3', label: 'Final Exam Weight (%)', suffix: '%', min: 1, max: 100 },
        ],
      };
    case 'salary-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Annual CTC', prefix: '₹', min: 0 },
          { key: 'num2', label: 'PF / Deductions (% of CTC)', suffix: '%', min: 0, max: 50 },
          { key: 'num3', label: 'Estimated Tax Rate (%)', suffix: '%', min: 0, max: 50 },
        ],
      };
    case 'operating-leverage-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Total Revenue', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Total Variable Costs', prefix: '₹', min: 0 },
          { key: 'num3', label: 'Total Fixed Costs', prefix: '₹', min: 0 },
        ],
      };
    case 'business-valuation-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Annual EBITDA', prefix: '₹', min: 0 },
          { key: 'num2', label: 'EBITDA Multiple', suffix: '×', min: 0 },
          { key: 'num3', label: 'Cash & Equivalents', prefix: '₹', min: 0 },
          { key: 'num4', label: 'Total Debt', prefix: '₹', min: 0 },
        ],
      };
    case 'contribution-margin-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Selling Price per Unit', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Variable Cost per Unit', prefix: '₹', min: 0 },
          { key: 'num3', label: 'Units Sold', min: 1 },
        ],
      };
    case 'revenue-growth-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Previous Period Revenue', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Current Period Revenue', prefix: '₹', min: 0 },
        ],
      };
    case 'cost-per-unit-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Total Fixed Overhead', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Variable Cost per Unit', prefix: '₹', min: 0 },
          { key: 'num3', label: 'Total Units Produced', min: 1 },
        ],
      };
    case 'target-price-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Cost Price per Unit', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Target Profit Margin', suffix: '%', min: 0, max: 99 },
        ],
      };
    case 'business-growth-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Current Annual Revenue', prefix: '₹', min: 1 },
          { key: 'num2', label: 'Target Annual Revenue', prefix: '₹', min: 1 },
          { key: 'num3', label: 'Years to Achieve', suffix: 'years', min: 1 },
        ],
      };
    case 'rent-vs-buy-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Property Price', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Down Payment', suffix: '%', min: 0, max: 90 },
          { key: 'num3', label: 'Loan Interest Rate', suffix: '%', min: 0 },
          { key: 'num4', label: 'Current Monthly Rent', prefix: '₹', min: 0 },
          { key: 'num5', label: 'Comparison Horizon', suffix: 'years', min: 1 },
        ],
      };
    case 'property-appreciation-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Current Property Value', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Annual Appreciation Rate', suffix: '%', min: 0 },
          { key: 'num3', label: 'Holding Period', suffix: 'years', min: 1 },
        ],
      };
    case 'real-estate-roi-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Property Purchase Price', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Cash Invested (Down Payment)', prefix: '₹', min: 1 },
          { key: 'num3', label: 'Annual Rental Income', prefix: '₹', min: 0 },
          { key: 'num4', label: 'Annual Expenses / Maintenance', prefix: '₹', min: 0 },
        ],
      };
    case 'cap-rate-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Net Operating Income (Annual)', prefix: '₹', min: 0 },
          { key: 'num2', label: 'Property Market Value', prefix: '₹', min: 1 },
        ],
      };
    case 'z-score-calculator':
      return {
        mode: 'fields',
        fields: [
          { key: 'num1', label: 'Raw Score (x)' },
          { key: 'num2', label: 'Population Mean (μ)' },
          { key: 'num3', label: 'Standard Deviation (σ)', min: 0.0001 },
        ],
      };
    default:
      return null;
  }
}

function convertGenericUnit(value: number, from: string, to: string, table: Record<string, number>): number {
  const base = (value || 0) * (table[from] ?? 1);
  return base / (table[to] ?? 1);
}

const TZ_OFFSETS: Record<string, number> = {
  IST: 5.5,
  UTC: 0,
  EST: -5,
  PST: -8,
  GST: 4,
  SGT: 8,
};

export function calculateExtraCalculator(
  id: string,
  s: {
    num1: number; num2: number; num3: number; num4: number; num5: number;
    str1: string; str2: string; str3: string; date1: string; datasetText: string;
  }
): ExtraCalcResult | null {
  const { num1, num2, num3, num4, num5, str1, str2, date1, datasetText } = s;

  switch (id) {
    case 'average-calculator': {
      const res = analyzeDataset(datasetText);
      return {
        title: 'Average & Central Tendency',
        primaryValue: `${res.mean}`,
        primaryLabel: 'Arithmetic Mean (Average)',
        secondaryValue: `${res.median}`,
        secondaryLabel: 'Median (Middle Value)',
        tertiaryValue: res.mode.length ? res.mode.join(', ') : 'None',
        tertiaryLabel: `Mode (Count: ${res.count})`,
        summaryText: `Mean: ${res.mean}, Median: ${res.median}, Sum: ${res.sum}, Count: ${res.count}`,
        formula: 'Mean = (Σx) / n',
        formulaExplanation: `Sum of ${res.count} values is ${res.sum}. Range: ${res.min} to ${res.max}.`,
      };
    }
    case 'random-number-generator': {
      const min = Math.min(Math.round(num1), Math.round(num2));
      const max = Math.max(Math.round(num1), Math.round(num2));
      const count = Math.max(1, Math.min(50, Math.round(num3 || 1)));
      const picks: number[] = [];
      const arr = new Uint32Array(count);
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        crypto.getRandomValues(arr);
        for (let i = 0; i < count; i++) {
          picks.push(min + (arr[i] % Math.max(1, max - min + 1)));
        }
      } else {
        for (let i = 0; i < count; i++) {
          picks.push(min + Math.floor(Math.random() * Math.max(1, max - min + 1)));
        }
      }
      return {
        title: 'Random Numbers Generated',
        primaryValue: picks.slice(0, 5).join(', ') + (picks.length > 5 ? '…' : ''),
        primaryLabel: `${count} number(s) between ${min} and ${max}`,
        secondaryValue: `${picks.reduce((a, b) => a + b, 0)}`,
        secondaryLabel: 'Sum of Generated Values',
        summaryText: `Random (${min}-${max}): ${picks.join(', ')}`,
        formula: 'X = min + (RandomUint32 mod (max - min + 1))',
        formulaExplanation: 'Generated securely in browser via crypto.getRandomValues().',
      };
    }
    case 'matrix-calculator': {
      const a = num1, b = num2, c = num3, d = num4;
      const det = Math.round((a * d - b * c) * 10000) / 10000;
      const trace = Math.round((a + d) * 10000) / 10000;
      const invText = det !== 0
        ? `[${(d / det).toFixed(2)}, ${(-b / det).toFixed(2)}; ${(-c / det).toFixed(2)}, ${(a / det).toFixed(2)}]`
        : 'Not Invertible (det = 0)';
      return {
        title: '2×2 Matrix Analysis',
        primaryValue: `${det}`,
        primaryLabel: 'Determinant |A|',
        secondaryValue: `${trace}`,
        secondaryLabel: 'Trace (a + d)',
        tertiaryValue: invText,
        tertiaryLabel: 'Inverse Matrix A⁻¹',
        summaryText: `det(A) = ${det}, trace = ${trace}, inverse = ${invText}`,
        formula: '|A| = (a × d) - (b × c)',
        formulaExplanation: `Transpose Aᵀ = [${a}, ${c}; ${b}, ${d}].`,
      };
    }
    case 'quadratic-equation-solver': {
      const a = num1, b = num2, c = num3;
      if (a === 0) {
        const x = b !== 0 ? -c / b : 0;
        return {
          title: 'Linear Equation Fallback (a = 0)',
          primaryValue: b !== 0 ? `x = ${x.toFixed(4)}` : 'Invalid Equation',
          primaryLabel: 'Single Root',
          summaryText: b !== 0 ? `Linear root x = ${x.toFixed(4)}` : 'Coefficient a and b cannot both be 0',
          formula: 'bx + c = 0 ⇒ x = -c / b',
        };
      }
      const disc = b * b - 4 * a * c;
      if (disc >= 0) {
        const r1 = (-b + Math.sqrt(disc)) / (2 * a);
        const r2 = (-b - Math.sqrt(disc)) / (2 * a);
        return {
          title: disc === 0 ? 'One Repeated Real Root' : 'Two Real Roots',
          primaryValue: `x₁ = ${Number(r1.toFixed(4))}`,
          primaryLabel: 'First Root',
          secondaryValue: `x₂ = ${Number(r2.toFixed(4))}`,
          secondaryLabel: 'Second Root',
          tertiaryValue: `${Number(disc.toFixed(4))}`,
          tertiaryLabel: 'Discriminant (b² - 4ac)',
          summaryText: `Roots: x₁ = ${r1.toFixed(4)}, x₂ = ${r2.toFixed(4)}, D = ${disc}`,
          formula: 'x = (-b ± √(b² - 4ac)) / 2a',
        };
      }
      const real = (-b / (2 * a)).toFixed(4);
      const imag = (Math.sqrt(-disc) / (2 * a)).toFixed(4);
      return {
        title: 'Complex Conjugate Roots',
        primaryValue: `${real} ± ${imag}i`,
        primaryLabel: 'Complex Roots',
        secondaryValue: `${Number(disc.toFixed(4))}`,
        secondaryLabel: 'Discriminant (D < 0)',
        summaryText: `Complex roots: ${real} ± ${imag}i`,
        formula: 'x = (-b ± i√|b² - 4ac|) / 2a',
      };
    }
    case 'lcm-gcd-calculator': {
      const a = Math.abs(Math.round(num1 || 0));
      const b = Math.abs(Math.round(num2 || 0));
      const g = a === 0 && b === 0 ? 0 : gcd(a, b);
      const l = g > 0 ? (a / g) * b : 0;
      return {
        title: 'LCM & GCD (HCF) Result',
        primaryValue: `${l.toLocaleString('en-IN')}`,
        primaryLabel: 'Least Common Multiple (LCM)',
        secondaryValue: `${g.toLocaleString('en-IN')}`,
        secondaryLabel: 'Greatest Common Divisor (GCD/HCF)',
        summaryText: `LCM(${a}, ${b}) = ${l}, GCD(${a}, ${b}) = ${g}`,
        formula: 'LCM(a, b) = |a × b| / GCD(a, b)',
      };
    }
    case 'loan-prepayment-calculator': {
      const res = calculateLoanPrepayment(num1, num2, num3, Math.round(num4 || 12), num5);
      return {
        title: 'Loan Prepayment Savings',
        primaryValue: `₹${res.interestSaved.toLocaleString('en-IN')}`,
        primaryLabel: 'Total Interest Saved',
        secondaryValue: `${res.monthsSaved} Months`,
        secondaryLabel: 'Tenure Reduced By',
        tertiaryValue: `₹${res.newInterest.toLocaleString('en-IN')}`,
        tertiaryLabel: `New Total Interest (was ₹${res.originalInterest.toLocaleString('en-IN')})`,
        summaryText: `Save ₹${res.interestSaved.toLocaleString('en-IN')} and close loan ${res.monthsSaved} months early.`,
        formula: 'Reduced Principal = Balance - Prepayment Lump Sum',
        chartSlices: [
          { label: 'Interest Saved', value: res.interestSaved, color: '#10b981' },
          { label: 'Remaining Interest', value: res.newInterest, color: '#4f46e5' },
        ],
      };
    }
    case 'refinance-calculator': {
      const res = calculateLoanRefinance(num1, num2, Math.max(1, num3), num4, Math.max(1, num3), num5);
      return {
        title: res.isBeneficial ? 'Refinance Saves Money' : 'Current Loan Is Better',
        primaryValue: `₹${Math.abs(res.netLifetimeSavings).toLocaleString('en-IN')}`,
        primaryLabel: res.isBeneficial ? 'Net Lifetime Savings' : 'Extra Cost of Refinancing',
        secondaryValue: `₹${res.newEmi.toLocaleString('en-IN')}`,
        secondaryLabel: `New Monthly EMI (was ₹${res.currentEmi.toLocaleString('en-IN')})`,
        tertiaryValue: `₹${res.monthlySavings.toLocaleString('en-IN')}`,
        tertiaryLabel: 'Monthly EMI Difference',
        summaryText: `Current EMI ₹${res.currentEmi} vs New EMI ₹${res.newEmi}, Net: ₹${res.netLifetimeSavings}`,
        formula: 'Net Savings = (Old EMI × N) - (New EMI × N)',
      };
    }
    case 'credit-card-payoff-calculator': {
      let balance = Math.max(0, num1 || 0);
      const r = Math.max(0, num2 || 0) / 12 / 100;
      const payment = Math.max(1, num3 || 1);
      if (r > 0 && payment <= balance * r) {
        return {
          title: 'Payment Too Low to Pay Off Debt',
          primaryValue: 'Never',
          primaryLabel: `Minimum monthly interest alone is ₹${Math.ceil(balance * r).toLocaleString('en-IN')}`,
          summaryText: 'Increase monthly payment above monthly interest charge.',
          formula: 'Monthly Interest = Balance × (APR / 12 / 100)',
        };
      }
      let months = 0;
      let totalInterest = 0;
      while (balance > 0.01 && months < 600) {
        const interest = balance * r;
        totalInterest += interest;
        balance = Math.max(0, balance + interest - payment);
        months++;
      }
      return {
        title: 'Credit Card Payoff Plan',
        primaryValue: `${months} Months`,
        primaryLabel: `Time to Debt-Free (${(months / 12).toFixed(1)} yrs)`,
        secondaryValue: `₹${Math.round(totalInterest).toLocaleString('en-IN')}`,
        secondaryLabel: 'Total Interest Paid',
        tertiaryValue: `₹${Math.round(num1 + totalInterest).toLocaleString('en-IN')}`,
        tertiaryLabel: 'Total Amount Paid',
        summaryText: `Payoff in ${months} months with ₹${Math.round(totalInterest).toLocaleString('en-IN')} interest.`,
        formula: 'Balance(t) = Balance(t-1) × (1 + r) - Monthly Payment',
      };
    }
    case 'home-loan-affordability-calculator': {
      const maxEmi = Math.max(0, num1 * 0.45 - num2);
      const r = Math.max(0, num3) / 12 / 100;
      const n = Math.max(1, num4) * 12;
      const maxLoan = r > 0 ? maxEmi * ((Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n))) : maxEmi * n;
      const estHomePrice = maxLoan / 0.8;
      return {
        title: 'Home Loan Affordability Estimate',
        primaryValue: `₹${Math.round(maxLoan).toLocaleString('en-IN')}`,
        primaryLabel: 'Estimated Max Eligible Loan',
        secondaryValue: `₹${Math.round(maxEmi).toLocaleString('en-IN')}`,
        secondaryLabel: 'Safe Max Monthly EMI (45% FOIR)',
        tertiaryValue: `₹${Math.round(estHomePrice).toLocaleString('en-IN')}`,
        tertiaryLabel: 'Approx. Property Budget (with 20% down)',
        summaryText: `Max Loan: ₹${Math.round(maxLoan).toLocaleString('en-IN')} at ₹${Math.round(maxEmi).toLocaleString('en-IN')}/mo EMI.`,
        formula: 'PV = EMI × [(1+r)^n - 1] / [r(1+r)^n]',
      };
    }
    case 'irr-calculator': {
      const flows = parseDataset(datasetText);
      const res = calculateIRR(flows);
      return {
        title: 'Internal Rate of Return (IRR)',
        primaryValue: `${res.irrPercent}%`,
        primaryLabel: 'Annualized IRR',
        secondaryValue: `${flows.length}`,
        secondaryLabel: 'Cash Flow Periods',
        summaryText: `IRR = ${res.irrPercent}% across ${flows.length} cash flows.`,
        formula: 'Σ [ CFₜ / (1 + IRR)ᵗ ] = 0',
      };
    }
    case 'xirr-calculator': {
      const flows = parseDataset(datasetText);
      const year0 = new Date().getFullYear() - Math.max(1, flows.length - 1);
      const items: CashFlowDateItem[] = flows.map((amount, idx) => ({
        date: `${year0 + idx}-01-01`,
        amount,
      }));
      const res = calculateXIRR(items);
      return {
        title: 'Extended IRR (XIRR)',
        primaryValue: `${res.xirrPercent}%`,
        primaryLabel: 'Annualized XIRR',
        secondaryValue: `${items.length}`,
        secondaryLabel: 'Dated Cash Flows',
        summaryText: `XIRR = ${res.xirrPercent}%`,
        formula: 'Σ [ CFᵢ / (1 + XIRR)^((dᵢ - d₀)/365) ] = 0',
        formulaExplanation: 'Assumes annual interval dates starting from earliest cash flow.',
      };
    }
    case 'npv-calculator': {
      const flows = parseDataset(datasetText);
      const res = calculateNPV(num1, flows);
      return {
        title: 'Net Present Value (NPV)',
        primaryValue: `₹${res.npv.toLocaleString('en-IN')}`,
        primaryLabel: res.npv >= 0 ? 'Positive NPV (Value-Adding)' : 'Negative NPV',
        secondaryValue: `${num1}%`,
        secondaryLabel: 'Discount Rate',
        summaryText: `NPV = ₹${res.npv.toLocaleString('en-IN')} at ${num1}% discount rate.`,
        formula: 'NPV = Σ [ CFₜ / (1 + r)ᵗ ]',
      };
    }
    case 'xnpv-calculator': {
      const flows = parseDataset(datasetText);
      const year0 = new Date().getFullYear();
      const items: CashFlowDateItem[] = flows.map((amount, idx) => ({
        date: `${year0 + idx}-01-01`,
        amount,
      }));
      const res = calculateXNPV(num1, items);
      return {
        title: 'Extended NPV (XNPV)',
        primaryValue: `₹${res.xnpv.toLocaleString('en-IN')}`,
        primaryLabel: 'Date-Adjusted XNPV',
        secondaryValue: `${num1}%`,
        secondaryLabel: 'Discount Rate',
        summaryText: `XNPV = ₹${res.xnpv.toLocaleString('en-IN')}`,
        formula: 'XNPV = Σ [ CFᵢ / (1 + r)^((dᵢ - d₀)/365) ]',
      };
    }
    case 'payback-period-calculator': {
      const inflows = parseDataset(datasetText);
      const res = calculatePaybackPeriod(num1, inflows);
      return {
        title: 'Payback Period Analysis',
        primaryValue: res.isRecovered ? `${res.paybackPeriodYears} Years` : 'Not Recovered',
        primaryLabel: 'Capital Recovery Period',
        secondaryValue: `₹${inflows.reduce((a, b) => a + b, 0).toLocaleString('en-IN')}`,
        secondaryLabel: 'Total Projected Inflows',
        summaryText: res.isRecovered
          ? `Investment recovered in ${res.paybackPeriodYears} years.`
          : 'Total inflows do not yet cover initial investment.',
        formula: 'Payback = Full Years + (Unrecovered Cost / Next Year Inflow)',
      };
    }
    case 'future-value-calculator': {
      const fv = num1 * Math.pow(1 + Math.max(0, num2) / 100, Math.max(0, num3));
      return {
        title: 'Future Value (FV)',
        primaryValue: `₹${Math.round(fv).toLocaleString('en-IN')}`,
        primaryLabel: `Value After ${num3} Years`,
        secondaryValue: `₹${Math.round(fv - num1).toLocaleString('en-IN')}`,
        secondaryLabel: 'Total Compound Growth',
        summaryText: `FV = ₹${Math.round(fv).toLocaleString('en-IN')}`,
        formula: 'FV = PV × (1 + r)ⁿ',
      };
    }
    case 'present-value-calculator': {
      const pv = num1 / Math.pow(1 + Math.max(0, num2) / 100, Math.max(0, num3));
      return {
        title: 'Present Value (PV)',
        primaryValue: `₹${Math.round(pv).toLocaleString('en-IN')}`,
        primaryLabel: 'Present Value Today',
        secondaryValue: `₹${Math.round(num1 - pv).toLocaleString('en-IN')}`,
        secondaryLabel: 'Total Discount Amount',
        summaryText: `PV = ₹${Math.round(pv).toLocaleString('en-IN')}`,
        formula: 'PV = FV / (1 + r)ⁿ',
      };
    }
    case 'savings-goal-calculator': {
      const r = Math.max(0, num2) / 12 / 100;
      const n = Math.max(1, num3) * 12;
      const monthly = r > 0 ? num1 * (r / (Math.pow(1 + r, n) - 1)) : num1 / n;
      return {
        title: 'Monthly Savings Goal Plan',
        primaryValue: `₹${Math.round(monthly).toLocaleString('en-IN')}`,
        primaryLabel: 'Required Monthly Deposit',
        secondaryValue: `₹${Math.round(monthly * n).toLocaleString('en-IN')}`,
        secondaryLabel: 'Total Principal Invested',
        tertiaryValue: `₹${Math.round(Math.max(0, num1 - monthly * n)).toLocaleString('en-IN')}`,
        tertiaryLabel: 'Estimated Returns Earned',
        summaryText: `Save ₹${Math.round(monthly).toLocaleString('en-IN')}/month to reach ₹${num1.toLocaleString('en-IN')}.`,
        formula: 'PMT = Target × [ r / ((1 + r)ⁿ - 1) ]',
      };
    }
    case 'emergency-fund-calculator': {
      const res = calculateEmergencyFund(num1, num2);
      return {
        title: 'Emergency Fund Runway',
        primaryValue: `₹${res.targetFund.toLocaleString('en-IN')}`,
        primaryLabel: `Target Fund (${res.targetMonths} Months)`,
        secondaryValue: `₹${res.tierEssential.toLocaleString('en-IN')}`,
        secondaryLabel: '3-Month Minimum Reserve',
        tertiaryValue: `₹${res.tierUltraSafe.toLocaleString('en-IN')}`,
        tertiaryLabel: '12-Month Full Safety Net',
        summaryText: `Target Emergency Fund: ₹${res.targetFund.toLocaleString('en-IN')}`,
        formula: 'Emergency Fund = Monthly Essential Expenses × Runway Months',
      };
    }
    case 'wealth-growth-calculator': {
      const r = Math.max(0, num3) / 12 / 100;
      const n = Math.max(1, Math.round(num4)) * 12;
      const fvLump = num1 * Math.pow(1 + r, n);
      const fvSip = r > 0 ? num2 * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) : num2 * n;
      const total = fvLump + fvSip;
      const invested = num1 + num2 * n;
      return {
        title: 'Long-Term Wealth Projection',
        primaryValue: `₹${Math.round(total).toLocaleString('en-IN')}`,
        primaryLabel: `Projected Corpus (${num4} Yrs)`,
        secondaryValue: `₹${Math.round(total - invested).toLocaleString('en-IN')}`,
        secondaryLabel: 'Wealth Gain',
        tertiaryValue: `₹${Math.round(invested).toLocaleString('en-IN')}`,
        tertiaryLabel: 'Total Contributed',
        summaryText: `Projected Wealth: ₹${Math.round(total).toLocaleString('en-IN')}`,
        formula: 'Total = PV(1+r)ⁿ + PMT × [((1+r)ⁿ - 1)/r](1+r)',
        chartSlices: [
          { label: 'Total Invested', value: Math.round(invested), color: '#64748b' },
          { label: 'Wealth Gain', value: Math.round(Math.max(0, total - invested)), color: '#4f46e5' },
        ],
      };
    }
    case 'body-fat-calculator': {
      const gender = str1 === 'female' ? 'female' : 'male';
      const res = calculateBodyFat(gender, num1, num2, num3, num4);
      return {
        title: 'Body Fat Percentage (US Navy)',
        primaryValue: `${res.bodyFatPercent}%`,
        primaryLabel: `Estimated Body Fat (${res.category})`,
        secondaryValue: `${(100 - res.bodyFatPercent).toFixed(1)}%`,
        secondaryLabel: 'Lean Mass Percentage',
        summaryText: `Body Fat: ${res.bodyFatPercent}% (${res.category})`,
        formula: gender === 'male'
          ? 'BF% = 495 / (1.0324 - 0.19077 log₁₀(W-N) + 0.15456 log₁₀(H)) - 450'
          : 'BF% = 495 / (1.29579 - 0.35004 log₁₀(W+Hip-N) + 0.221 log₁₀(H)) - 450',
      };
    }
    case 'ideal-weight-calculator': {
      const gender = str1 === 'female' ? 'female' : 'male';
      const res = calculateIdealWeight(gender, num1);
      return {
        title: 'Ideal Body Weight',
        primaryValue: `${res.idealWeightKg} kg`,
        primaryLabel: 'Devine Formula Estimate',
        secondaryValue: `${res.robinsonFormulaKg} kg`,
        secondaryLabel: 'Robinson Formula Estimate',
        summaryText: `Ideal Weight: ${res.idealWeightKg} kg (Devine) / ${res.robinsonFormulaKg} kg (Robinson)`,
        formula: gender === 'male'
          ? 'Devine: 50 kg + 2.3 × (inches over 5 ft)'
          : 'Devine: 45.5 kg + 2.3 × (inches over 5 ft)',
      };
    }
    case 'water-intake-calculator': {
      const baseMl = Math.max(0, num1) * 35;
      const exerciseMl = (Math.max(0, num2) / 30) * 350;
      const climateMl = str1 === 'hot' ? 500 : str1 === 'cool' ? -200 : 0;
      const totalMl = Math.max(1200, Math.round(baseMl + exerciseMl + climateMl));
      return {
        title: 'Daily Hydration Target',
        primaryValue: `${(totalMl / 1000).toFixed(2)} L`,
        primaryLabel: `${totalMl.toLocaleString('en-IN')} ml per day`,
        secondaryValue: `${Math.ceil(totalMl / 250)} Glasses`,
        secondaryLabel: 'Approx. 250 ml Glasses',
        summaryText: `Daily Water Intake: ${(totalMl / 1000).toFixed(2)} liters`,
        formula: 'Water (ml) = Weight(kg) × 35 + Exercise Bonus + Climate Adjustment',
      };
    }
    case 'target-heart-rate-calculator': {
      const maxHr = Math.max(100, 220 - Math.max(0, num1));
      const hrr = Math.max(20, maxHr - Math.max(30, num2));
      const fatLow = Math.round(num2 + hrr * 0.5);
      const fatHigh = Math.round(num2 + hrr * 0.7);
      const peakLow = Math.round(num2 + hrr * 0.85);
      return {
        title: 'Heart Rate Training Zones',
        primaryValue: `${fatLow}–${fatHigh} bpm`,
        primaryLabel: 'Fat-Burn / Aerobic Zone (50–70% HRR)',
        secondaryValue: `${maxHr} bpm`,
        secondaryLabel: 'Estimated Max Heart Rate',
        tertiaryValue: `${peakLow}–${maxHr} bpm`,
        tertiaryLabel: 'Peak / Anaerobic Zone (85–100%)',
        summaryText: `Max HR: ${maxHr} bpm | Target Zone: ${fatLow}-${fatHigh} bpm`,
        formula: 'Target HR = Resting HR + [(Max HR - Resting HR) × Intensity%]',
      };
    }
    case 'macro-nutrient-calculator': {
      const cal = Math.max(800, num1 || 2000);
      const splits: Record<string, [number, number, number]> = {
        balanced: [0.3, 0.4, 0.3],
        high_protein: [0.4, 0.35, 0.25],
        low_carb: [0.35, 0.2, 0.45],
        keto: [0.25, 0.05, 0.7],
      };
      const [pPct, cPct, fPct] = splits[str1] || splits.balanced;
      const pG = Math.round((cal * pPct) / 4);
      const cG = Math.round((cal * cPct) / 4);
      const fG = Math.round((cal * fPct) / 9);
      return {
        title: 'Daily Macronutrient Split',
        primaryValue: `${pG}g Protein`,
        primaryLabel: `${Math.round(pPct * 100)}% of ${cal} kcal`,
        secondaryValue: `${cG}g Carbs`,
        secondaryLabel: `${Math.round(cPct * 100)}% of calories`,
        tertiaryValue: `${fG}g Fats`,
        tertiaryLabel: `${Math.round(fPct * 100)}% of calories`,
        summaryText: `${pG}g P / ${cG}g C / ${fG}g F per day`,
        formula: 'Protein & Carbs = 4 kcal/g  |  Fat = 9 kcal/g',
        chartSlices: [
          { label: 'Protein (kcal)', value: Math.round(cal * pPct), color: '#4f46e5' },
          { label: 'Carbs (kcal)', value: Math.round(cal * cPct), color: '#10b981' },
          { label: 'Fats (kcal)', value: Math.round(cal * fPct), color: '#f59e0b' },
        ],
      };
    }
    case 'area-converter': {
      const val = convertArea(num1, str1 || 'sqft', str2 || 'sqm');
      return {
        title: 'Area Conversion Result',
        primaryValue: `${Number(val.toFixed(4))} ${str2 || 'sqm'}`,
        primaryLabel: `From ${num1} ${str1 || 'sqft'}`,
        summaryText: `${num1} ${str1} = ${val.toFixed(4)} ${str2}`,
        formula: 'Value(to) = Value(from) × Factor(from → m²) / Factor(to → m²)',
      };
    }
    case 'speed-converter': {
      const val = convertSpeed(num1, str1 || 'kmh', str2 || 'mph');
      return {
        title: 'Speed Conversion Result',
        primaryValue: `${Number(val.toFixed(3))} ${str2 || 'mph'}`,
        primaryLabel: `From ${num1} ${str1 || 'kmh'}`,
        summaryText: `${num1} ${str1} = ${val.toFixed(3)} ${str2}`,
        formula: 'Value(to) = Value(from) × Factor(from → m/s) / Factor(to → m/s)',
      };
    }
    case 'volume-converter': {
      const val = convertVolume(num1, str1 || 'l', str2 || 'gal');
      return {
        title: 'Volume Conversion Result',
        primaryValue: `${Number(val.toFixed(4))} ${str2 || 'gal'}`,
        primaryLabel: `From ${num1} ${str1 || 'l'}`,
        summaryText: `${num1} ${str1} = ${val.toFixed(4)} ${str2}`,
        formula: 'Value(to) = Value(from) × Factor(from → L) / Factor(to → L)',
      };
    }
    case 'data-converter': {
      const val = convertData(num1, str1 || 'gb', str2 || 'mb');
      return {
        title: 'Data Storage Conversion',
        primaryValue: `${Number(val.toFixed(4))} ${str2 || 'mb'}`,
        primaryLabel: `From ${num1} ${str1 || 'gb'}`,
        summaryText: `${num1} ${str1} = ${val.toFixed(4)} ${str2}`,
        formula: 'Binary Base-1024: 1 KB = 1024 B, 1 MB = 1024 KB, 1 GB = 1024 MB',
      };
    }
    case 'energy-converter': {
      const val = convertGenericUnit(num1, str1 || 'kwh', str2 || 'kcal', {
        j: 1, kj: 1000, cal: 4.184, kcal: 4184, kwh: 3600000,
      });
      return {
        title: 'Energy Conversion Result',
        primaryValue: `${Number(val.toFixed(4))} ${str2 || 'kcal'}`,
        primaryLabel: `From ${num1} ${str1 || 'kwh'}`,
        summaryText: `${num1} ${str1} = ${val.toFixed(4)} ${str2}`,
        formula: '1 kWh = 3,600,000 J  |  1 kcal = 4,184 J',
      };
    }
    case 'pressure-converter': {
      const val = convertGenericUnit(num1, str1 || 'bar', str2 || 'psi', {
        pa: 1, kpa: 1000, bar: 100000, psi: 6894.76, atm: 101325,
      });
      return {
        title: 'Pressure Conversion Result',
        primaryValue: `${Number(val.toFixed(4))} ${str2 || 'psi'}`,
        primaryLabel: `From ${num1} ${str1 || 'bar'}`,
        summaryText: `${num1} ${str1} = ${val.toFixed(4)} ${str2}`,
        formula: '1 atm = 101,325 Pa = 1.01325 bar ≈ 14.696 PSI',
      };
    }
    case 'power-converter': {
      const val = convertGenericUnit(num1, str1 || 'hp', str2 || 'w', {
        w: 1, kw: 1000, mw: 1000000, hp: 745.7, btu: 0.293071,
      });
      return {
        title: 'Power Conversion Result',
        primaryValue: `${Number(val.toFixed(4))} ${str2 || 'w'}`,
        primaryLabel: `From ${num1} ${str1 || 'hp'}`,
        summaryText: `${num1} ${str1} = ${val.toFixed(4)} ${str2}`,
        formula: '1 hp (mechanical) = 745.7 W  |  1 kW = 1,000 W',
      };
    }
    case 'date-add-subtract-calculator': {
      const unit = (str1 === 'weeks' || str1 === 'months' || str1 === 'years' ? str1 : 'days');
      const op = str2 === 'subtract' ? 'subtract' : 'add';
      const res = addSubtractDate(date1, Math.round(num1 || 0), unit, op);
      return {
        title: 'Resulting Calendar Date',
        primaryValue: res.resultingDate,
        primaryLabel: res.dayOfWeek ? `${res.dayOfWeek}` : 'Calculated Date',
        summaryText: `${date1} ${op === 'add' ? '+' : '-'} ${num1} ${unit} = ${res.resultingDate}`,
        formula: 'Target Date = Start Date ± Offset Units',
      };
    }
    case 'time-duration-calculator': {
      const startMin = Math.round(num1 || 0) * 60 + Math.round(num2 || 0);
      let endMin = Math.round(num3 || 0) * 60 + Math.round(num4 || 0);
      if (endMin < startMin) endMin += 24 * 60;
      const diff = endMin - startMin;
      const h = Math.floor(diff / 60);
      const m = diff % 60;
      return {
        title: 'Time Interval Duration',
        primaryValue: `${h} hrs ${m} mins`,
        primaryLabel: 'Total Elapsed Time',
        secondaryValue: `${diff} minutes`,
        secondaryLabel: 'In Total Minutes',
        tertiaryValue: `${(diff / 60).toFixed(2)} hours`,
        tertiaryLabel: 'Decimal Hours',
        summaryText: `Duration: ${h}h ${m}m (${diff} minutes)`,
        formula: 'Duration = End Time - Start Time (+24h if next day)',
      };
    }
    case 'time-zone-converter': {
      const fromOff = TZ_OFFSETS[str1] ?? 5.5;
      const toOff = TZ_OFFSETS[str2] ?? 0;
      const totalMins = Math.round(num1 || 0) * 60 + Math.round(num2 || 0) + Math.round((toOff - fromOff) * 60);
      const wrapped = ((totalMins % 1440) + 1440) % 1440;
      const dayShift = Math.floor(totalMins / 1440);
      const outH = String(Math.floor(wrapped / 60)).padStart(2, '0');
      const outM = String(wrapped % 60).padStart(2, '0');
      return {
        title: `Converted Time (${str1 || 'IST'} → ${str2 || 'UTC'})`,
        primaryValue: `${outH}:${outM}`,
        primaryLabel: dayShift === 0 ? 'Same Day' : dayShift > 0 ? `+${dayShift} Day (Next Day)` : `${dayShift} Day (Prev Day)`,
        secondaryValue: `${toOff - fromOff >= 0 ? '+' : ''}${toOff - fromOff} hrs`,
        secondaryLabel: 'Offset Difference',
        summaryText: `${String(Math.round(num1)).padStart(2, '0')}:${String(Math.round(num2)).padStart(2, '0')} ${str1} = ${outH}:${outM} ${str2}`,
        formula: 'Target Time = Source Time + (Target UTC Offset - Source UTC Offset)',
      };
    }
    case 'tip-calculator': {
      const tip = (num1 * Math.max(0, num2)) / 100;
      const total = num1 + tip;
      const people = Math.max(1, Math.round(num3 || 1));
      return {
        title: 'Tip & Bill Summary',
        primaryValue: `₹${Math.round(tip).toLocaleString('en-IN')}`,
        primaryLabel: `Tip Amount (${num2}%)`,
        secondaryValue: `₹${Math.round(total).toLocaleString('en-IN')}`,
        secondaryLabel: 'Total Bill with Tip',
        tertiaryValue: `₹${Math.round(total / people).toLocaleString('en-IN')}`,
        tertiaryLabel: `Per Person (${people})`,
        summaryText: `Tip: ₹${tip.toFixed(2)}, Total: ₹${total.toFixed(2)}, Per Person: ₹${(total / people).toFixed(2)}`,
        formula: 'Tip = Bill × (Tip% / 100)  |  Total = Bill + Tip',
      };
    }
    case 'electricity-usage-calculator': {
      const res = calculateElectricityCost(num1, num2, num3, Math.max(1, num4 || 30));
      return {
        title: 'Electricity Bill Estimate',
        primaryValue: `₹${res.totalCost.toLocaleString('en-IN')}`,
        primaryLabel: `Total Cost (${Math.max(1, num4 || 30)} Days)`,
        secondaryValue: `${res.totalKwh} kWh`,
        secondaryLabel: 'Total Units Consumed',
        tertiaryValue: `₹${res.dailyCost.toLocaleString('en-IN')}`,
        tertiaryLabel: 'Daily Cost',
        summaryText: `${res.totalKwh} units (kWh) = ₹${res.totalCost.toLocaleString('en-IN')}`,
        formula: 'Units (kWh) = (Watts × Hours/Day × Days) / 1000',
      };
    }
    case 'gpa-calculator': {
      const pairs = datasetText
        .split(/[,;\n]+/)
        .map(p => p.trim())
        .filter(Boolean)
        .map(p => {
          const [c, g] = p.split(':').map(Number);
          return { credits: isNaN(c) ? 0 : c, gradePoint: isNaN(g) ? 0 : g };
        })
        .filter(x => x.credits > 0);
      const res = calculateGPA(pairs);
      return {
        title: 'Weighted GPA Result',
        primaryValue: `${res.gpa}`,
        primaryLabel: 'Cumulative GPA',
        secondaryValue: `${res.totalCredits}`,
        secondaryLabel: 'Total Credits Counted',
        summaryText: `GPA: ${res.gpa} across ${res.totalCredits} credits`,
        formula: 'GPA = Σ(Credits × Grade Point) / Σ(Credits)',
      };
    }
    case 'grade-calculator': {
      const w = Math.max(0.01, Math.min(1, (num3 || 30) / 100));
      const required = (num2 - num1 * (1 - w)) / w;
      return {
        title: 'Required Final Exam Score',
        primaryValue: `${required.toFixed(1)}%`,
        primaryLabel: required <= 100 ? `Score Needed on Final (${num3}% weight)` : 'Above 100% (Check Target)',
        summaryText: `Need ${required.toFixed(1)}% on the final exam to reach ${num2}% overall.`,
        formula: 'Required = [Target - Current × (1 - Weight)] / Weight',
      };
    }
    case 'salary-calculator': {
      const monthlyGross = num1 / 12;
      const pfMonthly = (num1 * (Math.max(0, num2) / 100)) / 12;
      const taxMonthly = (num1 * (Math.max(0, num3) / 100)) / 12;
      const inHandMonthly = Math.max(0, monthlyGross - pfMonthly - taxMonthly);
      return {
        title: 'Estimated Take-Home Salary',
        primaryValue: `₹${Math.round(inHandMonthly).toLocaleString('en-IN')}`,
        primaryLabel: 'Estimated Monthly In-Hand',
        secondaryValue: `₹${Math.round(inHandMonthly * 12).toLocaleString('en-IN')}`,
        secondaryLabel: 'Annual Net Pay',
        tertiaryValue: `₹${Math.round(pfMonthly + taxMonthly).toLocaleString('en-IN')}`,
        tertiaryLabel: 'Monthly Deductions (PF + Tax)',
        summaryText: `Monthly In-Hand: ₹${Math.round(inHandMonthly).toLocaleString('en-IN')} from ₹${num1.toLocaleString('en-IN')} CTC`,
        formula: 'In-Hand = Monthly Gross - PF/Deductions - Tax',
      };
    }
    case 'operating-leverage-calculator': {
      const res = calculateOperatingLeverage(num1, num2, num3);
      return {
        title: 'Degree of Operating Leverage (DOL)',
        primaryValue: `${res.degreeOfOperatingLeverage}×`,
        primaryLabel: 'DOL Multiplier',
        secondaryValue: `₹${res.operatingIncome.toLocaleString('en-IN')}`,
        secondaryLabel: 'Operating Income (EBIT)',
        summaryText: `DOL: ${res.degreeOfOperatingLeverage}×, EBIT: ₹${res.operatingIncome.toLocaleString('en-IN')}`,
        formula: 'DOL = Contribution Margin / EBIT',
      };
    }
    case 'business-valuation-calculator': {
      const res = calculateBusinessValuation(num1, num2, num3, num4);
      return {
        title: 'Business Valuation Estimate',
        primaryValue: `₹${res.enterpriseValue.toLocaleString('en-IN')}`,
        primaryLabel: 'Enterprise Value (EV)',
        secondaryValue: `₹${res.equityValue.toLocaleString('en-IN')}`,
        secondaryLabel: 'Implied Equity Value',
        summaryText: `EV: ₹${res.enterpriseValue.toLocaleString('en-IN')}, Equity: ₹${res.equityValue.toLocaleString('en-IN')}`,
        formula: 'EV = EBITDA × Multiple  |  Equity = EV + Cash - Debt',
      };
    }
    case 'contribution-margin-calculator': {
      const cmUnit = num1 - num2;
      const cmRatio = num1 > 0 ? (cmUnit / num1) * 100 : 0;
      const totalCm = cmUnit * Math.max(0, num3);
      return {
        title: 'Contribution Margin Summary',
        primaryValue: `₹${cmUnit.toLocaleString('en-IN')}`,
        primaryLabel: 'Contribution Margin / Unit',
        secondaryValue: `${cmRatio.toFixed(2)}%`,
        secondaryLabel: 'CM Ratio (%)',
        tertiaryValue: `₹${Math.round(totalCm).toLocaleString('en-IN')}`,
        tertiaryLabel: `Total CM (${num3} units)`,
        summaryText: `CM/Unit: ₹${cmUnit} (${cmRatio.toFixed(2)}%)`,
        formula: 'CM = Selling Price - Variable Cost  |  CM% = (CM / Price) × 100',
      };
    }
    case 'revenue-growth-calculator': {
      const diff = num2 - num1;
      const pct = num1 > 0 ? (diff / num1) * 100 : 0;
      return {
        title: 'Revenue Growth Analysis',
        primaryValue: `${pct >= 0 ? '+' : ''}${pct.toFixed(2)}%`,
        primaryLabel: pct >= 0 ? 'Revenue Growth' : 'Revenue Decline',
        secondaryValue: `₹${Math.round(diff).toLocaleString('en-IN')}`,
        secondaryLabel: 'Absolute Change',
        summaryText: `Revenue change: ${pct.toFixed(2)}% (₹${Math.round(diff).toLocaleString('en-IN')})`,
        formula: 'Growth% = [(Current - Previous) / Previous] × 100',
      };
    }
    case 'cost-per-unit-calculator': {
      const res = calculateCostPerUnit(num1, num2, num3);
      return {
        title: 'Unit Cost Economics',
        primaryValue: `₹${res.costPerUnit.toLocaleString('en-IN')}`,
        primaryLabel: 'Total Cost per Unit',
        secondaryValue: `₹${res.fixedCostPerUnit.toLocaleString('en-IN')}`,
        secondaryLabel: 'Fixed Cost / Unit',
        tertiaryValue: `₹${res.totalCost.toLocaleString('en-IN')}`,
        tertiaryLabel: 'Total Production Cost',
        summaryText: `Cost/Unit: ₹${res.costPerUnit} (Total: ₹${res.totalCost})`,
        formula: 'Cost per Unit = (Fixed Costs / Units) + Variable Cost per Unit',
      };
    }
    case 'target-price-calculator': {
      const res = calculateTargetPrice(num1, num2);
      return {
        title: 'Target Selling Price',
        primaryValue: `₹${res.targetPrice.toLocaleString('en-IN')}`,
        primaryLabel: `Selling Price for ${num2}% Margin`,
        secondaryValue: `₹${res.profitPerUnit.toLocaleString('en-IN')}`,
        secondaryLabel: 'Profit per Unit',
        summaryText: `Target Price: ₹${res.targetPrice} (Profit: ₹${res.profitPerUnit}/unit)`,
        formula: 'Target Price = Cost / (1 - Margin%)',
      };
    }
    case 'business-growth-calculator': {
      const res = calculateBusinessGrowth(num1, num2, num3);
      return {
        title: 'Required Annual Growth (CAGR)',
        primaryValue: `${res.requiredAnnualGrowthPercent}%`,
        primaryLabel: 'Required Annual Growth Rate',
        secondaryValue: `${res.totalGrowthMultiple}×`,
        secondaryLabel: 'Revenue Multiple Required',
        summaryText: `Need ${res.requiredAnnualGrowthPercent}%/year to grow ${res.totalGrowthMultiple}×.`,
        formula: 'Required CAGR = (Target / Current)^(1/Years) - 1',
      };
    }
    case 'rent-vs-buy-calculator': {
      const res = calculateRentVsBuy(num1, num2, num3, Math.max(1, num5), num4, 10, 5, Math.max(1, num5));
      return {
        title: `Recommendation: ${res.recommendation}`,
        primaryValue: `₹${res.netAdvantage.toLocaleString('en-IN')}`,
        primaryLabel: `Projected Advantage (${num5} Yrs)`,
        secondaryValue: `₹${res.futurePropertyValue.toLocaleString('en-IN')}`,
        secondaryLabel: 'Future Property Value',
        tertiaryValue: `₹${res.futureRentCorpus.toLocaleString('en-IN')}`,
        tertiaryLabel: `Rent + Invest Corpus (EMI ₹${res.monthlyEmi.toLocaleString('en-IN')}/mo)`,
        summaryText: `${res.recommendation} by ₹${res.netAdvantage.toLocaleString('en-IN')} over ${num5} years.`,
        formula: 'Compare Appreciated Home Value vs Down Payment + SIP Delta Corpus',
      };
    }
    case 'property-appreciation-calculator': {
      const future = num1 * Math.pow(1 + Math.max(0, num2) / 100, Math.max(1, num3));
      const gain = future - num1;
      return {
        title: 'Property Future Value',
        primaryValue: `₹${Math.round(future).toLocaleString('en-IN')}`,
        primaryLabel: `Estimated Value After ${num3} Years`,
        secondaryValue: `₹${Math.round(gain).toLocaleString('en-IN')}`,
        secondaryLabel: 'Capital Appreciation',
        summaryText: `Estimated Value: ₹${Math.round(future).toLocaleString('en-IN')} (+₹${Math.round(gain).toLocaleString('en-IN')})`,
        formula: 'Future Value = Current Value × (1 + Appreciation Rate)ⁿ',
      };
    }
    case 'real-estate-roi-calculator': {
      const noi = num3 - num4;
      const cashOnCash = num2 > 0 ? (noi / num2) * 100 : 0;
      const grossYield = num1 > 0 ? (num3 / num1) * 100 : 0;
      return {
        title: 'Real Estate Cash-on-Cash ROI',
        primaryValue: `${cashOnCash.toFixed(2)}%`,
        primaryLabel: 'Annual Cash-on-Cash Return',
        secondaryValue: `₹${Math.round(noi).toLocaleString('en-IN')}`,
        secondaryLabel: 'Net Operating Income (Annual)',
        tertiaryValue: `${grossYield.toFixed(2)}%`,
        tertiaryLabel: 'Gross Rental Yield',
        summaryText: `Cash-on-Cash ROI: ${cashOnCash.toFixed(2)}%, NOI: ₹${Math.round(noi).toLocaleString('en-IN')}`,
        formula: 'ROI = (Annual Rent - Expenses) / Cash Invested × 100',
      };
    }
    case 'cap-rate-calculator': {
      const cap = num2 > 0 ? (num1 / num2) * 100 : 0;
      return {
        title: 'Capitalization Rate (Cap Rate)',
        primaryValue: `${cap.toFixed(2)}%`,
        primaryLabel: 'Annual Cap Rate',
        secondaryValue: `₹${Math.round(num1 / 12).toLocaleString('en-IN')}`,
        secondaryLabel: 'Monthly Net Operating Income',
        summaryText: `Cap Rate: ${cap.toFixed(2)}%`,
        formula: 'Cap Rate = (Annual NOI / Property Value) × 100',
      };
    }
    case 'z-score-calculator': {
      const res = calculateZScore(num1, num2, Math.max(0.0001, num3 || 1));
      return {
        title: 'Z-Score & Normal Percentile',
        primaryValue: `${res.zScore}`,
        primaryLabel: 'Standard Z-Score',
        secondaryValue: `${res.percentile}%`,
        secondaryLabel: 'Cumulative Percentile Rank',
        summaryText: `Z-Score: ${res.zScore} (${res.percentile}th percentile)`,
        formula: 'Z = (x - μ) / σ',
      };
    }
    default:
      return null;
  }
}

export { calculateEMI };

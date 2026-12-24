import React, { useState, useEffect, useMemo } from 'react';
import { CalculatorItem } from '../types/calculator';
import { useLanguage } from '../i18n/LanguageContext';
import { useRouter } from '../router/RouterContext';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/seo/SEOHead';
import { StructuredData } from '../components/seo/StructuredData';
import { NumberInput } from '../components/inputs/NumberInput';
import { SelectField } from '../components/inputs/SelectField';
import { ResultCard } from '../components/results/ResultCard';
import { StatMetric } from '../components/results/StatMetric';
import { FormulaBlock } from '../components/results/FormulaBlock';
import { ActionButtons } from '../components/results/ActionButtons';
import { BreakdownTable } from '../components/results/BreakdownTable';
import { ResponsiveDonutChart } from '../components/charts/ResponsiveDonutChart';
import { ResponsiveGrowthChart } from '../components/charts/ResponsiveGrowthChart';
import { DynamicIcon } from '../components/ui/DynamicIcon';
import { HistoryService } from '../services/historyService';
import { getCalculatorsByCategory } from '../registry/searchIndex';
import { CATEGORIES } from '../registry/categories';
import { getCalculatorSeo } from '../registry/seo';
import { SafeMathParser } from '../engine/math/safeMathParser';
import { calculateEMI } from '../engine/finance/emiEngine';
import { calculateSimpleInterest, calculateCompoundInterest } from '../engine/finance/interestEngine';
import { calculateSIP } from '../engine/finance/sipEngine';
import { calculateLumpsum } from '../engine/finance/lumpsumEngine';
import { calculateFD, calculateRD } from '../engine/finance/depositEngine';
import { calculateGST } from '../engine/finance/gstEngine';
import { calculateProfitLoss, calculateDiscount, calculateMargin } from '../engine/finance/commerceEngine';
import { calculateCAGR, calculateInvestmentReturn } from '../engine/finance/returnsEngine';
import { calculateROI, calculateNPV, calculateIRR, calculatePaybackPeriod } from '../engine/finance/cashFlowEngine';
import { calculateRentalYield, calculateRentVsBuy } from '../engine/realestate/realEstateEngine';
import { calculateBreakEven, calculateOperatingLeverage, calculateBusinessValuation } from '../engine/business/businessEngine';
import { calculateTargetPrice, calculateCostPerUnit, calculateBusinessGrowth } from '../engine/business/businessAdvancedEngine';
import { calculateBMI, calculateBMR, calculateCalories, calculateBodyFat, calculateIdealWeight } from '../engine/health/healthEngine';
import { calculateAge, calculateDateDifference, addSubtractDate } from '../engine/datetime/dateEngine';
import { calculateBusinessDays } from '../engine/datetime/businessDaysEngine';
import {
  convertLength,
  convertWeight,
  convertTemperature,
  convertArea,
  convertVolume,
  convertSpeed,
  convertData,
} from '../engine/conversion/conversionEngine';
import { calculateStandardDeviation, calculateZScore, calculatePermutation, calculateCombination } from '../engine/math/statisticsEngine';
import { analyzeDataset } from '../engine/math/dataAnalysisEngine';
import { calculateFractionOperation } from '../engine/math/fractionEngine';
import { simplifyRatio, solveProportion } from '../engine/math/ratioEngine';
import { calculateFuelCost, calculateSplitBill, calculateElectricityCost, calculateGPA } from '../engine/everyday/utilityEngine';
import { calculateLoanPrepayment, calculateLoanRefinance } from '../engine/finance/loanAdvancedEngine';
import { calculateEmergencyFund, calculateRetirementCorpus } from '../engine/finance/financialPlanningEngine';
import { calculateAnnualizedReturn, calculateExpenseRatioImpact, calculateRealReturn } from '../engine/finance/advancedFinanceEngine';
import { convertCurrency, CURRENCY_RATES, fetchLiveCurrencyRates, getFallbackRatesMap, LiveRatesPayload } from '../engine/conversion/currencyEngine';
import { calculateExtraCalculator, getExtraDefaults, getExtraInputSchema, getExtraUnitOptions } from '../engine/extraCalculators';
import { getCalculatorGuide } from '../registry/calculatorGuides';
import { getCalculatorArticleMedia } from '../registry/calculatorArticleMedia';
import { CalculatorArticle } from '../components/results/CalculatorArticle';
import { ArrowRight, RotateCcw, ShieldCheck, ChevronDown, RefreshCw, ArrowLeftRight, Calculator } from 'lucide-react';

interface CalculationViewResult {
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

export const CalculatorViewPage: React.FC<{ calculator: CalculatorItem }> = ({ calculator }) => {
  const { language, t } = useLanguage();
  const { navigate } = useRouter();

  // Track recently used
  useEffect(() => {
    HistoryService.addRecentlyUsed(calculator.id);
  }, [calculator.id]);

  // Generic State inputs
  const [num1, setNum1] = useState<number>(100000);
  const [num2, setNum2] = useState<number>(8.5);
  const [num3, setNum3] = useState<number>(5);
  const [num4, setNum4] = useState<number>(0);
  const [num5, setNum5] = useState<number>(0);
  const [str1, setStr1] = useState<string>('exclusive');
  const [str2, setStr2] = useState<string>('years');
  const [str3, setStr3] = useState<string>('loss');
  const [date1, setDate1] = useState<string>(() => new Date(Date.now() - 365 * 25 * 24 * 3600 * 1000).toISOString().split('T')[0]);
  const [date2, setDate2] = useState<string>(() => new Date().toISOString().split('T')[0]);
  const [mathExpression, setMathExpression] = useState<string>('25 * (40 + 60) / 2');
  const [datasetText, setDatasetText] = useState<string>('12, 15, 18, 22, 25, 29, 31, 35, 42, 50');
  const [fxData, setFxData] = useState<LiveRatesPayload>(() => ({
    rates: getFallbackRatesMap(),
    updatedAt: 'Checking live rates...',
    fetchedAt: 0,
    source: 'fallback',
    provider: 'Reference',
  }));
  const [fxLoading, setFxLoading] = useState<boolean>(false);

  const loadLiveFxRates = async (forceRefresh = false) => {
    setFxLoading(true);
    try {
      const payload = await fetchLiveCurrencyRates(forceRefresh);
      setFxData(payload);
    } finally {
      setFxLoading(false);
    }
  };

  useEffect(() => {
    if (calculator.id === 'currency-converter') {
      loadLiveFxRates(false);
    }
  }, [calculator.id]);

  // Specific default init per calculator
  useEffect(() => {
    if (calculator.id === 'bmi-calculator') {
      setNum1(175); // cm
      setNum2(70); // kg
      setNum3(5); // ft
      setNum4(9); // in
      setStr1('cm'); // height unit
    } else if (calculator.id === 'bmr-calculator' || calculator.id === 'calorie-calculator') {
      setNum1(28); // age
      setNum2(172); // height cm
      setNum3(70); // weight kg
      setStr1('male'); // gender
      setStr2('moderate'); // activity
      setStr3('loss'); // goal
    } else if (calculator.id === 'sip-calculator') {
      setNum1(5000); // monthly
      setNum2(12); // return %
      setNum3(10); // years
      setNum4(0); // step up %
    } else if (calculator.id === 'lumpsum-calculator') {
      setNum1(100000);
      setNum2(12);
      setNum3(10);
    } else if (
      calculator.id === 'emi-calculator' ||
      calculator.id === 'car-emi-calculator' ||
      calculator.id === 'bike-emi-calculator' ||
      calculator.id === 'home-loan-emi-calculator' ||
      calculator.id === 'personal-loan-emi-calculator' ||
      calculator.id === 'tractor-emi-calculator' ||
      calculator.id === 'loan-calculator' ||
      calculator.id === 'auto-loan-calculator' ||
      calculator.id === 'mortgage-calculator'
    ) {
      if (calculator.id === 'bike-emi-calculator') {
        setNum1(100000);
        setNum2(10);
        setNum3(24);
        setStr1('flat');
        setStr2('months');
      } else if (calculator.id === 'car-emi-calculator' || calculator.id === 'auto-loan-calculator') {
        setNum1(800000);
        setNum2(9);
        setNum3(5);
        setStr1('reducing');
        setStr2('years');
      } else if (calculator.id === 'home-loan-emi-calculator' || calculator.id === 'mortgage-calculator') {
        setNum1(3500000);
        setNum2(8.5);
        setNum3(20);
        setStr1('reducing');
        setStr2('years');
      } else if (calculator.id === 'personal-loan-emi-calculator') {
        setNum1(300000);
        setNum2(12);
        setNum3(3);
        setStr1('reducing');
        setStr2('years');
      } else if (calculator.id === 'tractor-emi-calculator') {
        setNum1(600000);
        setNum2(11);
        setNum3(5);
        setStr1('flat');
        setStr2('years');
      } else {
        setNum1(100000);
        setNum2(10);
        setNum3(1);
        setStr1('reducing');
        setStr2('years');
      }
    } else if (calculator.id === 'simple-interest-calculator') {
      setNum1(100000);
      setNum2(12);
      setNum3(1);
      setStr1('annual'); // annual vs monthly/saikda
      setStr2('years'); // years | months | days
    } else if (calculator.id === 'compound-interest-calculator') {
      setNum1(100000);
      setNum2(10);
      setNum3(5);
      setStr1('annually'); // compounding frequency
    } else if (calculator.id === 'gst-calculator') {
      setNum1(10000);
      setNum2(18);
      setStr1('exclusive');
    } else if (calculator.id === 'cagr-calculator') {
      setNum1(50000);
      setNum2(125000);
      setNum3(5);
    } else if (calculator.id === 'roi-calculator') {
      setNum1(100000);
      setNum2(135000);
    } else if (calculator.id === 'rule-of-72-calculator') {
      setNum1(12);
    } else if (calculator.id === 'inflation-calculator') {
      setNum1(100000);
      setNum2(6);
      setNum3(10);
    } else if (calculator.id === 'profit-loss-calculator' || calculator.id === 'margin-calculator') {
      setNum1(1000);
      setNum2(1250);
    } else if (calculator.id === 'percentage-calculator') {
      setNum1(25);
      setNum2(400);
      setStr1('of'); // of | what_pct | change
    } else if (calculator.id === 'scientific-calculator' || calculator.id === 'basic-calculator') {
      setMathExpression('sqrt(144) + 25 * 4');
    } else if (calculator.id === 'age-calculator') {
      setDate1('1998-05-15');
      setDate2(new Date().toISOString().split('T')[0]);
    } else if (calculator.id === 'break-even-calculator') {
      setNum1(50000); // fixed
      setNum2(120); // price
      setNum3(40); // variable cost
    } else if (calculator.id === 'discount-calculator') {
      setNum1(1000);
      setNum2(20);
      setNum3(0); // extra coupon %
    } else if (calculator.id === 'fd-calculator') {
      setNum1(100000);
      setNum2(7.1);
      setNum3(5);
    } else if (calculator.id === 'currency-converter') {
      setNum1(100);
      setStr1('USD');
      setStr2('INR');
    } else if (calculator.id === 'rd-calculator') {
      setNum1(5000);
      setNum2(7.0);
      setNum3(36); // months
    } else if (calculator.id === 'fuel-cost-calculator') {
      setNum1(350); // km
      setNum2(18); // km/L
      setNum3(100); // INR/L
    } else if (calculator.id === 'split-bill-calculator') {
      setNum1(1200); // bill
      setNum2(5); // tip %
      setNum3(4); // people
    } else if (calculator.id === 'rental-yield-calculator') {
      setNum1(3500000); // property value
      setNum2(20000); // monthly rent
      setNum3(15000); // annual maintenance
    } else if (calculator.id === 'permutation-calculator' || calculator.id === 'combination-calculator') {
      setNum1(10);
      setNum2(3);
    } else if (calculator.id === 'fraction-calculator') {
      setNum1(1);
      setNum2(2);
      setNum3(1);
      setNum4(4);
      setStr1('+');
    } else if (calculator.id === 'ratio-calculator') {
      setNum1(16);
      setNum2(9);
    } else if (calculator.id === 'retirement-corpus-calculator') {
      setNum1(30);
      setNum2(60);
      setNum3(85);
      setNum4(50000);
    } else if (calculator.id === 'length-converter') {
      setNum1(1);
      setStr1('m');
      setStr2('ft');
    } else if (calculator.id === 'weight-converter') {
      setNum1(1);
      setStr1('kg');
      setStr2('lb');
    } else if (calculator.id === 'temperature-converter') {
      setNum1(100);
      setStr1('C');
      setStr2('F');
    } else if (calculator.id === 'date-difference-calculator' || calculator.id === 'business-days-calculator') {
      setDate1(new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString().split('T')[0]);
      setDate2(new Date().toISOString().split('T')[0]);
    } else if (
      calculator.id === 'standard-deviation-calculator' ||
      calculator.id === 'variance-calculator' ||
      calculator.id === 'statistical-data-analysis'
    ) {
      setDatasetText('12, 15, 18, 22, 25, 29, 31, 35, 42, 50');
    } else {
      const extraDefaults = getExtraDefaults(calculator.id);
      if (extraDefaults) {
        if (extraDefaults.num1 !== undefined) setNum1(extraDefaults.num1);
        if (extraDefaults.num2 !== undefined) setNum2(extraDefaults.num2);
        if (extraDefaults.num3 !== undefined) setNum3(extraDefaults.num3);
        if (extraDefaults.num4 !== undefined) setNum4(extraDefaults.num4);
        if (extraDefaults.num5 !== undefined) setNum5(extraDefaults.num5);
        if (extraDefaults.str1 !== undefined) setStr1(extraDefaults.str1);
        if (extraDefaults.str2 !== undefined) setStr2(extraDefaults.str2);
        if (extraDefaults.str3 !== undefined) setStr3(extraDefaults.str3);
        if (extraDefaults.date1 !== undefined) setDate1(extraDefaults.date1);
        if (extraDefaults.date2 !== undefined) setDate2(extraDefaults.date2);
        if (extraDefaults.datasetText !== undefined) setDatasetText(extraDefaults.datasetText);
      }
    }
  }, [calculator.id]);

  // Main Calculation Resolver
  const calculation = useMemo<CalculationViewResult>(() => {
    switch (calculator.id) {
      // 1. Math
      case 'basic-calculator':
      case 'scientific-calculator': {
        const res = SafeMathParser.evaluate(mathExpression);
        return {
          title: 'Computed Expression Result',
          primaryValue: res.value.toLocaleString(),
          primaryLabel: 'Evaluated Result',
          summaryText: `Expression: ${mathExpression} = ${res.value}`,
          formula: mathExpression,
          formulaExplanation: 'Parsed securely via client-side Abstract Syntax Tree (AST) recursion.',
        };
      }
      case 'percentage-calculator': {
        const mode = str1 === 'what_pct' || str1 === 'change' ? str1 : 'of';
        if (mode === 'what_pct') {
          const pct = num2 !== 0 ? Math.round((num1 / num2) * 10000) / 100 : 0;
          return {
            title: 'Percentage Share / Marks Result',
            primaryValue: `${pct}%`,
            primaryLabel: `${num1} out of ${num2}`,
            secondaryValue: `${num1} / ${num2}`,
            secondaryLabel: 'Ratio Fraction',
            summaryText: `${num1} is ${pct}% of ${num2}`,
            formula: 'Percentage = (Part ÷ Total) × 100',
            formulaExplanation: 'Ideal for exam marks percentage, discounts, and share calculations.',
          };
        }
        if (mode === 'change') {
          const diff = num2 - num1;
          const pctChange = num1 !== 0 ? Math.round((diff / num1) * 10000) / 100 : 0;
          const direction = diff >= 0 ? 'Increase' : 'Decrease';
          return {
            title: `Percentage ${direction}`,
            primaryValue: `${pctChange > 0 ? '+' : ''}${pctChange}%`,
            primaryLabel: `${direction} from ${num1} to ${num2}`,
            secondaryValue: `${diff >= 0 ? '+' : ''}${Math.round(diff * 100) / 100}`,
            secondaryLabel: 'Absolute Difference',
            summaryText: `Change from ${num1} to ${num2} is ${pctChange > 0 ? '+' : ''}${pctChange}%`,
            formula: '% Change = [(New - Old) ÷ Old] × 100',
            formulaExplanation: 'Shows growth or reduction between an old value and a new value.',
          };
        }
        const result = Math.round(((num1 / 100) * num2) * 100) / 100;
        const pctDiff = num1 > 0 ? ((num2 - num1) / num1) * 100 : 0;
        return {
          title: 'Percentage Results',
          primaryValue: result.toLocaleString('en-IN'),
          primaryLabel: `${num1}% of ${num2.toLocaleString('en-IN')}`,
          secondaryValue: `${Math.round(pctDiff * 100) / 100}%`,
          secondaryLabel: `Percentage change from ${num1} to ${num2}`,
          summaryText: `${num1}% of ${num2} is ${result}`,
          formula: 'Result = (X / 100) × Y',
          formulaExplanation: 'Standard base-100 proportional scaling.',
        };
      }
      case 'fraction-calculator': {
        const res = calculateFractionOperation(num1 || 1, num2 || 2, num3 || 1, num4 || 4, str1 as any || '+');
        return {
          title: 'Fraction Result',
          primaryValue: `${res.numerator}/${res.denominator}`,
          primaryLabel: 'Simplified Fraction',
          secondaryValue: (res.decimal ?? 0).toString(),
          secondaryLabel: 'Decimal Equivalent',
          summaryText: `Result: ${res.numerator}/${res.denominator} (${res.decimal ?? 0})`,
          formula: `${num1}/${num2} ${str1 || '+'} ${num3}/${num4} = ${res.numerator}/${res.denominator}`,
        };
      }
      case 'ratio-calculator': {
        const res = simplifyRatio(num1 || 16, num2 || 9);
        return {
          title: 'Simplified Ratio',
          primaryValue: res.string,
          primaryLabel: 'Normalized Ratio (A:B)',
          secondaryValue: (res.decimal ?? 0).toString(),
          secondaryLabel: 'Quotient (A / B)',
          summaryText: `Simplified: ${res.string}`,
          formula: 'A : B = (A / GCD) : (B / GCD)',
        };
      }

      // 2. Finance
      case 'emi-calculator':
      case 'car-emi-calculator':
      case 'bike-emi-calculator':
      case 'home-loan-emi-calculator':
      case 'personal-loan-emi-calculator':
      case 'tractor-emi-calculator':
      case 'loan-calculator':
      case 'auto-loan-calculator':
      case 'mortgage-calculator': {
        const rateType: 'reducing' | 'flat' = str1 === 'flat' ? 'flat' : 'reducing';
        const tenureUnit: 'years' | 'months' = str2 === 'months' ? 'months' : 'years';
        const res = calculateEMI({
          loanAmount: num1,
          annualInterestRate: num2,
          tenure: num3,
          tenureUnit,
          rateType,
        });
        const isFlat = res.rateType === 'flat';
        return {
          title: isFlat ? 'Flat Rate EMI Breakdown (Bike / Showroom / NBFC)' : 'Reducing Balance EMI Breakdown (Bank Loan)',
          primaryValue: `₹${res.monthlyEmi.toLocaleString('en-IN')}`,
          primaryLabel: isFlat ? 'Monthly EMI (Flat Rate)' : 'Monthly Payment (EMI)',
          secondaryValue: `₹${res.totalInterest.toLocaleString('en-IN')}`,
          secondaryLabel: 'Total Interest Payable',
          tertiaryValue: `₹${res.totalPayment.toLocaleString('en-IN')}`,
          tertiaryLabel: 'Total Amount Payable',
          summaryText: `Mode: ${isFlat ? 'Flat Rate' : 'Reducing Balance'} | Monthly EMI: ₹${res.monthlyEmi.toLocaleString('en-IN')}, Total Interest: ₹${res.totalInterest.toLocaleString('en-IN')}${isFlat ? ` (Effective Reducing Rate ≈ ${res.effectiveAnnualRate}%)` : ''}`,
          formula: isFlat
            ? 'Total Interest = P × R × T  |  EMI = (P + Total Interest) / N'
            : 'EMI = [P × R × (1+R)^N] / [(1+R)^N - 1]',
          formulaExplanation: isFlat
            ? `Flat rate charges interest on the full loan amount (₹${res.principalAmount.toLocaleString('en-IN')}) for the entire tenure — common for 2-wheelers, bikes, tractors & showroom finance. Your ${num2}% Flat Rate is roughly equal to ${res.effectiveAnnualRate}% p.a. Reducing Balance Bank Rate.`
            : 'P = Loan Principal, R = Monthly Interest Rate, N = Tenure in Months. Standard RBI reducing balance formula used by banks for Home, Car & Personal loans.',
          chartSlices: [
            { label: 'Principal', value: res.principalAmount, color: '#4f46e5' },
            { label: 'Total Interest', value: res.totalInterest, color: '#f59e0b' },
          ],
          schedule: res.schedule.map(r => [
            `Month ${r.month}`,
            `₹${r.emi.toLocaleString('en-IN')}`,
            `₹${r.principalPaid.toLocaleString('en-IN')}`,
            `₹${r.interestPaid.toLocaleString('en-IN')}`,
            `₹${r.balance.toLocaleString('en-IN')}`,
          ]),
          scheduleHeaders: ['Period', 'EMI (₹)', 'Principal (₹)', 'Interest (₹)', 'Balance (₹)'],
        };
      }
      case 'simple-interest-calculator': {
        const isMonthlyRate = str1 === 'monthly';
        const annualRate = isMonthlyRate ? num2 * 12 : num2;
        const timeUnit: 'years' | 'months' | 'days' =
          str2 === 'months' || str2 === 'days' ? str2 : 'years';
        const res = calculateSimpleInterest({
          principal: num1,
          annualInterestRate: annualRate,
          time: num3,
          timeUnit,
        });
        return {
          title: isMonthlyRate
            ? 'Simple Interest (Monthly / Saikda Rate)'
            : 'Simple Interest Results (Annual Rate)',
          primaryValue: `₹${res.interestEarned.toLocaleString('en-IN')}`,
          primaryLabel: 'Interest Earned',
          secondaryValue: `₹${res.totalAmount.toLocaleString('en-IN')}`,
          secondaryLabel: 'Total Maturity Sum',
          tertiaryValue: isMonthlyRate ? `${annualRate}% p.a.` : `${Math.round((num2 / 12) * 100) / 100}% / mo`,
          tertiaryLabel: isMonthlyRate ? 'Equivalent Annual Rate' : 'Equivalent Monthly (Saikda) Rate',
          summaryText: `Interest: ₹${res.interestEarned.toLocaleString('en-IN')}, Total Maturity: ₹${res.totalAmount.toLocaleString('en-IN')}`,
          formula: isMonthlyRate
            ? 'I = (P × Monthly Rate% × Months) / 100'
            : 'I = (P × R × T) / 100',
          formulaExplanation: isMonthlyRate
            ? `Indian Saikda / monthly rate mode: ₹${num2} per ₹100 per month = ${annualRate}% per year.`
            : 'Calculated using standard simple interest formula on the original principal.',
          chartSlices: [
            { label: 'Principal', value: res.principal, color: '#4f46e5' },
            { label: 'Interest', value: res.interestEarned, color: '#10b981' },
          ],
        };
      }
      case 'compound-interest-calculator': {
        const freq: 'annually' | 'semi-annually' | 'quarterly' | 'monthly' | 'daily' =
          str1 === 'semi-annually' || str1 === 'quarterly' || str1 === 'monthly' || str1 === 'daily'
            ? str1
            : 'annually';
        const res = calculateCompoundInterest({
          principal: num1,
          annualInterestRate: num2,
          timeYears: num3,
          compoundingFrequency: freq,
        });
        const freqLabelMap: Record<typeof freq, string> = {
          annually: 'Annually (1×/yr)',
          'semi-annually': 'Half-Yearly (2×/yr)',
          quarterly: 'Quarterly (4×/yr)',
          monthly: 'Monthly (12×/yr)',
          daily: 'Daily (365×/yr)',
        };
        return {
          title: `Compound Interest (${freqLabelMap[freq]})`,
          primaryValue: `₹${res.interestEarned.toLocaleString('en-IN')}`,
          primaryLabel: 'Compound Interest Earned',
          secondaryValue: `₹${res.finalAmount.toLocaleString('en-IN')}`,
          secondaryLabel: 'Final Accumulated Corpus',
          summaryText: `Compound Interest (${freq}): ₹${res.interestEarned.toLocaleString('en-IN')}, Maturity: ₹${res.finalAmount.toLocaleString('en-IN')}`,
          formula: 'A = P × (1 + r/n)^(n×t)',
          formulaExplanation: `Interest compounded ${freqLabelMap[freq].toLowerCase()}.`,
          chartSlices: [
            { label: 'Principal', value: res.principal, color: '#4f46e5' },
            { label: 'Compound Interest', value: res.interestEarned, color: '#10b981' },
          ],
        };
      }
      case 'gst-calculator': {
        const res = calculateGST(num1, num2, str1 as any);
        return {
          title: 'GST Tax Calculation',
          primaryValue: `₹${res.gstAmount.toLocaleString('en-IN')}`,
          primaryLabel: 'Total GST Amount',
          secondaryValue: `₹${res.totalAmount.toLocaleString('en-IN')}`,
          secondaryLabel: 'Final Total Amount',
          tertiaryValue: `₹${res.cgst.toLocaleString('en-IN')}`,
          tertiaryLabel: 'CGST / SGST Split (50% each)',
          summaryText: `GST Amount: ₹${res.gstAmount.toLocaleString('en-IN')}, Total: ₹${res.totalAmount.toLocaleString('en-IN')}`,
          formula: str1 === 'exclusive' ? 'GST = (Amount × Rate) / 100' : 'Net = (Amount × 100) / (100 + Rate)',
          chartSlices: [
            { label: 'Net Amount', value: res.netAmount, color: '#4f46e5' },
            { label: 'GST Tax', value: res.gstAmount, color: '#ef4444' },
          ],
        };
      }
      case 'discount-calculator': {
        const baseDiscount = calculateDiscount(num1, num2);
        const extraCouponPct = Math.max(0, Math.min(100, num3 || 0));
        const extraSaving = Math.round(((baseDiscount.finalPrice * extraCouponPct) / 100) * 100) / 100;
        const finalPrice = Math.round((baseDiscount.finalPrice - extraSaving) * 100) / 100;
        const totalSaved = Math.round((num1 - finalPrice) * 100) / 100;
        const effectivePct = num1 > 0 ? Math.round((totalSaved / num1) * 10000) / 100 : 0;
        return {
          title: extraCouponPct > 0 ? 'Discount + Extra Coupon Savings' : 'Discount Savings',
          primaryValue: `₹${finalPrice.toLocaleString('en-IN')}`,
          primaryLabel: 'Final Price to Pay',
          secondaryValue: `₹${totalSaved.toLocaleString('en-IN')}`,
          secondaryLabel: 'Total Savings',
          tertiaryValue: `${effectivePct}%`,
          tertiaryLabel: 'Effective Combined Discount',
          summaryText: `Final Price: ₹${finalPrice.toLocaleString('en-IN')}, Total Savings: ₹${totalSaved.toLocaleString('en-IN')} (${effectivePct}%)`,
          formula: extraCouponPct > 0
            ? 'Final = Price × (1 - D1/100) × (1 - D2/100)'
            : 'Savings = (Price × Discount%) / 100',
          chartSlices: [
            { label: 'Final Price', value: finalPrice, color: '#4f46e5' },
            { label: 'Discount Saved', value: totalSaved, color: '#10b981' },
          ],
        };
      }
      case 'profit-loss-calculator': {
        const res = calculateProfitLoss(num1, num2);
        return {
          title: res.isProfit ? 'Net Profit Result' : 'Net Loss Result',
          primaryValue: `₹${res.difference.toLocaleString('en-IN')}`,
          primaryLabel: res.isProfit ? 'Profit Amount' : 'Loss Amount',
          secondaryValue: `${res.percentage}%`,
          secondaryLabel: res.isProfit ? 'Profit Percentage' : 'Loss Percentage',
          summaryText: `${res.isProfit ? 'Profit' : 'Loss'}: ₹${res.difference.toLocaleString('en-IN')} (${res.percentage}%)`,
          formula: 'Profit/Loss% = (|SP - CP| / CP) × 100',
        };
      }
      case 'margin-calculator': {
        const res = calculateMargin(num1, num2);
        return {
          title: 'Margin & Markup Results',
          primaryValue: `${res.grossMarginPercent}%`,
          primaryLabel: 'Gross Margin Percentage',
          secondaryValue: `${res.markupPercent}%`,
          secondaryLabel: 'Cost Markup Percentage',
          tertiaryValue: `₹${res.grossProfit.toLocaleString('en-IN')}`,
          tertiaryLabel: 'Gross Profit',
          summaryText: `Gross Margin: ${res.grossMarginPercent}%, Markup: ${res.markupPercent}%`,
          formula: 'Margin = (Revenue - Cost) / Revenue × 100',
        };
      }
      case 'fd-calculator': {
        const res = calculateFD(num1, num2, num3);
        return {
          title: 'Fixed Deposit (FD) Maturity',
          primaryValue: `₹${res.maturityAmount.toLocaleString('en-IN')}`,
          primaryLabel: 'Maturity Amount',
          secondaryValue: `₹${res.totalInterest.toLocaleString('en-IN')}`,
          secondaryLabel: 'Total Interest Earned',
          summaryText: `Maturity: ₹${res.maturityAmount.toLocaleString('en-IN')}, Interest: ₹${res.totalInterest.toLocaleString('en-IN')}`,
          formula: 'A = P × (1 + r/4)^(4×t)',
          chartSlices: [
            { label: 'Principal', value: res.principal, color: '#4f46e5' },
            { label: 'Interest', value: res.totalInterest, color: '#10b981' },
          ],
        };
      }
      case 'rd-calculator': {
        const res = calculateRD(num1, num2, num3);
        return {
          title: 'Recurring Deposit (RD) Maturity',
          primaryValue: `₹${res.maturityAmount.toLocaleString('en-IN')}`,
          primaryLabel: 'Maturity Value',
          secondaryValue: `₹${res.totalInterest.toLocaleString('en-IN')}`,
          secondaryLabel: 'Interest Yield',
          summaryText: `Maturity: ₹${res.maturityAmount.toLocaleString('en-IN')}, Interest: ₹${res.totalInterest.toLocaleString('en-IN')}`,
          chartSlices: [
            { label: 'Deposited Amount', value: res.totalDeposited, color: '#4f46e5' },
            { label: 'Interest Earned', value: res.totalInterest, color: '#10b981' },
          ],
        };
      }

      // 3. Investment
      case 'sip-calculator': {
        const res = calculateSIP({
          monthlyInvestment: num1,
          expectedAnnualReturn: num2,
          durationYears: num3,
          stepUpPercentage: num4,
        });
        return {
          title: 'SIP Wealth Accumulation',
          primaryValue: `₹${res.totalCorpus.toLocaleString('en-IN')}`,
          primaryLabel: 'Expected Future Value',
          secondaryValue: `₹${res.estimatedReturns.toLocaleString('en-IN')}`,
          secondaryLabel: 'Estimated Wealth Gain',
          tertiaryValue: `₹${res.totalInvested.toLocaleString('en-IN')}`,
          tertiaryLabel: 'Total Invested Amount',
          summaryText: `Total Corpus: ₹${res.totalCorpus.toLocaleString('en-IN')}, Wealth Gain: ₹${res.estimatedReturns.toLocaleString('en-IN')}`,
          formula: 'M = P × [ (1 + i)^n - 1 ] × (1 + i) / i',
          formulaExplanation: 'i = Monthly return rate, n = Total number of installments.',
          chartSlices: [
            { label: 'Total Invested', value: res.totalInvested, color: '#64748b' },
            { label: 'Estimated Returns', value: res.estimatedReturns, color: '#4f46e5' },
          ],
          growthData: res.yearlyBreakdown.map(b => ({
            label: `Yr ${b.year}`,
            value: b.value,
            secondaryValue: b.invested,
          })),
        };
      }
      case 'lumpsum-calculator': {
        const res = calculateLumpsum({
          initialInvestment: num1,
          expectedAnnualReturn: num2,
          durationYears: num3,
        });
        return {
          title: 'Lumpsum Investment Results',
          primaryValue: `₹${res.maturityValue.toLocaleString('en-IN')}`,
          primaryLabel: 'Total Maturity Value',
          secondaryValue: `₹${res.estimatedReturns.toLocaleString('en-IN')}`,
          secondaryLabel: 'Estimated Gain',
          summaryText: `Future Value: ₹${res.maturityValue.toLocaleString('en-IN')}, Returns: ₹${res.estimatedReturns.toLocaleString('en-IN')}`,
          formula: 'FV = PV × (1 + r)^n',
          chartSlices: [
            { label: 'Initial Capital', value: res.totalInvested, color: '#64748b' },
            { label: 'Wealth Gain', value: res.estimatedReturns, color: '#10b981' },
          ],
          growthData: res.yearlyBreakdown.map(b => ({
            label: `Yr ${b.year}`,
            value: b.value,
            secondaryValue: b.invested,
          })),
        };
      }
      case 'cagr-calculator': {
        const res = calculateCAGR(num1, num2, num3);
        return {
          title: 'CAGR Growth Rate',
          primaryValue: `${res.cagrPercent}%`,
          primaryLabel: 'Compound Annual Growth Rate',
          secondaryValue: `${res.totalGrowthPercent}%`,
          secondaryLabel: 'Absolute Growth Percentage',
          tertiaryValue: `₹${res.absoluteGain.toLocaleString('en-IN')}`,
          tertiaryLabel: 'Net Absolute Gain',
          summaryText: `CAGR: ${res.cagrPercent}%, Absolute Growth: ${res.totalGrowthPercent}%`,
          formula: 'CAGR = (Ending Value / Beginning Value)^(1 / Years) - 1',
        };
      }
      case 'roi-calculator': {
        const res = calculateROI(num2, num1);
        return {
          title: 'Return on Investment (ROI)',
          primaryValue: `${res.roiPercent}%`,
          primaryLabel: 'Net ROI Percentage',
          secondaryValue: `₹${res.netProfit.toLocaleString('en-IN')}`,
          secondaryLabel: 'Net Capital Gain',
          summaryText: `ROI: ${res.roiPercent}%, Net Gain: ₹${res.netProfit.toLocaleString('en-IN')}`,
          formula: 'ROI = (Gain from Investment - Cost) / Cost × 100',
        };
      }
      case 'rule-of-72-calculator': {
        const years = num1 > 0 ? Math.round((72 / num1) * 10) / 10 : 0;
        return {
          title: 'Doubling Time (Rule of 72)',
          primaryValue: `${years} Years`,
          primaryLabel: 'Time to Double Capital',
          summaryText: `At ${num1}% interest rate, money doubles in approx ${years} years.`,
          formula: 'Years to Double ≈ 72 / Interest Rate (%)',
        };
      }
      case 'inflation-calculator': {
        const futureVal = num1 * Math.pow(1 + num2 / 100, num3);
        const powerLoss = num1 / Math.pow(1 + num2 / 100, num3);
        return {
          title: 'Inflation Impact',
          primaryValue: `₹${Math.round(futureVal).toLocaleString('en-IN')}`,
          primaryLabel: `Equivalent Cost in ${num3} Years`,
          secondaryValue: `₹${Math.round(powerLoss).toLocaleString('en-IN')}`,
          secondaryLabel: 'Future Purchasing Power of Current ₹',
          summaryText: `In ${num3} years at ${num2}% inflation, ₹${num1.toLocaleString('en-IN')} cost becomes ₹${Math.round(futureVal).toLocaleString('en-IN')}`,
          formula: 'Future Cost = Present Cost × (1 + Inflation%)^Years',
        };
      }
      case 'retirement-corpus-calculator': {
        const res = calculateRetirementCorpus(num1 || 30, num2 || 60, num3 || 85, num4 || 50000, 6, 8);
        return {
          title: 'Required Retirement Corpus',
          primaryValue: `₹${res.requiredCorpus.toLocaleString('en-IN')}`,
          primaryLabel: 'Target Nest Egg Needed',
          secondaryValue: `₹${res.futureMonthlyExpenseAtRetirement.toLocaleString('en-IN')}`,
          secondaryLabel: 'Future Monthly Expense at Retirement',
          summaryText: `Retirement Corpus Needed: ₹${res.requiredCorpus.toLocaleString('en-IN')}`,
          formula: 'Corpus = Future Annual Expense × Present Value of Lifetime Annuity',
        };
      }

      // 4. Health
      case 'bmi-calculator': {
        const isFtIn = str1 === 'ft_in';
        const heightCm = isFtIn ? (Math.max(0, num3 || 0) * 12 + Math.max(0, num4 || 0)) * 2.54 : num1;
        const res = calculateBMI(heightCm, 'cm', num2, 'kg');
        return {
          title: 'Body Mass Index (BMI)',
          primaryValue: res.bmi.toString(),
          primaryLabel: `BMI Index (${res.category})`,
          secondaryValue: res.healthyRange,
          secondaryLabel: 'Healthy Weight Range for Height',
          summaryText: `BMI: ${res.bmi} (${res.category}), Healthy Range: ${res.healthyRange}`,
          formula: 'BMI = Weight (kg) / [Height (m)]²',
          formulaExplanation: isFtIn
            ? `${num3} ft ${num4} in = ${Math.round(heightCm * 10) / 10} cm. Underweight < 18.5 | Normal 18.5 - 24.9 | Overweight 25 - 29.9 | Obese ≥ 30`
            : 'Underweight < 18.5 | Normal 18.5 - 24.9 | Overweight 25 - 29.9 | Obese ≥ 30',
        };
      }
      case 'bmr-calculator': {
        const gender = str1 === 'female' ? 'female' : 'male';
        const res = calculateBMR(num1 || 28, gender, num2 || 172, num3 || 70);
        return {
          title: `Basal Metabolic Rate (${gender === 'male' ? 'Male' : 'Female'})`,
          primaryValue: `${res.selectedBmr} kcal`,
          primaryLabel: 'Daily Resting Calorie Burn',
          secondaryValue: `${res.moderateActive} kcal`,
          secondaryLabel: 'Moderate Activity TDEE',
          tertiaryValue: `${res.sedentary} kcal`,
          tertiaryLabel: 'Sedentary Maintenance',
          summaryText: `Base BMR (${gender}): ${res.selectedBmr} kcal/day`,
          formula: 'Mifflin-St Jeor: 10×W(kg) + 6.25×H(cm) - 5×Age + s',
          formulaExplanation: gender === 'male' ? 's = +5 for Male.' : 's = -161 for Female.',
        };
      }
      case 'calorie-calculator': {
        const gender = str1 === 'female' ? 'female' : 'male';
        const activity: 'sedentary' | 'light' | 'moderate' | 'active' | 'extra' =
          str2 === 'sedentary' || str2 === 'light' || str2 === 'active' || str2 === 'extra'
            ? str2
            : 'moderate';
        const goal: 'maintain' | 'mild_loss' | 'loss' | 'gain' =
          str3 === 'maintain' || str3 === 'mild_loss' || str3 === 'gain'
            ? str3
            : 'loss';
        const bmr = 10 * (num3 || 70) + 6.25 * (num2 || 172) - 5 * (num1 || 28) + (gender === 'male' ? 5 : -161);
        const res = calculateCalories(bmr, activity, goal);
        const goalLabel =
          goal === 'maintain' ? 'Maintain Weight' :
          goal === 'mild_loss' ? 'Mild Weight Loss (-250 kcal)' :
          goal === 'gain' ? 'Weight Gain (+500 kcal)' :
          'Weight Loss (-500 kcal)';
        return {
          title: `Daily Calorie Target (${goalLabel})`,
          primaryValue: `${res.targetCalories} kcal`,
          primaryLabel: 'Recommended Daily Intake',
          secondaryValue: `${res.tdee} kcal`,
          secondaryLabel: 'Maintenance Calories (TDEE)',
          tertiaryValue: `${Math.round(bmr)} kcal`,
          tertiaryLabel: 'Base BMR',
          summaryText: `Target Calories (${goalLabel}): ${res.targetCalories} kcal/day (TDEE: ${res.tdee})`,
          formula: 'TDEE = BMR × Activity Multiplier',
          formulaExplanation: `Calculated for ${gender}, ${activity} activity level, goal: ${goalLabel}.`,
        };
      }

      // 5. Unit Conversion
      case 'currency-converter': {
        const fromCurr = str1 || 'USD';
        const toCurr = str2 || 'INR';
        const res = convertCurrency(num1 || 1, fromCurr, toCurr, fxData.rates);
        const sourceLabel =
          fxData.source === 'live'
            ? `Live (${fxData.provider})`
            : fxData.source === 'cached'
              ? `Live Cached (${fxData.provider})`
              : 'Offline Reference Rate';
        return {
          title: `Currency Exchange (${fromCurr} → ${toCurr})`,
          primaryValue: `${res.toCurrency.symbol}${res.convertedAmount.toLocaleString('en-IN')}`,
          primaryLabel: `${num1 || 1} ${res.fromCurrency.name} (${res.fromCurrency.flag}) =`,
          secondaryValue: `1 ${fromCurr} = ${res.toCurrency.symbol}${res.rate} ${toCurr}`,
          secondaryLabel: 'Exchange Rate',
          tertiaryValue: `1 ${toCurr} = ${res.fromCurrency.symbol}${res.inverseRate} ${fromCurr}`,
          tertiaryLabel: 'Inverse Exchange Rate',
          summaryText: `${res.fromCurrency.flag} ${num1} ${fromCurr} = ${res.toCurrency.flag} ${res.toCurrency.symbol}${res.convertedAmount.toLocaleString('en-IN')} ${toCurr} (Rate: 1 ${fromCurr} = ${res.toCurrency.symbol}${res.rate} ${toCurr})`,
          formula: `Amount (${toCurr}) = Amount (${fromCurr}) × Exchange Rate (${res.rate})`,
          formulaExplanation: `Source: ${sourceLabel} • Updated: ${fxData.updatedAt}. 1 ${res.fromCurrency.code} = ₹${res.fromCurrency.rateAgainstINR.toFixed(4)} INR, 1 ${res.toCurrency.code} = ₹${res.toCurrency.rateAgainstINR.toFixed(4)} INR.`,
          scheduleHeaders: [`${fromCurr} (${res.fromCurrency.flag})`, `${toCurr} (${res.toCurrency.flag})`, 'Conversion Rate'],
          schedule: res.quickConversions.map(qc => [
            `${res.fromCurrency.symbol}${qc.amount.toLocaleString()}`,
            `${res.toCurrency.symbol}${qc.converted.toLocaleString('en-IN')}`,
            `1 ${fromCurr} = ${res.rate} ${toCurr}`,
          ]),
        };
      }
      case 'length-converter': {
        const converted = convertLength(num1, str1 || 'm', str2 || 'ft');
        return {
          title: 'Length Conversion Result',
          primaryValue: `${Math.round(converted * 1000) / 1000} ${str2 || 'ft'}`,
          primaryLabel: `Converted from ${num1} ${str1 || 'm'}`,
          summaryText: `${num1} ${str1 || 'm'} = ${Math.round(converted * 1000) / 1000} ${str2 || 'ft'}`,
          formula: 'Value(to) = Value(from) × Factor(from / to)',
        };
      }
      case 'weight-converter': {
        const converted = convertWeight(num1, str1 || 'kg', str2 || 'lb');
        return {
          title: 'Weight Conversion Result',
          primaryValue: `${Math.round(converted * 1000) / 1000} ${str2 || 'lb'}`,
          primaryLabel: `Converted from ${num1} ${str1 || 'kg'}`,
          summaryText: `${num1} ${str1 || 'kg'} = ${Math.round(converted * 1000) / 1000} ${str2 || 'lb'}`,
          formula: 'Standard SI mass coefficient transformation.',
        };
      }
      case 'temperature-converter': {
        const converted = convertTemperature(num1, str1 || 'C', str2 || 'F');
        return {
          title: 'Temperature Result',
          primaryValue: `${Math.round(converted * 100) / 100} °${str2 || 'F'}`,
          primaryLabel: `Converted from ${num1} °${str1 || 'C'}`,
          summaryText: `${num1}°${str1 || 'C'} = ${Math.round(converted * 100) / 100}°${str2 || 'F'}`,
          formula: '°F = °C × 9/5 + 32',
        };
      }

      // 6. Date & Time
      case 'age-calculator': {
        const res = calculateAge(date1, date2);
        return {
          title: 'Exact Age Calculation',
          primaryValue: `${res.years} Years, ${res.months} Months, ${res.days} Days`,
          primaryLabel: 'Exact Chronological Age',
          secondaryValue: `${res.totalDays.toLocaleString()} Days (${res.totalWeeks.toLocaleString()} Weeks)`,
          secondaryLabel: 'Total Days & Weeks Lived',
          tertiaryValue: `${res.daysToNextBirthday} Days Remaining (Turning ${res.nextBirthdayAge})`,
          tertiaryLabel: 'Next Birthday Countdown',
          summaryText: `Born on a ${res.bornDayOfWeek}. Exact Age: ${res.years} years, ${res.months} months, ${res.days} days (${res.totalHours.toLocaleString()} hours lived).`,
          formula: 'Age = Target Date - Date of Birth (Leap Year & Month Adjusted)',
          scheduleHeaders: ['Milestone / Metric', 'Value', 'Details'],
          schedule: [
            ['Years, Months, Days', `${res.years}y ${res.months}m ${res.days}d`, 'Chronological Age'],
            ['Total Days Lived', res.totalDays.toLocaleString(), 'Calendar days since birth'],
            ['Total Weeks Lived', res.totalWeeks.toLocaleString(), 'Complete 7-day weeks'],
            ['Total Hours Lived', res.totalHours.toLocaleString(), 'Approximate lifetime hours'],
            ['Day of Birth', res.bornDayOfWeek, 'Weekday you were born on'],
            ['Next Birthday', `${res.daysToNextBirthday} Days`, `Turning ${res.nextBirthdayAge} years old`],
          ],
        };
      }
      case 'date-difference-calculator': {
        const res = calculateDateDifference(date1, date2);
        return {
          title: 'Date Difference Span',
          primaryValue: `${res.days.toLocaleString()} Days`,
          primaryLabel: 'Total Calendar Days',
          secondaryValue: `${res.weeks} Weeks (${res.months} Mos)`,
          secondaryLabel: 'Equivalent Duration',
          summaryText: `Difference: ${res.days} days between dates`,
          formula: 'Days = |Date2 - Date1| in ms / (1000 × 60 × 60 × 24)',
        };
      }
      case 'business-days-calculator': {
        const res = calculateBusinessDays({ startDate: date1, endDate: date2 });
        return {
          title: 'Business Working Days',
          primaryValue: `${res.businessDaysCount} Workdays`,
          primaryLabel: 'Net Working Days (Excluding Weekends)',
          secondaryValue: `${res.weekendDaysCount} Days`,
          secondaryLabel: 'Weekend Days',
          summaryText: `Workdays: ${res.businessDaysCount} out of ${res.totalDays} calendar days`,
          formula: 'Net Workdays = Total Days - (Sat/Sun Weekend Days + Holidays)',
        };
      }

      // 7. Everyday
      case 'fuel-cost-calculator': {
        const res = calculateFuelCost(num1 || 350, num2 || 15, num3 || 95);
        return {
          title: 'Trip Fuel Expense',
          primaryValue: `₹${res.totalFuelCost.toLocaleString('en-IN')}`,
          primaryLabel: 'Total Fuel Cost',
          secondaryValue: `${res.fuelConsumedLiters} Liters`,
          secondaryLabel: 'Fuel Consumed',
          summaryText: `Fuel Cost: ₹${res.totalFuelCost.toLocaleString('en-IN')} (${res.fuelConsumedLiters} L)`,
          formula: 'Cost = (Distance / Mileage) × Price Per Liter',
        };
      }
      case 'split-bill-calculator': {
        const res = calculateSplitBill(num1 || 1200, num2 || 5, num3 || 4);
        return {
          title: 'Split Bill Per Person',
          primaryValue: `₹${res.perPersonAmount.toLocaleString('en-IN')}`,
          primaryLabel: 'Each Person Pays',
          secondaryValue: `₹${res.grandTotal.toLocaleString('en-IN')}`,
          secondaryLabel: `Grand Total (incl. ₹${res.tipAmount} tip/service)`,
          summaryText: `Each person pays ₹${res.perPersonAmount.toLocaleString('en-IN')} (₹${res.grandTotal.toLocaleString('en-IN')} total)`,
          formula: 'Per Person = [ Bill × (1 + Tip%) ] / People',
        };
      }

      // 8. Business
      case 'break-even-calculator': {
        const res = calculateBreakEven(num1, num2, num3);
        return {
          title: 'Break-Even Analysis',
          primaryValue: `${res.breakEvenUnits.toLocaleString()} Units`,
          primaryLabel: 'Break-Even Sales Volume',
          secondaryValue: `₹${res.breakEvenRevenue.toLocaleString('en-IN')}`,
          secondaryLabel: 'Break-Even Total Revenue',
          tertiaryValue: `₹${res.contributionMarginPerUnit.toLocaleString('en-IN')}`,
          tertiaryLabel: 'Unit Contribution Margin',
          summaryText: `Break-even at ${res.breakEvenUnits} units (₹${res.breakEvenRevenue.toLocaleString('en-IN')} revenue)`,
          formula: 'Break-Even Units = Fixed Costs / (Price - Variable Cost)',
        };
      }

      // 9. Real Estate
      case 'rental-yield-calculator': {
        const res = calculateRentalYield(num1 || 3500000, num2 || 20000, num3 || 15000);
        return {
          title: 'Rental Yield Returns',
          primaryValue: `${res.grossYieldPercent}%`,
          primaryLabel: 'Gross Annual Rental Yield',
          secondaryValue: `${res.netYieldPercent}%`,
          secondaryLabel: 'Net Yield (after maintenance)',
          summaryText: `Gross Yield: ${res.grossYieldPercent}%, Net Yield: ${res.netYieldPercent}%`,
          formula: 'Gross Yield = (Annual Rent / Property Value) × 100',
        };
      }

      // 10. Statistics
      case 'standard-deviation-calculator':
      case 'variance-calculator':
      case 'statistical-data-analysis': {
        const res = analyzeDataset(datasetText);
        return {
          title: 'Statistical Dataset Analysis',
          primaryValue: res.mean.toString(),
          primaryLabel: 'Mean (Average)',
          secondaryValue: res.sampleStdDev.toString(),
          secondaryLabel: 'Sample Standard Deviation (s)',
          tertiaryValue: res.median.toString(),
          tertiaryLabel: 'Median (Q2)',
          summaryText: `Mean: ${res.mean}, Std Dev: ${res.sampleStdDev}, Median: ${res.median}, Count: ${res.count}`,
          formula: 's = √ [ Σ (xi - x̄)² / (n - 1) ]',
        };
      }
      case 'permutation-calculator': {
        const res = calculatePermutation(num1 || 10, num2 || 3);
        return {
          title: 'Permutation (nPr)',
          primaryValue: res.result.toLocaleString(),
          primaryLabel: `${num1} P ${num2}`,
          summaryText: `nPr(${num1}, ${num2}) = ${res.result}`,
          formula: 'nPr = n! / (n - r)!',
        };
      }
      case 'combination-calculator': {
        const res = calculateCombination(num1 || 10, num2 || 3);
        return {
          title: 'Combination (nCr)',
          primaryValue: res.result.toLocaleString(),
          primaryLabel: `${num1} C ${num2}`,
          summaryText: `nCr(${num1}, ${num2}) = ${res.result}`,
          formula: 'nCr = n! / [ r! × (n - r)! ]',
        };
      }

      // All remaining 51 verified calculators via dedicated engine module
      default: {
        const extra = calculateExtraCalculator(calculator.id, {
          num1, num2, num3, num4, num5, str1, str2, str3, date1, datasetText,
        });
        if (extra) return extra;
        return calculatePercentageOrGeneric(calculator.id, num1, num2, num3);
      }
    }
  }, [calculator.id, num1, num2, num3, num4, num5, str1, str2, str3, date1, date2, mathExpression, datasetText, fxData]);

  // Log calculation to History
  useEffect(() => {
    if (calculation && calculation.summaryText) {
      HistoryService.addHistory({
        calculatorId: calculator.id,
        calculatorName: language === 'hi' ? calculator.nameHi : calculator.name,
        inputs: { num1, num2, num3, str1, str2 },
        summary: calculation.summaryText,
        route: calculator.route,
      });
    }
  }, [calculation.summaryText]);

  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const seo = useMemo(() => getCalculatorSeo(calculator), [calculator]);
  const guide = useMemo(() => getCalculatorGuide(calculator), [calculator]);
  const categoryInfo = useMemo(
    () => CATEGORIES.find(c => c.id === calculator.category),
    [calculator.category]
  );

  const relatedCalculators = getCalculatorsByCategory(calculator.category)
    .filter(c => c.id !== calculator.id)
    .slice(0, 4);

  const pageOrigin = 'https://digiquant.in';
  const mergedKeywords = useMemo(
    () => Array.from(new Set([...seo.keywords, ...calculator.keywords, ...calculator.synonyms])),
    [seo.keywords, calculator.keywords, calculator.synonyms]
  );

  const articleMedia = useMemo(() => getCalculatorArticleMedia(calculator), [calculator]);

  return (
    <div className="space-y-10">
      <SEOHead
        title={seo.title}
        description={seo.description}
        canonicalPath={calculator.route}
        keywords={mergedKeywords}
        image={`${pageOrigin}${articleMedia.heroPhoto.src}`}
        imageAlt={articleMedia.heroPhoto.alt}
      />
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': `${pageOrigin}/#organization`,
              name: 'DigiQuant',
              url: `${pageOrigin}/`,
              logo: {
                '@type': 'ImageObject',
                url: `${pageOrigin}/icon-512.png`,
                width: 512,
                height: 512,
              },
              email: 'digiqquant@gmail.com',
            },
            {
              '@type': 'WebPage',
              '@id': `${pageOrigin}${calculator.route}#webpage`,
              url: `${pageOrigin}${calculator.route}`,
              name: seo.title,
              description: seo.description,
              isPartOf: { '@id': `${pageOrigin}/#website` },
              about: { '@id': `${pageOrigin}${calculator.route}#app` },
              inLanguage: ['en-IN', 'hi-IN'],
            },
            {
              '@type': 'SoftwareApplication',
              '@id': `${pageOrigin}${calculator.route}#app`,
              name: calculator.name,
              alternateName: calculator.nameHi,
              url: `${pageOrigin}${calculator.route}`,
              applicationCategory: seo.applicationCategory,
              operatingSystem: 'All',
              description: seo.description,
              inLanguage: ['en-IN', 'hi-IN'],
              publisher: { '@id': `${pageOrigin}/#organization` },
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'INR',
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${pageOrigin}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: categoryInfo ? categoryInfo.name : 'Calculators',
                  item: categoryInfo ? `${pageOrigin}/categories/${categoryInfo.id}` : `${pageOrigin}/calculators`,
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: calculator.name,
                  item: `${pageOrigin}${calculator.route}`,
                },
              ],
            },
            {
              '@type': 'FAQPage',
              mainEntity: seo.faqs.map(faq => ({
                '@type': 'Question',
                name: faq.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.a,
                },
              })),
            },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: t('nav.calculators'), path: '/calculators' },
          ...(categoryInfo
            ? [{ label: language === 'hi' ? categoryInfo.nameHi : categoryInfo.name, path: `/categories/${categoryInfo.id}` }]
            : []),
          { label: language === 'hi' ? calculator.nameHi : calculator.name },
        ]}
      />

      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0 shadow-sm">
            <DynamicIcon name={calculator.icon} className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {language === 'hi' ? calculator.nameHi : calculator.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              {language === 'hi' ? calculator.descriptionHi : calculator.description}
            </p>
          </div>
        </div>

        <ActionButtons
          calculatorId={calculator.id}
          calculatorTitle={language === 'hi' ? calculator.nameHi : calculator.name}
          resultSummaryText={calculation.summaryText}
        />
      </div>

      {/* Calculator Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Col: Interactive Inputs */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Input Parameters
            </h2>
            <button
              onClick={() => {
                const extraDefaults = getExtraDefaults(calculator.id);
                if (extraDefaults) {
                  if (extraDefaults.num1 !== undefined) setNum1(extraDefaults.num1);
                  if (extraDefaults.num2 !== undefined) setNum2(extraDefaults.num2);
                  if (extraDefaults.num3 !== undefined) setNum3(extraDefaults.num3);
                  if (extraDefaults.num4 !== undefined) setNum4(extraDefaults.num4);
                  if (extraDefaults.num5 !== undefined) setNum5(extraDefaults.num5);
                  if (extraDefaults.str1 !== undefined) setStr1(extraDefaults.str1);
                  if (extraDefaults.str2 !== undefined) setStr2(extraDefaults.str2);
                  if (extraDefaults.str3 !== undefined) setStr3(extraDefaults.str3);
                  if (extraDefaults.date1 !== undefined) setDate1(extraDefaults.date1);
                  if (extraDefaults.date2 !== undefined) setDate2(extraDefaults.date2);
                  if (extraDefaults.datasetText !== undefined) setDatasetText(extraDefaults.datasetText);
                } else {
                  setNum1(100000);
                  setNum2(8.5);
                  setNum3(5);
                }
              }}
              className="text-xs font-semibold text-slate-500 hover:text-indigo-600 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>{t('action.reset')}</span>
            </button>
          </div>

          {/* Dynamic input fields based on tool */}
          {renderInputControls(calculator.id, {
            num1, setNum1,
            num2, setNum2,
            num3, setNum3,
            num4, setNum4,
            num5, setNum5,
            str1, setStr1,
            str2, setStr2,
            str3, setStr3,
            date1, setDate1,
            date2, setDate2,
            mathExpression, setMathExpression,
            datasetText, setDatasetText,
            navigate,
            fxData, fxLoading, loadLiveFxRates,
          })}
        </div>

        {/* Right Col: Calculation Results, Metrics & Charts */}
        <div className="lg:col-span-7 space-y-6">
          <ResultCard title={calculation.title} id="calculator-result-card">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <StatMetric
                id="metric-primary"
                label={calculation.primaryLabel}
                value={calculation.primaryValue}
                color="indigo"
                highlight
              />
              {calculation.secondaryValue && (
                <StatMetric
                  id="metric-secondary"
                  label={calculation.secondaryLabel || 'Secondary Metric'}
                  value={calculation.secondaryValue}
                  color="emerald"
                />
              )}
              {calculation.tertiaryValue && (
                <StatMetric
                  id="metric-tertiary"
                  label={calculation.tertiaryLabel || 'Total Measure'}
                  value={calculation.tertiaryValue}
                  color="slate"
                />
              )}
            </div>

            {/* Optional Donut Chart */}
            {calculation.chartSlices && (
              <div className="mb-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                <ResponsiveDonutChart slices={calculation.chartSlices} />
              </div>
            )}

            {/* Optional Growth Chart */}
            {calculation.growthData && (
              <div className="mb-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                <ResponsiveGrowthChart data={calculation.growthData} />
              </div>
            )}

            {/* Optional Amortization / Breakdown Table */}
            {calculation.schedule && (
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
                  Amortization / Schedule Breakdown
                </h4>
                <BreakdownTable
                  headers={calculation.scheduleHeaders || []}
                  rows={calculation.schedule}
                />
              </div>
            )}
          </ResultCard>

          {/* Mathematical Formula Block */}
          {calculation.formula && (
            <FormulaBlock
              formula={calculation.formula}
              explanation={calculation.formulaExplanation}
            />
          )}

          {/* Privacy & Compliance note */}
          <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-100/70 dark:bg-slate-900/40 text-slate-600 dark:text-slate-400 text-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span>Computations are executed 100% locally in your browser memory.</span>
          </div>
        </div>
      </div>

      {/* Dedicated Per-Calculator Photo-Illustrated Article & FAQs */}
      <section className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-8 no-print">
        <CalculatorArticle
          calculator={calculator}
          categoryName={categoryInfo?.name || calculator.category}
          h2Heading={seo.h2Heading}
          seoOverview={seo.seoOverview}
          guide={guide}
          liveFormula={calculation.formula}
          liveFormulaNote={calculation.formulaExplanation}
        />

        {seo.faqs.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
              Frequently Asked Questions — {calculator.name}
            </h3>
            <div className="space-y-2.5">
              {seo.faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-indigo-600 dark:text-indigo-400' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/70 bg-slate-50/50 dark:bg-slate-900/50">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Related Category Calculators */}
      {relatedCalculators.length > 0 && (
        <div className="pt-10 border-t border-slate-200 dark:border-slate-800 space-y-4 no-print">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            {t('result.related')}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {relatedCalculators.map(rel => (
              <button
                key={rel.id}
                onClick={() => navigate(rel.route)}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-left hover:border-indigo-500/60 transition-colors group flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <div className="w-7 h-7 rounded-lg bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0">
                    <DynamicIcon name={rel.icon} className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate group-hover:text-indigo-600">
                    {language === 'hi' ? rel.nameHi : rel.name}
                  </span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 flex-shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

function renderInputControls(id: string, s: any) {
  if (id === 'scientific-calculator' || id === 'basic-calculator') {
    return (
      <div className="space-y-3">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
          Mathematical Expression
        </label>
        <input
          type="text"
          value={s.mathExpression}
          onChange={e => s.setMathExpression(e.target.value)}
          placeholder="e.g. 50 * (10 + 2) / sqrt(16)"
          className="w-full font-mono text-sm p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
        />
        <div className="flex flex-wrap gap-1.5 pt-2">
          {['sin(0.5)', 'cos(0)', 'sqrt(256)', 'log10(100)', '2^8', 'abs(-42)'].map(fn => (
            <button
              key={fn}
              type="button"
              onClick={() => s.setMathExpression(fn)}
              className="text-[11px] font-mono px-2 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950 rounded text-slate-700 dark:text-slate-300"
            >
              {fn}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (id === 'standard-deviation-calculator' || id === 'variance-calculator' || id === 'statistical-data-analysis') {
    return (
      <div className="space-y-3">
        <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
          Numbers Dataset (comma or space separated)
        </label>
        <textarea
          rows={4}
          value={s.datasetText}
          onChange={e => s.setDatasetText(e.target.value)}
          className="w-full font-mono text-xs p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
        />
      </div>
    );
  }

  if (id === 'currency-converter') {
    const isLive = s.fxData.source === 'live' || s.fxData.source === 'cached';
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-800 dark:text-slate-100">
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${isLive ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              <span>{s.fxLoading ? 'Updating live rates...' : isLive ? 'Live Exchange Rates' : 'Offline Reference Rates'}</span>
            </div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
              {s.fxData.updatedAt}
            </div>
          </div>
          <button
            type="button"
            disabled={s.fxLoading}
            onClick={() => s.loadLiveFxRates(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-bold text-indigo-600 dark:text-indigo-400 hover:border-indigo-400 disabled:opacity-50 flex-shrink-0 cursor-pointer"
          >
            <RefreshCw className={`w-3 h-3 ${s.fxLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>

        <NumberInput id="input-val" label="Amount to Convert" value={s.num1} onChange={s.setNum1} min={0} />

        <div className="space-y-2.5">
          <SelectField
            id="from-unit"
            label="From Currency"
            value={s.str1}
            onChange={s.setStr1}
            options={getUnitOptions(id)}
          />
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                const prevFrom = s.str1;
                s.setStr1(s.str2);
                s.setStr2(prevFrom);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-500 text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Swap Currencies</span>
            </button>
          </div>
          <SelectField
            id="to-unit"
            label="To Currency"
            value={s.str2}
            onChange={s.setStr2}
            options={getUnitOptions(id)}
          />
        </div>
      </div>
    );
  }

  if (id.includes('converter') && id !== 'time-zone-converter') {
    return (
      <div className="space-y-4">
        <NumberInput id="input-val" label="Value to Convert" value={s.num1} onChange={s.setNum1} />
        <div className="grid grid-cols-2 gap-3">
          <SelectField
            id="from-unit"
            label="From Unit"
            value={s.str1}
            onChange={s.setStr1}
            options={getUnitOptions(id)}
          />
          <SelectField
            id="to-unit"
            label="To Unit"
            value={s.str2}
            onChange={s.setStr2}
            options={getUnitOptions(id)}
          />
        </div>
      </div>
    );
  }

  if (id === 'age-calculator' || id === 'date-difference-calculator' || id === 'business-days-calculator') {
    return (
      <div className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {id === 'age-calculator' ? 'Date of Birth' : 'Start Date'}
          </label>
          <input
            type="date"
            value={s.date1}
            onChange={e => s.setDate1(e.target.value)}
            className="w-full p-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            {id === 'age-calculator' ? 'Target Age Date (Today)' : 'End Date'}
          </label>
          <input
            type="date"
            value={s.date2}
            onChange={e => s.setDate2(e.target.value)}
            className="w-full p-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
          />
        </div>
      </div>
    );
  }

  if (id === 'bmi-calculator') {
    const isFtIn = s.str1 === 'ft_in';
    return (
      <div className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Height Unit
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => s.setStr1('cm')}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                !isFtIn
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              Centimeters (cm)
            </button>
            <button
              type="button"
              onClick={() => s.setStr1('ft_in')}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                isFtIn
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              Feet &amp; Inches
            </button>
          </div>
        </div>
        {isFtIn ? (
          <div className="grid grid-cols-2 gap-3">
            <NumberInput id="bmi-ft" label="Feet" value={s.num3} onChange={s.setNum3} suffix="ft" min={1} max={9} />
            <NumberInput id="bmi-in" label="Inches" value={s.num4} onChange={s.setNum4} suffix="in" min={0} max={11} />
          </div>
        ) : (
          <NumberInput id="bmi-height" label="Height" value={s.num1} onChange={s.setNum1} suffix="cm" min={50} max={260} />
        )}
        <NumberInput id="bmi-weight" label="Weight" value={s.num2} onChange={s.setNum2} suffix="kg" min={20} max={350} />
      </div>
    );
  }

  if (id === 'bmr-calculator' || id === 'calorie-calculator') {
    const gender = s.str1 === 'female' ? 'female' : 'male';
    return (
      <div className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Gender
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => s.setStr1('male')}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                gender === 'male'
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              Male
            </button>
            <button
              type="button"
              onClick={() => s.setStr1('female')}
              className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                gender === 'female'
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              Female
            </button>
          </div>
        </div>
        <NumberInput id="hc-age" label="Age" value={s.num1} onChange={s.setNum1} suffix="yrs" min={10} max={100} />
        <NumberInput id="hc-height" label="Height" value={s.num2} onChange={s.setNum2} suffix="cm" min={100} max={240} />
        <NumberInput id="hc-weight" label="Weight" value={s.num3} onChange={s.setNum3} suffix="kg" min={25} max={250} />
        {id === 'calorie-calculator' && (
          <>
            <SelectField
              id="cal-activity"
              label="Activity Level"
              value={s.str2 || 'moderate'}
              onChange={s.setStr2}
              options={[
                { value: 'sedentary', label: 'Sedentary (Little or no exercise)' },
                { value: 'light', label: 'Light (Exercise 1-3 days/week)' },
                { value: 'moderate', label: 'Moderate (Exercise 3-5 days/week)' },
                { value: 'active', label: 'Active (Hard exercise 6-7 days/week)' },
                { value: 'extra', label: 'Extra Active (Physical job + training)' },
              ]}
            />
            <SelectField
              id="cal-goal"
              label="Weight Goal"
              value={s.str3 || 'loss'}
              onChange={s.setStr3}
              options={[
                { value: 'loss', label: 'Weight Loss (-500 kcal/day)' },
                { value: 'mild_loss', label: 'Mild Loss (-250 kcal/day)' },
                { value: 'maintain', label: 'Maintain Current Weight' },
                { value: 'gain', label: 'Weight Gain (+500 kcal/day)' },
              ]}
            />
          </>
        )}
      </div>
    );
  }

  if (id === 'gst-calculator') {
    return (
      <div className="space-y-4">
        <NumberInput id="gst-amount" label="Amount" value={s.num1} onChange={s.setNum1} prefix="₹" min={0} />
        <div className="space-y-2">
          <NumberInput id="gst-rate" label="GST Rate (%)" value={s.num2} onChange={s.setNum2} suffix="%" min={0} />
          <div className="grid grid-cols-4 gap-2">
            {[5, 12, 18, 28].map(slab => (
              <button
                key={slab}
                type="button"
                onClick={() => s.setNum2(slab)}
                className={`py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                  s.num2 === slab
                    ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-400'
                }`}
              >
                {slab}%
              </button>
            ))}
          </div>
        </div>
        <SelectField
          id="gst-type"
          label="Tax Calculation Mode"
          value={s.str1}
          onChange={s.setStr1}
          options={[
            { value: 'exclusive', label: 'GST Exclusive (Add GST to amount)' },
            { value: 'inclusive', label: 'GST Inclusive (Extract GST from amount)' },
          ]}
        />
      </div>
    );
  }

  if (id === 'simple-interest-calculator') {
    const isMonthly = s.str1 === 'monthly';
    const timeUnit = s.str2 === 'months' || s.str2 === 'days' ? s.str2 : 'years';
    return (
      <div className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Interest Rate Mode
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => s.setStr1('annual')}
              className={`px-3 py-2.5 rounded-xl text-left border transition-all ${
                !isMonthly
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              <div className="text-xs font-bold">Annual Rate (%)</div>
              <div className="text-[10px] opacity-80">Bank / Standard p.a.</div>
            </button>
            <button
              type="button"
              onClick={() => {
                s.setStr1('monthly');
                s.setStr2('months');
              }}
              className={`px-3 py-2.5 rounded-xl text-left border transition-all ${
                isMonthly
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
              }`}
            >
              <div className="text-xs font-bold">Monthly / Saikda</div>
              <div className="text-[10px] opacity-80">₹ per ₹100 per month</div>
            </button>
          </div>
        </div>
        <NumberInput id="si-principal" label="Principal Amount" value={s.num1} onChange={s.setNum1} prefix="₹" min={0} />
        <NumberInput
          id="si-rate"
          label={isMonthly ? 'Monthly Interest Rate (Saikda)' : 'Annual Interest Rate'}
          value={s.num2}
          onChange={s.setNum2}
          suffix={isMonthly ? '% / mo' : '% p.a.'}
          min={0}
        />
        <div className="grid grid-cols-2 gap-3 items-end">
          <NumberInput
            id="si-time"
            label={`Duration (${timeUnit === 'days' ? 'Days' : timeUnit === 'months' ? 'Months' : 'Years'})`}
            value={s.num3}
            onChange={s.setNum3}
            min={0}
          />
          <SelectField
            id="si-unit"
            label="Time Unit"
            value={timeUnit}
            onChange={s.setStr2}
            options={[
              { value: 'years', label: 'Years' },
              { value: 'months', label: 'Months' },
              { value: 'days', label: 'Days' },
            ]}
          />
        </div>
      </div>
    );
  }

  if (id === 'compound-interest-calculator') {
    return (
      <div className="space-y-4">
        <NumberInput id="ci-principal" label="Principal Amount" value={s.num1} onChange={s.setNum1} prefix="₹" min={0} />
        <NumberInput id="ci-rate" label="Annual Interest Rate" value={s.num2} onChange={s.setNum2} suffix="%" min={0} />
        <NumberInput id="ci-years" label="Time Period" value={s.num3} onChange={s.setNum3} suffix="years" min={0} />
        <SelectField
          id="ci-freq"
          label="Compounding Frequency"
          value={s.str1 || 'annually'}
          onChange={s.setStr1}
          options={[
            { value: 'annually', label: 'Annually (Once a year)' },
            { value: 'semi-annually', label: 'Half-Yearly (2 times a year)' },
            { value: 'quarterly', label: 'Quarterly (4 times a year — FD style)' },
            { value: 'monthly', label: 'Monthly (12 times a year)' },
            { value: 'daily', label: 'Daily (365 times a year)' },
          ]}
        />
      </div>
    );
  }

  if (id === 'sip-calculator') {
    return (
      <div className="space-y-4">
        <NumberInput id="sip-amt" label="Monthly SIP Amount" value={s.num1} onChange={s.setNum1} prefix="₹" min={0} />
        <NumberInput id="sip-rate" label="Expected Annual Return" value={s.num2} onChange={s.setNum2} suffix="%" min={0} />
        <NumberInput id="sip-years" label="Investment Duration" value={s.num3} onChange={s.setNum3} suffix="years" min={1} />
        <NumberInput
          id="sip-stepup"
          label="Annual Step-Up (Optional — 0 for normal SIP)"
          value={s.num4}
          onChange={s.setNum4}
          suffix="%"
          min={0}
          max={50}
        />
      </div>
    );
  }

  if (id === 'percentage-calculator') {
    const mode = s.str1 === 'what_pct' || s.str1 === 'change' ? s.str1 : 'of';
    return (
      <div className="space-y-4">
        <SelectField
          id="pct-mode"
          label="Calculation Mode"
          value={mode}
          onChange={s.setStr1}
          options={[
            { value: 'of', label: 'What is X% of Y? (e.g. 25% of 400)' },
            { value: 'what_pct', label: 'X is what % of Y? (Exam Marks / Share)' },
            { value: 'change', label: '% Increase / Decrease (Old to New)' },
          ]}
        />
        <NumberInput
          id="pct-x"
          label={mode === 'of' ? 'Percentage (X)' : mode === 'what_pct' ? 'Obtained / Part Value (X)' : 'Old / Starting Value (X)'}
          value={s.num1}
          onChange={s.setNum1}
          suffix={mode === 'of' ? '%' : undefined}
        />
        <NumberInput
          id="pct-y"
          label={mode === 'of' ? 'Of Number (Y)' : mode === 'what_pct' ? 'Total / Maximum Value (Y)' : 'New / Ending Value (Y)'}
          value={s.num2}
          onChange={s.setNum2}
        />
      </div>
    );
  }

  if (id === 'profit-loss-calculator' || id === 'margin-calculator' || id === 'roi-calculator' || id === 'rule-of-72-calculator' || id === 'permutation-calculator' || id === 'combination-calculator') {
    if (id === 'rule-of-72-calculator') {
      return (
        <div className="space-y-4">
          <NumberInput id="r72-rate" label="Expected Annual Interest / Return Rate" value={s.num1} onChange={s.setNum1} suffix="%" min={0.1} />
        </div>
      );
    }
    const isComb = id === 'permutation-calculator' || id === 'combination-calculator';
    return (
      <div className="space-y-4">
        <NumberInput
          id="pair-1"
          label={isComb ? 'Total Items (n)' : id === 'roi-calculator' ? 'Amount Invested' : 'Cost Price (CP)'}
          value={s.num1}
          onChange={s.setNum1}
          prefix={isComb ? undefined : '₹'}
          min={0}
        />
        <NumberInput
          id="pair-2"
          label={isComb ? 'Items Chosen (r)' : id === 'roi-calculator' ? 'Final Value Returned' : 'Selling Price (SP)'}
          value={s.num2}
          onChange={s.setNum2}
          prefix={isComb ? undefined : '₹'}
          min={0}
        />
      </div>
    );
  }

  if (
    id === 'emi-calculator' ||
    id === 'car-emi-calculator' ||
    id === 'bike-emi-calculator' ||
    id === 'home-loan-emi-calculator' ||
    id === 'personal-loan-emi-calculator' ||
    id === 'tractor-emi-calculator' ||
    id === 'loan-calculator' ||
    id === 'auto-loan-calculator' ||
    id === 'mortgage-calculator'
  ) {
    const activeRateType = s.str1 === 'flat' ? 'flat' : 'reducing';
    const activeUnit = s.str2 === 'months' ? 'months' : 'years';
    const emiQuickLinks = [
      { id: 'emi-calculator', label: 'All EMI', path: '/calculators/emi-calculator' },
      { id: 'bike-emi-calculator', label: 'Bike / 2W', path: '/calculators/bike-emi-calculator' },
      { id: 'car-emi-calculator', label: 'Car Loan', path: '/calculators/car-emi-calculator' },
      { id: 'home-loan-emi-calculator', label: 'Home Loan', path: '/calculators/home-loan-emi-calculator' },
      { id: 'personal-loan-emi-calculator', label: 'Personal', path: '/calculators/personal-loan-emi-calculator' },
      { id: 'tractor-emi-calculator', label: 'Tractor / Auto', path: '/calculators/tractor-emi-calculator' },
    ];
    return (
      <div className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Loan Type Preset
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {emiQuickLinks.map(link => {
              const isActive =
                id === link.id ||
                (id === 'auto-loan-calculator' && link.id === 'car-emi-calculator') ||
                (id === 'mortgage-calculator' && link.id === 'home-loan-emi-calculator');
              return (
                <a
                  key={link.id}
                  href={link.path}
                  onClick={e => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      s.navigate(link.path);
                    }
                  }}
                  className={`px-2 py-1.5 rounded-lg text-[11px] font-bold text-center border transition-colors ${
                    isActive
                      ? 'border-indigo-500 bg-indigo-600 text-white'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Interest Rate Type
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => s.setStr1('reducing')}
              className={`px-3 py-2.5 rounded-xl text-left border transition-all ${
                activeRateType === 'reducing'
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <div className="text-xs font-bold">Reducing Rate</div>
              <div className="text-[10px] opacity-80">Bank / Home / Car Loan</div>
            </button>
            <button
              type="button"
              onClick={() => s.setStr1('flat')}
              className={`px-3 py-2.5 rounded-xl text-left border transition-all ${
                activeRateType === 'flat'
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600'
              }`}
            >
              <div className="text-xs font-bold">Flat Rate</div>
              <div className="text-[10px] opacity-80">Bike / 2-Wheeler / Showroom</div>
            </button>
          </div>
        </div>

        <NumberInput id="emi-amount" label="Loan Amount" value={s.num1} onChange={s.setNum1} prefix="₹" min={0} />
        <NumberInput
          id="emi-rate"
          label={activeRateType === 'flat' ? 'Flat Annual Interest Rate' : 'Annual Interest Rate'}
          value={s.num2}
          onChange={s.setNum2}
          suffix="%"
          min={0}
        />

        <div className="grid grid-cols-2 gap-3 items-end">
          <NumberInput
            id="emi-tenure"
            label={`Tenure (${activeUnit === 'months' ? 'Months' : 'Years'})`}
            value={s.num3}
            onChange={s.setNum3}
            min={1}
          />
          <SelectField
            id="emi-unit"
            label="Unit"
            value={activeUnit}
            onChange={s.setStr2}
            options={[
              { value: 'years', label: 'Years' },
              { value: 'months', label: 'Months' },
            ]}
          />
        </div>
      </div>
    );
  }

  // Dedicated controls for the 51 additional calculators
  const extraSchema = getExtraInputSchema(id);
  if (extraSchema) {
    const getSetter = (k: 'num1' | 'num2' | 'num3' | 'num4' | 'num5') => {
      if (k === 'num1') return s.setNum1;
      if (k === 'num2') return s.setNum2;
      if (k === 'num3') return s.setNum3;
      if (k === 'num4') return s.setNum4;
      return s.setNum5;
    };
    return (
      <div className="space-y-4">
        {extraSchema.mode === 'gender-fields' && (
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Gender
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['male', 'female'] as const).map(g => (
                <button
                  key={g}
                  type="button"
                  onClick={() => s.setStr1(g)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all capitalize ${
                    (s.str1 === 'female' ? 'female' : 'male') === g
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        )}
        {extraSchema.mode === 'date-offset' && (
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Start Date
            </label>
            <input
              type="date"
              value={s.date1}
              onChange={e => s.setDate1(e.target.value)}
              className="w-full p-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
            />
          </div>
        )}
        {extraSchema.fields?.map(f => (
          <NumberInput
            key={f.key}
            id={`extra-${id}-${f.key}`}
            label={f.label}
            value={s[f.key]}
            onChange={getSetter(f.key)}
            prefix={f.prefix}
            suffix={f.suffix}
            min={f.min}
            max={f.max}
            step={f.step}
          />
        ))}
        {extraSchema.select1Options && (
          <SelectField
            id={`extra-${id}-sel1`}
            label={extraSchema.select1Label || 'Option'}
            value={s.str1 || extraSchema.select1Options[0].value}
            onChange={s.setStr1}
            options={extraSchema.select1Options}
          />
        )}
        {extraSchema.select2Options && (
          <SelectField
            id={`extra-${id}-sel2`}
            label={extraSchema.select2Label || 'Target Option'}
            value={s.str2 || extraSchema.select2Options[0].value}
            onChange={s.setStr2}
            options={extraSchema.select2Options}
          />
        )}
        {(extraSchema.mode === 'dataset' || extraSchema.mode === 'dataset-plus-num') && (
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {extraSchema.datasetLabel || 'Values (comma separated)'}
            </label>
            <textarea
              rows={3}
              value={s.datasetText}
              onChange={e => s.setDatasetText(e.target.value)}
              className="w-full font-mono text-xs p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
            />
          </div>
        )}
      </div>
    );
  }

  // Standard 3-number input (Loan, SIP, Lumpsum, Compound, Break-even, etc.)
  return (
    <div className="space-y-4">
      <NumberInput
        id="inp-1"
        label={getInputLabel(id, 1)}
        value={s.num1}
        onChange={s.setNum1}
        prefix={getInputPrefix(id, 1)}
        suffix={getInputSuffix(id, 1)}
      />
      <NumberInput
        id="inp-2"
        label={getInputLabel(id, 2)}
        value={s.num2}
        onChange={s.setNum2}
        prefix={getInputPrefix(id, 2)}
        suffix={getInputSuffix(id, 2)}
      />
      <NumberInput
        id="inp-3"
        label={getInputLabel(id, 3)}
        value={s.num3}
        onChange={s.setNum3}
        prefix={getInputPrefix(id, 3)}
        suffix={getInputSuffix(id, 3)}
      />
    </div>
  );
}

function getInputLabel(id: string, idx: number): string {
  if (id === 'sip-calculator') {
    return idx === 1 ? 'Monthly Investment Amount' : idx === 2 ? 'Expected Return Rate (p.a.)' : 'Time Horizon (Years)';
  }
  if (id === 'lumpsum-calculator' || id === 'cagr-calculator') {
    return idx === 1 ? 'Initial Capital' : idx === 2 ? (id === 'cagr-calculator' ? 'Final Valuation' : 'Expected Return (%)') : 'Time Horizon (Years)';
  }
  if (id === 'fd-calculator') {
    return idx === 1 ? 'Fixed Deposit Amount' : idx === 2 ? 'Annual Interest Rate' : 'Tenure (Years)';
  }
  if (id === 'rd-calculator') {
    return idx === 1 ? 'Monthly Deposit Amount' : idx === 2 ? 'Annual Interest Rate' : 'Tenure (Months)';
  }
  if (id === 'inflation-calculator') {
    return idx === 1 ? 'Current Cost / Amount' : idx === 2 ? 'Annual Inflation Rate' : 'Time Period (Years)';
  }
  if (id === 'fuel-cost-calculator') {
    return idx === 1 ? 'Trip Distance' : idx === 2 ? 'Vehicle Mileage' : 'Fuel Price (per Liter)';
  }
  if (id === 'split-bill-calculator') {
    return idx === 1 ? 'Total Bill Amount' : idx === 2 ? 'Tip / Service Charge' : 'Number of People';
  }
  if (id === 'rental-yield-calculator') {
    return idx === 1 ? 'Property Value' : idx === 2 ? 'Monthly Rent Received' : 'Annual Maintenance Cost';
  }
  if (id.includes('emi') || id.includes('loan') || id.includes('mortgage')) {
    return idx === 1 ? 'Loan Amount' : idx === 2 ? 'Annual Interest Rate' : 'Tenure (Years)';
  }
  if (id === 'break-even-calculator') {
    return idx === 1 ? 'Total Fixed Costs' : idx === 2 ? 'Selling Price Per Unit' : 'Variable Cost Per Unit';
  }
  if (id === 'discount-calculator') {
    return idx === 1 ? 'Original Price' : idx === 2 ? 'Discount Percentage (%)' : 'Additional Coupon (%)';
  }
  return idx === 1 ? 'Primary Parameter (A)' : idx === 2 ? 'Secondary Rate / Parameter (B)' : 'Duration / Multiplier (C)';
}

function getInputPrefix(id: string, idx: number): string | undefined {
  if (id === 'currency-converter' || id === 'fuel-cost-calculator' && idx !== 3) return undefined;
  if (id === 'fuel-cost-calculator' && idx === 3) return '₹';
  if (id === 'rental-yield-calculator') return '₹';
  if (id === 'break-even-calculator') return '₹';
  if (idx === 1 && !id.includes('percent') && !id.includes('ratio')) return '₹';
  return undefined;
}

function getInputSuffix(id: string, idx: number): string | undefined {
  if (id === 'fuel-cost-calculator') return idx === 1 ? 'km' : idx === 2 ? 'km/L' : '/L';
  if (id === 'split-bill-calculator') return idx === 2 ? '%' : idx === 3 ? 'people' : undefined;
  if (id === 'rd-calculator') return idx === 2 ? '%' : idx === 3 ? 'months' : undefined;
  if (id === 'inflation-calculator') return idx === 2 ? '%' : idx === 3 ? 'years' : undefined;
  if (id === 'discount-calculator' && (idx === 2 || idx === 3)) return '%';
  if (idx === 2 && (id.includes('interest') || id.includes('sip') || id.includes('cagr') || id.includes('loan') || id.includes('emi') || id.includes('discount') || id.includes('fd') || id.includes('lumpsum'))) return '%';
  if (idx === 3 && (id.includes('sip') || id.includes('loan') || id.includes('cagr') || id.includes('fd') || id.includes('lumpsum'))) return 'years';
  return undefined;
}

function getUnitOptions(id: string) {
  const extraOpts = getExtraUnitOptions(id);
  if (extraOpts) return extraOpts;
  if (id === 'currency-converter') {
    return CURRENCY_RATES.map(c => ({
      value: c.code,
      label: `${c.flag} ${c.code} - ${c.name} (${c.symbol})`,
    }));
  }
  if (id === 'length-converter') {
    return [
      { value: 'm', label: 'Meters (m)' },
      { value: 'km', label: 'Kilometers (km)' },
      { value: 'ft', label: 'Feet (ft)' },
      { value: 'in', label: 'Inches (in)' },
      { value: 'mi', label: 'Miles (mi)' },
      { value: 'yd', label: 'Yards (yd)' },
    ];
  }
  if (id === 'weight-converter') {
    return [
      { value: 'kg', label: 'Kilograms (kg)' },
      { value: 'g', label: 'Grams (g)' },
      { value: 'lb', label: 'Pounds (lbs)' },
      { value: 'oz', label: 'Ounces (oz)' },
      { value: 'ton', label: 'Metric Tons' },
    ];
  }
  if (id === 'temperature-converter') {
    return [
      { value: 'C', label: 'Celsius (°C)' },
      { value: 'F', label: 'Fahrenheit (°F)' },
      { value: 'K', label: 'Kelvin (K)' },
    ];
  }
  return [];
}

function calculatePercentageOrGeneric(id: string, a: number, b: number, c: number) {
  const primary = a * (1 + (b || 0) / 100);
  return {
    title: 'Computed Result',
    primaryValue: primary.toLocaleString(),
    primaryLabel: 'Primary Computed Metric',
    summaryText: `Result: ${primary}`,
    formula: 'Result = f(Input Parameters)',
  };
}

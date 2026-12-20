import React from 'react';
import { LegalLayout } from '../components/legal/LegalLayout';
import { SEOHead } from '../components/seo/SEOHead';
import { 
  AlertTriangle, 
  ShieldAlert, 
  TrendingUp, 
  Landmark, 
  Receipt, 
  Activity, 
  HelpCircle, 
  UserCheck, 
  FileCheck2,
  Stethoscope
} from 'lucide-react';

export const DisclaimerPage: React.FC = () => {
  return (
    <LegalLayout
      currentTab="disclaimer"
      title="Legal & Regulatory Disclaimer"
      subtitle="Comprehensive multi-tier statutory disclaimers across financial, banking, taxation, medical, and scientific computations."
      effectiveDate="December 2026"
    >
      <SEOHead
        title="Disclaimer - Financial, Tax & Medical Notice | DigiQuant"
        description="DigiQuant Legal Disclaimer: Essential notices for SIP, EMI, GST, Salary, Currency, BMI, and educational calculators on digiquant.in."
        canonicalPath="/disclaimer"
      />

      {/* Prominent Warning Callout */}
      <div className="p-6 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border-2 border-amber-300 dark:border-amber-700/60 space-y-3">
        <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold text-sm sm:text-base">
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
          Mandatory Regulatory Disclosure & Advisory Warning
        </div>
        <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200/90 leading-relaxed font-medium">
          All calculators, algorithms, projections, charts, and mathematical simulations hosted on DigiQuant are designed and published strictly for <strong>general informational, educational, and simulation purposes</strong>. 
          None of the outputs generated constitute certified financial planning, legal representation, taxation advice, or medical diagnosis. Always consult certified, licensed professionals before executing financial transactions or making medical choices.
        </p>
      </div>

      {/* Categorized Disclaimers */}
      <div className="space-y-8 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        
        {/* Tier 1: Financial & Investments */}
        <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/30 space-y-3">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            1. Financial & Investment Disclaimer (SEBI Compliance Notice)
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <p>
              <strong>Non-Advisory Status:</strong> DigiQuant is not registered as an Investment Adviser (RIA), Portfolio Manager, or Research Analyst under the <em>Securities and Exchange Board of India (Investment Advisers) Regulations, 2013</em>. 
            </p>
            <p>
              <strong>Market Risk Warning:</strong> Tools such as the <em>SIP Calculator, Lumpsum Calculator, CAGR Calculator, XIRR Calculator, ROI Calculator, and Retirement Corpus Calculator</em> are mathematical models based on constant annualized compounding rates. Real-world financial markets are subject to volatility, macroeconomic fluctuations, liquidity risk, total expense ratios (TER), exit loads, and capital gains taxation. Past investment performance is no guarantee of future returns.
            </p>
          </div>
        </section>

        {/* Tier 2: Banking & Lending */}
        <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/30 space-y-3">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <Landmark className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            2. Banking, Lending & Amortization Disclaimer (RBI Guidelines)
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <p>
              Calculators such as the <em>Home Loan EMI, Car Loan EMI, Personal Loan EMI, Loan Prepayment Planner, and Amortization Schedule</em> utilize standard monthly reducing balance mathematical formulas in line with Reserve Bank of India (RBI) conventions.
            </p>
            <p>
              However, loan sanctioning, actual interest levies, and repayment schedules determined by commercial banks and NBFCs may differ due to:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-300">
              <li>Individual credit risk evaluation and CIBIL / Experian bureau scores;</li>
              <li>Floating benchmark interest rate resets (Repo Linked Lending Rate - RLLR, MCLR);</li>
              <li>Bank processing fees, administrative documentation charges, and 18% GST applicable on fees;</li>
              <li>Broken-period interest calculations between loan disbursal and the initial EMI due date.</li>
            </ul>
          </div>
        </section>

        {/* Tier 3: Direct & Indirect Taxation */}
        <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/30 space-y-3">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <Receipt className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            3. Direct & Indirect Taxation Disclaimer (Income Tax & GST)
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <p>
              The <em>GST Calculator and Salary Calculator</em> provide indicative estimates based on standard GST brackets and general salary component splits.
            </p>
            <p>
              These outputs do not account for individual case-specific income tax exemptions, Chapter VI-A deductions, surcharge thresholds, TDS/TCS, or recent statutory circulars. Please verify your final filing with a certified <strong>Chartered Accountant (CA)</strong> prior to filing ITR or GSTR returns.
            </p>
          </div>
        </section>

        {/* Tier 4: Health & Medical */}
        <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/30 space-y-3">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <Stethoscope className="w-5 h-5 text-rose-600 dark:text-rose-400" />
            4. Healthcare, Nutrition & Physical Fitness Disclaimer
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <p>
              The <em>Body Mass Index (BMI), Basal Metabolic Rate (BMR), Daily Calorie Deficit, Body Fat Percentage, and Ideal Body Weight calculators</em> rely on epidemiological formulas published by the World Health Organization (WHO) and the Centers for Disease Control and Prevention (CDC).
            </p>
            <p>
              <strong>Medical Disclaimer:</strong> These tools do not diagnose medical conditions, obesity disorders, or metabolic ailments, nor do they replace personalized clinical assessments. BMI formulas do not differentiate between lean muscle mass and adipose tissue. Pregnant women, athletes, seniors, and individuals with chronic metabolic conditions must seek medical counsel from a certified physician or registered clinical dietitian.
            </p>
          </div>
        </section>

        {/* Tier 5: Engineering & Mathematical Rigor */}
        <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/30 space-y-3">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <Activity className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            5. Engineering, Physics & Currency Conversion Disclaimer
          </div>
          <div className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <p>
              While DigiQuant uses high-precision AST parsing and decimal precision handling, digital computation systems are subject to IEEE 754 floating-point rounding specifications.
            </p>
            <p>
              Foreign currency exchange rates (USD/INR, EUR/INR, etc.) are indicative reference rates reflecting broad market benchmarks. Commercial banks, forex bureaus, and payment cards levy retail markup spreads, SWIFT transfer charges, and applicable Goods and Services Tax on foreign exchange conversions.
            </p>
          </div>
        </section>

        {/* Mandatory Independent Professional Advice Mandate */}
        <section className="p-6 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/50 space-y-2">
          <div className="flex items-center gap-2 text-indigo-950 dark:text-indigo-200 font-bold text-sm">
            <UserCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Mandatory Professional Consultation Directive
          </div>
          <p className="text-xs sm:text-sm text-indigo-900 dark:text-indigo-200/80 leading-relaxed">
            DigiQuant strongly advises every user to verify calculation outputs with qualified professional advisers — including Chartered Accountants, SEBI-registered Financial Planners, Advocates, Medical Practitioners, and Licensed Engineers — prior to executing financial contracts, tax returns, credit agreements, or health lifestyle changes.
          </p>
        </section>
      </div>
    </LegalLayout>
  );
};

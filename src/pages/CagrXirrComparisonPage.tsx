import React, { useState } from 'react';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/seo/SEOHead';
import { NumberInput } from '../components/inputs/NumberInput';
import { ResultCard } from '../components/results/ResultCard';
import { StatMetric } from '../components/results/StatMetric';
import { FormulaBlock } from '../components/results/FormulaBlock';
import { calculateCAGR } from '../engine/finance/returnsEngine';
import { calculateXIRR, CashFlowDateItem } from '../engine/finance/cashFlowEngine';
import { Plus, Trash2, TrendingUp, Info } from 'lucide-react';

export const CagrXirrComparisonPage: React.FC = () => {
  // CAGR Inputs
  const [cagrInit, setCagrInit] = useState(100000);
  const [cagrFinal, setCagrFinal] = useState(250000);
  const [cagrYears, setCagrYears] = useState(5);

  // XIRR Inputs (Cash flows)
  const [cashFlows, setCashFlows] = useState<CashFlowDateItem[]>([
    { date: '2021-01-01', amount: -50000 },
    { date: '2022-01-01', amount: -25000 },
    { date: '2023-01-01', amount: -25000 },
    { date: '2026-01-01', amount: 165000 },
  ]);

  const cagrResult = calculateCAGR(cagrInit, cagrFinal, cagrYears);
  const xirrResult = calculateXIRR(cashFlows);

  const addCashFlow = () => {
    setCashFlows([...cashFlows, { date: new Date().toISOString().split('T')[0], amount: -10000 }]);
  };

  const updateCashFlow = (index: number, field: keyof CashFlowDateItem, value: any) => {
    const next = [...cashFlows];
    next[index] = { ...next[index], [field]: value };
    setCashFlows(next);
  };

  const removeCashFlow = (index: number) => {
    if (cashFlows.length > 2) {
      setCashFlows(cashFlows.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="space-y-8">
      <SEOHead
        title="CAGR vs XIRR Return Comparison Tool | DigiQuant"
        description="Compare Compound Annual Growth Rate (CAGR) point-to-point returns against Extended Internal Rate of Return (XIRR) cash-flow weighted returns."
        canonicalPath="/compare/cagr-vs-xirr"
      />
      <Breadcrumbs
        items={[
          { label: 'Comparison Hub', path: '/compare' },
          { label: 'CAGR vs XIRR Modeling' },
        ]}
      />

      <div className="max-w-3xl">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          CAGR vs XIRR Return Modeling
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
          <strong>CAGR</strong> measures point-to-point compound annualized growth for a single initial lump-sum investment.
          <br />
          <strong>XIRR</strong> computes exact annualized internal rate of return for multiple irregular cash inflows, SIPs, and periodic withdrawals with precise dates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* CAGR Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              1. CAGR (Single Lump-Sum)
            </h2>
            <span className="text-xs font-bold text-indigo-600 px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-slate-800">
              Point-to-Point
            </span>
          </div>

          <div className="space-y-4">
            <NumberInput
              id="cagr-initial"
              label="Initial Capital Amount"
              value={cagrInit}
              onChange={setCagrInit}
              prefix="$"
              min={0}
            />
            <NumberInput
              id="cagr-final"
              label="Final Valuation"
              value={cagrFinal}
              onChange={setCagrFinal}
              prefix="$"
              min={0}
            />
            <NumberInput
              id="cagr-years"
              label="Time Horizon (Years)"
              value={cagrYears}
              onChange={setCagrYears}
              suffix="years"
              min={0.1}
              step={0.5}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <StatMetric label="CAGR Rate" value={`${cagrResult.cagrPercent}%`} color="indigo" highlight />
            <StatMetric label="Absolute Growth" value={`${cagrResult.totalGrowthPercent}%`} color="slate" />
          </div>

          <FormulaBlock
            formula="CAGR = (Final / Initial)^(1 / Years) - 1"
            explanation="Best used for single one-time deposits or index benchmarks where no intermediate cash is added or withdrawn."
          />
        </div>

        {/* XIRR Card */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              2. XIRR (Multiple Cash Flows)
            </h2>
            <span className="text-xs font-bold text-emerald-600 px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-slate-800">
              Cash-Flow Weighted
            </span>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Transactions (Negative for investment, Positive for final value)
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {cashFlows.map((cf, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="date"
                    value={cf.date}
                    onChange={e => updateCashFlow(idx, 'date', e.target.value)}
                    className="w-36 text-xs p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium"
                  />
                  <input
                    type="number"
                    value={cf.amount}
                    onChange={e => updateCashFlow(idx, 'amount', parseFloat(e.target.value) || 0)}
                    placeholder="Amount"
                    className="flex-1 text-xs p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-medium"
                  />
                  <button
                    onClick={() => removeCashFlow(idx)}
                    disabled={cashFlows.length <= 2}
                    className="p-2 text-slate-400 hover:text-rose-500 disabled:opacity-30"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={addCashFlow}
              className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline pt-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Cash Flow</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <StatMetric label="XIRR Annualized" value={`${xirrResult.xirrPercent}%`} color="emerald" highlight />
            <StatMetric label="Flows Count" value={cashFlows.length} color="slate" />
          </div>

          <FormulaBlock
            formula="Σ [ CFi / (1 + Rate)^((di - d0) / 365) ] = 0"
            explanation="Essential for SIPs, irregular deposits, and mutual fund portfolios with dividend payouts or phased redemptions."
          />
        </div>
      </div>
    </div>
  );
};

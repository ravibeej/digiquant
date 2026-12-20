import React from 'react';

interface StatMetricProps {
  id?: string;
  label: string;
  value: string | number;
  subtext?: string;
  highlight?: boolean;
  color?: 'emerald' | 'indigo' | 'rose' | 'amber' | 'blue' | 'slate';
}

export const StatMetric: React.FC<StatMetricProps> = ({
  id,
  label,
  value,
  subtext,
  highlight = false,
  color = 'indigo',
}) => {
  const colorMap = {
    emerald: 'text-emerald-600 dark:text-emerald-400',
    indigo: 'text-indigo-600 dark:text-indigo-400',
    rose: 'text-rose-600 dark:text-rose-400',
    amber: 'text-amber-600 dark:text-amber-400',
    blue: 'text-blue-600 dark:text-blue-400',
    slate: 'text-slate-900 dark:text-slate-100',
  };

  return (
    <div
      id={id}
      className={`rounded-xl p-4 transition-all ${
        highlight
          ? 'bg-slate-100/90 dark:bg-slate-800/90 border border-slate-300/80 dark:border-slate-700/80'
          : 'bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800'
      }`}
    >
      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
        {label}
      </div>
      <div className={`text-2xl font-bold tracking-tight ${colorMap[color]}`}>{value}</div>
      {subtext && <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{subtext}</div>}
    </div>
  );
};

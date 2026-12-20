import React from 'react';

interface DataPoint {
  label: string | number;
  value: number;
  secondaryValue?: number;
}

interface ResponsiveGrowthChartProps {
  id?: string;
  data: DataPoint[];
  primaryLabel?: string;
  secondaryLabel?: string;
  primaryColor?: string;
  secondaryColor?: string;
}

export const ResponsiveGrowthChart: React.FC<ResponsiveGrowthChartProps> = ({
  id,
  data,
  primaryLabel = 'Value',
  secondaryLabel = 'Invested',
  primaryColor = '#4f46e5',
  secondaryColor = '#94a3b8',
}) => {
  if (!data || data.length === 0) return null;

  const maxVal = Math.max(...data.map(d => Math.max(d.value, d.secondaryValue || 0)), 1);

  return (
    <div id={id} className="w-full bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between mb-4 text-xs font-semibold">
        <span className="text-slate-700 dark:text-slate-300">Growth Trajectory</span>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: primaryColor }} />
            <span className="text-slate-600 dark:text-slate-400">{primaryLabel}</span>
          </div>
          {secondaryLabel && (
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: secondaryColor }} />
              <span className="text-slate-600 dark:text-slate-400">{secondaryLabel}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-end gap-1 sm:gap-2 h-44 w-full pt-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        {data.map((item, idx) => {
          const pHeight = Math.max(4, Math.round((item.value / maxVal) * 100));
          const sHeight = item.secondaryValue ? Math.max(4, Math.round((item.secondaryValue / maxVal) * 100)) : 0;

          return (
            <div key={idx} className="flex-1 flex flex-col items-center gap-1 group relative h-full justify-end">
              <div className="w-full flex items-end justify-center gap-0.5 h-full">
                {sHeight > 0 && (
                  <div
                    style={{ height: `${sHeight}%`, backgroundColor: secondaryColor }}
                    className="w-1/2 max-w-[12px] rounded-t transition-all duration-300 opacity-80"
                  />
                )}
                <div
                  style={{ height: `${pHeight}%`, backgroundColor: primaryColor }}
                  className="w-1/2 max-w-[12px] rounded-t transition-all duration-300"
                />
              </div>
              <span className="text-[10px] text-slate-500 font-medium truncate w-full text-center">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

import React from 'react';

interface DonutSlice {
  label: string;
  value: number;
  color: string;
}

interface ResponsiveDonutChartProps {
  id?: string;
  slices: DonutSlice[];
  centerLabel?: string;
  centerValue?: string;
  size?: number;
}

export const ResponsiveDonutChart: React.FC<ResponsiveDonutChartProps> = ({
  id,
  slices,
  centerLabel,
  centerValue,
  size = 180,
}) => {
  const total = slices.reduce((acc, s) => acc + (s.value > 0 ? s.value : 0), 0);

  if (total <= 0) {
    return (
      <div id={id} className="flex items-center justify-center h-44 text-xs text-slate-400">
        No data available to graph
      </div>
    );
  }

  const radius = 65;
  const strokeWidth = 24;
  const circumference = 2 * Math.PI * radius;
  let accumulatedAngle = 0;

  return (
    <div id={id} className="flex flex-col sm:flex-row items-center justify-center gap-6 py-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 160 160" className="transform -rotate-90">
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="transparent"
            stroke="currentColor"
            className="text-slate-100 dark:text-slate-800"
            strokeWidth={strokeWidth}
          />
          {slices.map((slice, idx) => {
            if (slice.value <= 0) return null;
            const slicePercent = slice.value / total;
            const strokeDasharray = `${slicePercent * circumference} ${circumference}`;
            const strokeDashoffset = -accumulatedAngle * circumference;
            accumulatedAngle += slicePercent;

            return (
              <circle
                key={idx}
                cx="80"
                cy="80"
                r={radius}
                fill="transparent"
                stroke={slice.color}
                strokeWidth={strokeWidth}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-500 ease-out"
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          {centerValue && (
            <span className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
              {centerValue}
            </span>
          )}
          {centerLabel && (
            <span className="text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400">
              {centerLabel}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {slices.map((slice, idx) => {
          const pct = Math.round((slice.value / total) * 100);
          return (
            <div key={idx} className="flex items-center gap-2.5 text-xs font-medium">
              <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: slice.color }} />
              <span className="text-slate-700 dark:text-slate-300">{slice.label}:</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">{pct}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

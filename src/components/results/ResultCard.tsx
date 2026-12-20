import React from 'react';

interface ResultCardProps {
  id?: string;
  title: string;
  children: React.ReactNode;
  headerRight?: React.ReactNode;
  className?: string;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  id,
  title,
  children,
  headerRight,
  className = '',
}) => {
  return (
    <div
      id={id}
      className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm ${className}`}
    >
      <div className="flex items-center justify-between gap-4 mb-5 pb-4 border-b border-slate-100 dark:border-slate-800/80">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 tracking-tight">{title}</h3>
        {headerRight && <div>{headerRight}</div>}
      </div>
      <div>{children}</div>
    </div>
  );
};

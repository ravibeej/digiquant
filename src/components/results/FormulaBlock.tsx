import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';

interface FormulaBlockProps {
  formula: string;
  title?: string;
  explanation?: string;
}

export const FormulaBlock: React.FC<FormulaBlockProps> = ({
  formula,
  title = 'Formula & Calculation Method',
  explanation,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div id="formula-explanation-block" className="rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 overflow-hidden transition-all">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3.5 text-left hover:bg-slate-100/70 dark:hover:bg-slate-800/50 transition-colors"
      >
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
            {title}
          </span>
          <span className="text-[11px] font-normal text-slate-400 dark:text-slate-500">
            (Optional / Click to view)
          </span>
        </div>
        <div className="text-slate-400 dark:text-slate-500">
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {isOpen && (
        <div className="px-4 pb-4 pt-1 border-t border-slate-200/60 dark:border-slate-800/60 space-y-2.5">
          <div className="font-mono text-xs md:text-sm font-semibold bg-white dark:bg-slate-950 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-indigo-700 dark:text-indigo-300 overflow-x-auto">
            {formula}
          </div>
          {explanation && (
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {explanation}
            </p>
          )}
        </div>
      )}
    </div>
  );
};


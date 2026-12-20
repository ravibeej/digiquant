import React, { useState, useEffect } from 'react';
import { useRouter } from '../../router/RouterContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { searchCalculators } from '../../registry/searchIndex';
import { CalculatorItem } from '../../types/calculator';
import { Search, X, ChevronRight } from 'lucide-react';
import { DynamicIcon } from '../ui/DynamicIcon';

export const SearchBar: React.FC<{ autoFocus?: boolean; onSelect?: () => void }> = ({
  autoFocus = false,
  onSelect,
}) => {
  const { navigate } = useRouter();
  const { language, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CalculatorItem[]>([]);

  useEffect(() => {
    if (query.trim().length >= 1) {
      const hits = searchCalculators(query, language);
      setResults(hits);
    } else {
      setResults([]);
    }
  }, [query, language]);

  const handleSelect = (calc: CalculatorItem) => {
    navigate(calc.route);
    setQuery('');
    setResults([]);
    if (onSelect) onSelect();
  };

  return (
    <div id="search-bar-container" className="relative w-full">
      <div className="relative flex items-center">
        <Search className="absolute left-4 text-slate-400 w-5 h-5 pointer-events-none" />
        <input
          id="main-search-input"
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={t('search.placeholder')}
          autoFocus={autoFocus}
          className="w-full rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 pl-12 pr-10 py-3.5 text-sm font-medium shadow-lg shadow-slate-200/50 dark:shadow-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 focus:outline-none"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3.5 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Instant live dropdown suggestions */}
      {results.length > 0 && (
        <div
          id="search-results-dropdown"
          className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl max-h-96 overflow-y-auto z-50 p-2 divide-y divide-slate-100 dark:divide-slate-800"
        >
          <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Matching Tools ({results.length})
          </div>
          {results.slice(0, 10).map(calc => (
            <button
              key={calc.id}
              onClick={() => handleSelect(calc)}
              className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-indigo-50/70 dark:hover:bg-indigo-950/30 transition-colors text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-slate-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                  <DynamicIcon name={calc.icon} className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                    {language === 'hi' ? calc.nameHi : calc.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                    {language === 'hi' ? calc.descriptionHi : calc.description}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

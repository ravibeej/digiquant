import React, { useState } from 'react';
import { useRouter } from '../router/RouterContext';
import { useLanguage } from '../i18n/LanguageContext';
import { CALCULATOR_REGISTRY } from '../registry/calculators';
import { CATEGORIES } from '../registry/categories';
import { DynamicIcon } from '../components/ui/DynamicIcon';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/seo/SEOHead';
import { Search, ArrowRight, Filter } from 'lucide-react';

export const CalculatorsPage: React.FC = () => {
  const { navigate } = useRouter();
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filterText, setFilterText] = useState<string>('');

  const filtered = CALCULATOR_REGISTRY.filter(calc => {
    const matchesCat = selectedCategory === 'all' || calc.category === selectedCategory;
    const q = filterText.toLowerCase().trim();
    if (!q) return matchesCat;

    const matchesName = calc.name.toLowerCase().includes(q) || (calc.nameHi && calc.nameHi.toLowerCase().includes(q));
    const matchesKw = calc.keywords.some(k => k.toLowerCase().includes(q));
    const matchesDesc = calc.description.toLowerCase().includes(q) || (calc.descriptionHi && calc.descriptionHi.toLowerCase().includes(q));

    return matchesCat && (matchesName || matchesKw || matchesDesc);
  });

  return (
    <div className="space-y-8">
      <SEOHead
        title="Complete Directory (93 Calculators) | DigiQuant"
        description="Search, filter, and discover all 93 verified mathematical, financial, medical, and scientific calculation tools."
        canonicalPath="/calculators"
      />
      <Breadcrumbs items={[{ label: t('nav.calculators') }]} />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            {t('nav.calculators')} (93 Tools)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Full directory of verified pro calculation engines
          </p>
        </div>

        {/* Live Filter Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            value={filterText}
            onChange={e => setFilterText(e.target.value)}
            placeholder="Filter calculators..."
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-4 py-2 text-xs font-medium text-slate-900 dark:text-slate-100 shadow-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
            selectedCategory === 'all'
              ? 'bg-indigo-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
          }`}
        >
          All (93)
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
              selectedCategory === cat.id
                ? 'bg-indigo-600 text-white'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
            }`}
          >
            {language === 'hi' ? cat.nameHi : cat.name}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map(calc => (
          <button
            key={calc.id}
            onClick={() => navigate(calc.route)}
            className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-left hover:border-indigo-500/60 dark:hover:border-indigo-500/60 hover:shadow-md transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <DynamicIcon name={calc.icon} className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {calc.category}
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                {language === 'hi' ? calc.nameHi : calc.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {language === 'hi' ? calc.descriptionHi : calc.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              <span>{t('action.calculate')}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

import React from 'react';
import { useRouter } from '../router/RouterContext';
import { useLanguage } from '../i18n/LanguageContext';
import { CATEGORIES } from '../registry/categories';
import { getCalculatorsByCategory } from '../registry/searchIndex';
import { DynamicIcon } from '../components/ui/DynamicIcon';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/seo/SEOHead';
import { ArrowRight } from 'lucide-react';

export const CategoriesPage: React.FC = () => {
  const { navigate } = useRouter();
  const { language, t } = useLanguage();

  return (
    <div className="space-y-8">
      <SEOHead
        title="Calculator Categories (10 Domains) | DigiQuant"
        description="Browse all 93 calculators categorized by Finance, Investment, Math, Health, Unit Conversion, Date/Time, Everyday, Business, Real Estate, and Statistics."
        canonicalPath="/categories"
      />
      <Breadcrumbs items={[{ label: t('nav.categories') }]} />

      <div>
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          {t('nav.categories')}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Explore all 93 tools organized across 10 specialized calculation domains
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map(cat => {
          const items = getCalculatorsByCategory(cat.id);
          return (
            <div
              key={cat.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between hover:border-indigo-500/50 transition-colors shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <DynamicIcon name={cat.icon} className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {items.length} Tools
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-1">
                  {language === 'hi' ? cat.nameHi : cat.name}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                  {language === 'hi' ? cat.descriptionHi : cat.description}
                </p>

                <div className="space-y-1.5 mb-6">
                  {items.slice(0, 4).map(item => (
                    <button
                      key={item.id}
                      onClick={() => navigate(item.route)}
                      className="w-full text-left text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 py-1 flex items-center justify-between group"
                    >
                      <span className="truncate">{language === 'hi' ? item.nameHi : item.name}</span>
                      <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all" />
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => navigate(`/categories/${cat.id}`)}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-indigo-600 hover:text-white transition-colors flex items-center justify-center gap-1.5"
              >
                <span>View All {items.length} Calculators</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

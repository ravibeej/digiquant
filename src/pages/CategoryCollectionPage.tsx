import React from 'react';
import { useRouter } from '../router/RouterContext';
import { useLanguage } from '../i18n/LanguageContext';
import { CATEGORIES } from '../registry/categories';
import { getCalculatorsByCategory } from '../registry/searchIndex';
import { DynamicIcon } from '../components/ui/DynamicIcon';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/seo/SEOHead';
import { StructuredData } from '../components/seo/StructuredData';
import { getCategorySeo } from '../registry/seo';
import { ArrowRight } from 'lucide-react';

export const CategoryCollectionPage: React.FC<{ categoryId: string }> = ({ categoryId }) => {
  const { navigate } = useRouter();
  const { language, t } = useLanguage();

  const category = CATEGORIES.find(c => c.id === categoryId) || CATEGORIES[0];
  const calculators = getCalculatorsByCategory(category.id);
  const seo = getCategorySeo(category, calculators.length);
  const pageOrigin = typeof window !== 'undefined' ? window.location.origin : 'https://digiquant.in';
  const canonicalPath = `/categories/${category.id}`;

  return (
    <div className="space-y-8">
      <SEOHead
        title={seo.title}
        description={seo.description}
        canonicalPath={canonicalPath}
        keywords={seo.keywords}
      />
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'CollectionPage',
              '@id': `${pageOrigin}${canonicalPath}#collection`,
              name: `${category.name} Calculators`,
              description: seo.description,
              url: `${pageOrigin}${canonicalPath}`,
              mainEntity: {
                '@type': 'ItemList',
                numberOfItems: calculators.length,
                itemListElement: calculators.map((c, idx) => ({
                  '@type': 'ListItem',
                  position: idx + 1,
                  name: c.name,
                  url: `${pageOrigin}${c.route}`,
                })),
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${pageOrigin}/` },
                { '@type': 'ListItem', position: 2, name: 'Categories', item: `${pageOrigin}/categories` },
                { '@type': 'ListItem', position: 3, name: category.name, item: `${pageOrigin}${canonicalPath}` },
              ],
            },
          ],
        }}
      />
      <Breadcrumbs
        items={[
          { label: t('nav.categories'), path: '/categories' },
          { label: language === 'hi' ? category.nameHi : category.name },
        ]}
      />

      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0">
          <DynamicIcon name={category.icon} className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            {language === 'hi' ? category.nameHi : category.name}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {language === 'hi' ? category.descriptionHi : category.description}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {calculators.map(calc => (
          <button
            key={calc.id}
            onClick={() => navigate(calc.route)}
            className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-left hover:border-indigo-500/60 dark:hover:border-indigo-500/60 hover:shadow-md transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <DynamicIcon name={calc.icon} className="w-4 h-4" />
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

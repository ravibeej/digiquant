import React, { useMemo, useState } from 'react';
import { useRouter } from '../router/RouterContext';
import { useLanguage } from '../i18n/LanguageContext';
import { SEO_GUIDES, GUIDE_CATEGORIES, GuideCategory } from '../registry/guides';
import { getGuideEnrichment } from '../registry/guideVisuals';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/seo/SEOHead';
import { StructuredData } from '../components/seo/StructuredData';
import { BookOpen, Search, ArrowRight } from 'lucide-react';

export const GuidesPage: React.FC = () => {
  const { navigate } = useRouter();
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<GuideCategory | 'All'>('All');
  const [query, setQuery] = useState('');

  // Quality-review gating: only display published guides publicly
  const publishedGuides = useMemo(
    () => SEO_GUIDES.filter(g => getGuideEnrichment(g.slug)?.status !== 'draft'),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedGuides.filter(g => {
      const catMatch = selectedCategory === 'All' || g.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.titleHi.toLowerCase().includes(q) ||
        g.metaDescription.toLowerCase().includes(q) ||
        g.keywords.some(k => k.toLowerCase().includes(q))
      );
    });
  }, [publishedGuides, selectedCategory, query]);

  const schema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: 'DigiQuant Finance, Tax, Loan & Investment Guides',
          description: `Read ${publishedGuides.length} original visual step-by-step guides on SIP, Mutual Funds, Car Loan EMI, Home Loan, GST, Income Tax, FD/RD, Compound Interest, and more.`,
          url: 'https://digiquant.in/guides',
          inLanguage: ['en-IN', 'hi-IN'],
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: publishedGuides.length,
            itemListElement: publishedGuides.map((g, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: g.title,
              url: `https://digiquant.in/guides/${g.slug}`,
            })),
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://digiquant.in/' },
            { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://digiquant.in/guides' },
          ],
        },
      ],
    }),
    [publishedGuides]
  );

  return (
    <div className="space-y-8 pb-12">
      <SEOHead
        title={`${publishedGuides.length} Financial, Loan, Tax & Math Guides | DigiQuant`}
        description="Read 20 original India-focused visual guides covering SIP, Mutual Funds, Car Loan EMI, Home Loan, GST, Income Tax, FD & RD, Compound Interest, charts, tables, and sources."
        canonicalPath="/guides"
        keywords={[
          'sip investment guide',
          'mutual fund guide india',
          'car loan emi guide',
          'home loan guide',
          'gst calculation guide',
          'income tax guide',
          'fd rd guide',
          'compound interest guide',
        ]}
      />
      <StructuredData data={schema} />

      <Breadcrumbs items={[{ label: language === 'hi' ? 'गाइड्स' : 'Guides' }]} />

      {/* Header */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              <BookOpen className="w-4 h-4" />
              <span>Original Illustrated Guides</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              {language === 'hi'
                ? `${publishedGuides.length} उपयोगी वित्तीय और कैलकुलेशन गाइड्स`
                : `${publishedGuides.length} Original Finance, Tax & Calculation Guides`}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {language === 'hi'
                ? 'हर गाइड में असली फॉर्मूला, तुलना तालिका (table), इंटरैक्टिव चार्ट, WebP इमेज, आधिकारिक स्रोत, और 5+ FAQs शामिल हैं।'
                : 'Clear, formula-backed guides for India—each with a unique WebP visual, interactive comparison chart, verified table, risks, official sources, and 5+ FAQs.'}
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={language === 'hi' ? 'गाइड खोजें (जैसे SIP, GST)...' : 'Search guides (e.g. SIP, GST)...'}
              aria-label="Search guides"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2" role="tablist" aria-label="Filter guides by category">
          {(['All', ...GUIDE_CATEGORIES] as const).map(cat => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Guides Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
            No guides matched &ldquo;{query}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(guide => {
            const enrichment = getGuideEnrichment(guide.slug);
            return (
              <a
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                onClick={e => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate(`/guides/${guide.slug}`);
                  }
                }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-600 transition-colors"
              >
                {enrichment && (
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800 border-b border-slate-100 dark:border-slate-800">
                    <img
                      src={enrichment.featuredImage.src}
                      alt={enrichment.featuredImage.alt}
                      width={enrichment.featuredImage.width}
                      height={enrichment.featuredImage.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                )}

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400">{guide.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{guide.readTime}</span>
                  </div>

                  <h2 className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
                    {language === 'hi' ? guide.titleHi : guide.title}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-2 line-clamp-3 flex-1">
                    {guide.metaDescription}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400">
                    <span>{language === 'hi' ? 'गाइड पढ़ें' : 'Read Guide'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
};

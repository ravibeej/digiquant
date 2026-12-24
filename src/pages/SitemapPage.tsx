import React, { useMemo, useState } from 'react';
import { useRouter } from '../router/RouterContext';
import { useLanguage } from '../i18n/LanguageContext';
import { useToast } from '../components/ui/ToastContext';
import { CATEGORIES } from '../registry/categories';
import { CALCULATOR_REGISTRY } from '../registry/calculators';
import { SEO_GUIDES } from '../registry/guides';
import { getCalculatorsByCategory } from '../registry/searchIndex';
import { DynamicIcon } from '../components/ui/DynamicIcon';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/seo/SEOHead';
import { StructuredData } from '../components/seo/StructuredData';
import {
  Map,
  FileCode2,
  Copy,
  Download,
  Search,
  ArrowUpRight,
  Layers,
  Globe,
  ShieldCheck,
  Check,
} from 'lucide-react';

interface StaticLinkItem {
  label: string;
  labelHi: string;
  path: string;
  description: string;
  external?: boolean;
}

const CORE_PAGES: StaticLinkItem[] = [
  { label: 'Home', labelHi: 'होम पेज', path: '/', description: 'DigiQuant main calculator hub & instant search' },
  { label: 'All Calculators Directory', labelHi: 'सभी कैलकुलेटर', path: '/calculators', description: 'Complete searchable directory of all 99 calculators' },
  { label: 'All Categories (10 Domains)', labelHi: 'सभी श्रेणियां', path: '/categories', description: 'Browse tools across 10 specialized domains' },
  { label: 'Calculator Comparison Hub', labelHi: 'कैलकुलेटर तुलना हब', path: '/compare', description: 'Side-by-side comparison of financial formulas' },
  { label: 'CAGR vs XIRR Comparison', labelHi: 'CAGR बनाम XIRR', path: '/compare/cagr-vs-xirr', description: 'Deep-dive guide comparing CAGR and XIRR returns' },
  { label: 'Guides Hub (20 Original Guides)', labelHi: '20 उपयोगी गाइड्स', path: '/guides', description: 'Formula-backed guides on SIP, Mutual Funds, Loans, GST, Tax & FD/RD' },
  { label: 'HTML Sitemap', labelHi: 'साइटमैप', path: '/sitemap', description: 'Full index of every DigiQuant URL for users & search engines' },
];

const LEGAL_AND_CRAWL_PAGES: StaticLinkItem[] = [
  { label: 'About DigiQuant', labelHi: 'DigiQuant के बारे में', path: '/about', description: 'Mission, engineering architecture & calculation precision standards' },
  { label: 'Contact Us', labelHi: 'संपर्क करें', path: '/contact', description: 'Reach founder Dipesh Kushwaha for feedback, formula fixes & inquiries' },
  { label: 'Compliance & Legal Hub', labelHi: 'अनुपालन केंद्र', path: '/compliance', description: 'Data privacy, GDPR/DPDP compliance & platform standards' },
  { label: 'Privacy Policy', labelHi: 'गोपनीयता नीति', path: '/privacy', description: '100% client-side zero-storage privacy policy' },
  { label: 'Terms of Service', labelHi: 'सेवा की शर्तें', path: '/terms', description: 'Usage rights, terms, and service guidelines' },
  { label: 'Financial & Medical Disclaimer', labelHi: 'अस्वीकरण', path: '/disclaimer', description: 'Important accuracy and professional advice disclaimers' },
  { label: 'XML Sitemap (sitemap.xml)', labelHi: 'XML साइटमैप', path: '/sitemap.xml', description: 'Machine-readable XML sitemap for Google Search Console', external: true },
  { label: 'Robots.txt Crawler Rules', labelHi: 'Robots.txt', path: '/robots.txt', description: 'Search engine crawler directives & sitemap pointer', external: true },
];

export const SitemapPage: React.FC = () => {
  const { navigate } = useRouter();
  const { language } = useLanguage();
  const { showToast } = useToast();
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();

  const categorySections = useMemo(() => {
    return CATEGORIES.map(cat => {
      const allItems = getCalculatorsByCategory(cat.id);
      const filtered = normalizedQuery
        ? allItems.filter(
            item =>
              item.name.toLowerCase().includes(normalizedQuery) ||
              item.nameHi.toLowerCase().includes(normalizedQuery) ||
              item.id.toLowerCase().includes(normalizedQuery) ||
              cat.name.toLowerCase().includes(normalizedQuery)
          )
        : allItems;
      return {
        category: cat,
        items: filtered,
        totalInCategory: allItems.length,
      };
    }).filter(sec => sec.items.length > 0 || !normalizedQuery);
  }, [normalizedQuery]);

  const totalIndexedPages = CORE_PAGES.length + 5 + CATEGORIES.length + CALCULATOR_REGISTRY.length + SEO_GUIDES.length;
  const visibleCalculatorCount = categorySections.reduce((acc, s) => acc + s.items.length, 0);

  const origin = 'https://digiquant.in';

  const xmlSitemapUrl = `${origin}/sitemap.xml`;

  const handleCopySitemapUrl = async () => {
    try {
      await navigator.clipboard.writeText(xmlSitemapUrl);
      setCopied(true);
      showToast('Sitemap XML URL copied for Google Search Console!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(`Sitemap URL: ${xmlSitemapUrl}`);
    }
  };

  const handleInternalClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(path);
  };

  const sitemapSchema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          name: 'DigiQuant Complete Website Sitemap',
          description: `Complete HTML sitemap listing all ${totalIndexedPages} pages on DigiQuant including ${CALCULATOR_REGISTRY.length} free calculators and ${CATEGORIES.length} categories.`,
          url: `${origin}/sitemap`,
          inLanguage: ['en-IN', 'hi-IN'],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Sitemap', item: `${origin}/sitemap` },
          ],
        },
      ],
    }),
    [origin, totalIndexedPages]
  );

  return (
    <div className="space-y-8 pb-12">
      <SEOHead
        title={`Sitemap (${totalIndexedPages} Pages) — All ${CALCULATOR_REGISTRY.length} Calculators & Categories | DigiQuant`}
        description={`Browse the complete DigiQuant HTML & XML sitemap with direct links to all ${CALCULATOR_REGISTRY.length} high-precision online calculators, ${CATEGORIES.length} categories, comparison guides, and legal pages.`}
        canonicalPath="/sitemap"
        keywords={[
          'digiquant sitemap',
          'calculator sitemap',
          'sitemap xml',
          'all online calculators list',
          'financial calculators index',
          'math calculators sitemap',
        ]}
      />
      <StructuredData data={sitemapSchema} />

      <Breadcrumbs items={[{ label: language === 'hi' ? 'साइटमैप' : 'Sitemap' }]} />

      {/* Header & XML Sitemap Action Banner */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              <Map className="w-4 h-4" />
              <span>HTML &amp; XML Sitemap Index</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              {language === 'hi' ? 'DigiQuant संपूर्ण साइटमैप' : 'DigiQuant Complete Sitemap'}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {language === 'hi'
                ? `DigiQuant के सभी ${totalIndexedPages} पेजों (${CALCULATOR_REGISTRY.length} कैलकुलेटर, ${CATEGORIES.length} श्रेणियां और सभी कानूनी पेज) का पूरा इंडेक्स। नीचे से XML Sitemap लिंक कॉपी करके Google Search Console में सबमिट करें।`
                : `Complete directory of all ${totalIndexedPages} indexed pages on DigiQuant — including ${CALCULATOR_REGISTRY.length} calculators, ${CATEGORIES.length} category hubs, comparison guides, and compliance pages.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopySitemapUrl}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors shadow-sm cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied XML URL' : 'Copy sitemap.xml URL'}</span>
            </button>

            <a
              href="/sitemap.xml"
              download="sitemap.xml"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-indigo-500 text-slate-800 dark:text-slate-100 text-xs font-bold transition-colors"
            >
              <Download className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Download sitemap.xml</span>
            </a>

            <a
              href="/sitemap.xml"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:border-indigo-500 text-slate-700 dark:text-slate-300 text-xs font-bold transition-colors"
            >
              <FileCode2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Open XML</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Stats Strip & Search Filter */}
        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="grid grid-cols-3 gap-4 sm:gap-6">
            <div>
              <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white font-mono">
                {totalIndexedPages}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Total URLs</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-indigo-600 dark:text-indigo-400 font-mono">
                {CALCULATOR_REGISTRY.length}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Calculators</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                {CATEGORIES.length}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium">Categories</div>
            </div>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={language === 'hi' ? 'कैलकुलेटर या पेज खोजें...' : 'Filter calculators in sitemap...'}
              aria-label="Filter sitemap links"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
      </section>

      {/* Core & Legal Pages Grid */}
      {!normalizedQuery && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Core Navigation */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Core &amp; Hub Pages
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Primary entry points &amp; comparison directories
                </p>
              </div>
            </div>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {CORE_PAGES.map(item => (
                <li key={item.path} className="py-2.5">
                  <a
                    href={item.path}
                    onClick={e => handleInternalClick(e, item.path)}
                    className="group flex items-start justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {language === 'hi' ? item.labelHi : item.label}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{item.description}</div>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 shrink-0 mt-0.5">
                      {item.path}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal, Compliance & Crawler Files */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Legal, Compliance &amp; Crawler Files
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Policies, XML sitemap &amp; search engine directives
                </p>
              </div>
            </div>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {LEGAL_AND_CRAWL_PAGES.map(item => (
                <li key={item.path} className="py-2.5">
                  {item.external ? (
                    <a
                      href={item.path}
                      className="group flex items-start justify-between gap-3"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors inline-flex items-center gap-1">
                          <span>{language === 'hi' ? item.labelHi : item.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-500" />
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">{item.description}</div>
                      </div>
                      <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                        {item.path}
                      </span>
                    </a>
                  ) : (
                    <a
                      href={item.path}
                      onClick={e => handleInternalClick(e, item.path)}
                      className="group flex items-start justify-between gap-3"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {language === 'hi' ? item.labelHi : item.label}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">{item.description}</div>
                      </div>
                      <span className="text-[11px] font-mono text-slate-400 shrink-0 mt-0.5">
                        {item.path}
                      </span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 20 Original SEO Guides */}
      {!normalizedQuery && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              {language === 'hi'
                ? `20 उपयोगी वित्तीय और कैलकुलेशन गाइड्स (${SEO_GUIDES.length})`
                : `Original Learning Guides (${SEO_GUIDES.length})`}
            </h2>
            <a
              href="/guides"
              onClick={e => handleInternalClick(e, '/guides')}
              className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              Open Guides Hub
            </a>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-2.5">
            {SEO_GUIDES.map(g => (
              <li key={g.slug}>
                <a
                  href={`/guides/${g.slug}`}
                  onClick={e => handleInternalClick(e, `/guides/${g.slug}`)}
                  className="group flex items-center justify-between gap-2 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <span className="truncate">{language === 'hi' ? g.titleHi : g.title}</span>
                  <ArrowUpRight className="w-3 h-3 shrink-0 text-slate-300 dark:text-slate-600 group-hover:text-indigo-500 transition-colors" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* All 10 Categories & 99 Calculators */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              {language === 'hi'
                ? `सभी श्रेणियां और कैलकुलेटर (${visibleCalculatorCount})`
                : `All Categories & Calculators (${visibleCalculatorCount})`}
            </h2>
          </div>
          {normalizedQuery && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              Clear filter
            </button>
          )}
        </div>

        {categorySections.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              No calculators matched &ldquo;{query}&rdquo;.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categorySections.map(({ category, items, totalInCategory }) => (
              <div
                key={category.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm"
              >
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100 dark:border-slate-800">
                  <a
                    href={`/categories/${category.id}`}
                    onClick={e => handleInternalClick(e, `/categories/${category.id}`)}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                      <DynamicIcon name={category.icon} className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {language === 'hi' ? category.nameHi : category.name}
                      </h3>
                      <span className="text-[11px] font-mono text-slate-400">
                        /categories/{category.id}
                      </span>
                    </div>
                  </a>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono">
                    {normalizedQuery ? `${items.length}/${totalInCategory}` : `${totalInCategory} Tools`}
                  </span>
                </div>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                  {items.map(calc => (
                    <li key={calc.id}>
                      <a
                        href={calc.route}
                        onClick={e => handleInternalClick(e, calc.route)}
                        className="group flex items-center justify-between gap-2 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                      >
                        <span className="truncate">
                          {language === 'hi' ? calc.nameHi : calc.name}
                        </span>
                        <ArrowUpRight className="w-3 h-3 shrink-0 text-slate-300 dark:text-slate-600 group-hover:text-indigo-500 transition-colors" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

import React, { useMemo, useState } from 'react';
import { useRouter } from '../router/RouterContext';
import { useLanguage } from '../i18n/LanguageContext';
import { SEO_GUIDES, SeoGuide } from '../registry/guides';
import { getGuideEnrichment } from '../registry/guideVisuals';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/seo/SEOHead';
import { StructuredData } from '../components/seo/StructuredData';
import {
  Calculator,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  AlertTriangle,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

interface GuideDetailPageProps {
  guide: SeoGuide;
}

export const GuideDetailPage: React.FC<GuideDetailPageProps> = ({ guide }) => {
  const { navigate } = useRouter();
  const { language } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const enrichment = useMemo(() => getGuideEnrichment(guide.slug), [guide.slug]);
  const allFaqs = useMemo(
    () => [...guide.faqs, ...(enrichment?.extraFaqs || [])],
    [guide.faqs, enrichment]
  );

  const moreGuides = useMemo(
    () =>
      SEO_GUIDES.filter(
        g => g.slug !== guide.slug && getGuideEnrichment(g.slug)?.status !== 'draft'
      ).slice(0, 6),
    [guide.slug]
  );

  const imageUrl = enrichment
    ? `https://digiquant.in${enrichment.featuredImage.src}`
    : 'https://digiquant.in/og-image.png';

  const schema = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          '@id': `https://digiquant.in/guides/${guide.slug}#article`,
          headline: guide.title,
          description: guide.metaDescription,
          datePublished: guide.publishedDate,
          dateModified: enrichment?.lastReviewedDate || guide.publishedDate,
          author: {
            '@type': 'Organization',
            name: 'DigiQuant',
            url: 'https://digiquant.in/',
          },
          publisher: {
            '@type': 'Organization',
            name: 'DigiQuant',
            url: 'https://digiquant.in/',
            logo: {
              '@type': 'ImageObject',
              url: 'https://digiquant.in/icon-512.png',
              width: 512,
              height: 512,
            },
          },
          mainEntityOfPage: `https://digiquant.in/guides/${guide.slug}`,
          image: {
            '@type': 'ImageObject',
            url: imageUrl,
            width: 1200,
            height: 675,
          },
          inLanguage: ['en-IN', 'hi-IN'],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://digiquant.in/' },
            { '@type': 'ListItem', position: 2, name: 'Guides', item: 'https://digiquant.in/guides' },
            { '@type': 'ListItem', position: 3, name: guide.title, item: `https://digiquant.in/guides/${guide.slug}` },
          ],
        },
        ...(allFaqs.length > 0
          ? [
              {
                '@type': 'FAQPage',
                mainEntity: allFaqs.map(faq => ({
                  '@type': 'Question',
                  name: faq.q,
                  acceptedAnswer: { '@type': 'Answer', text: faq.a },
                })),
              },
            ]
          : []),
      ],
    }),
    [guide, enrichment, allFaqs, imageUrl]
  );

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(path);
  };

  const formatChartVal = (val: number) => {
    const pre = enrichment?.chart.valuePrefix || '';
    const suf = enrichment?.chart.valueSuffix || '';
    return `${pre}${Number(val).toLocaleString('en-IN')}${suf}`;
  };

  return (
    <article className="max-w-4xl mx-auto space-y-10 pb-14">
      <SEOHead
        title={`${guide.title} | DigiQuant`}
        description={guide.metaDescription}
        canonicalPath={`/guides/${guide.slug}`}
        keywords={guide.keywords}
        type="article"
        image={imageUrl}
        imageAlt={enrichment?.featuredImage.alt || guide.title}
        noindex={enrichment?.status === 'draft'}
      />
      <StructuredData data={schema} />

      <Breadcrumbs
        items={[
          { label: language === 'hi' ? 'गाइड्स' : 'Guides', path: '/guides' },
          { label: language === 'hi' ? guide.titleHi : guide.title },
        ]}
      />

      {/* Editorial Header */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-indigo-600 dark:text-indigo-400">{guide.category}</span>
          <span aria-hidden="true">·</span>
          <span>{guide.readTime}</span>
          <span aria-hidden="true">·</span>
          <span>Last reviewed {enrichment?.lastReviewedDate || guide.publishedDate}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
          {language === 'hi' ? guide.titleHi : guide.title}
        </h1>

        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          {guide.intro}
        </p>

        {/* Featured WebP Hero Image right below title */}
        {enrichment && (
          <figure className="pt-2 space-y-2.5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 aspect-[16/9]">
              <img
                src={enrichment.featuredImage.src}
                alt={enrichment.featuredImage.alt}
                width={enrichment.featuredImage.width}
                height={enrichment.featuredImage.height}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {enrichment.featuredImage.caption}
            </figcaption>
          </figure>
        )}
      </header>

      {/* Original Concept Flow Infographic */}
      {enrichment && (
        <section aria-label="How it works visual flow" className="pt-2 pb-6 border-y border-slate-200 dark:border-slate-800 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            How It Works — At a Glance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {enrichment.conceptSteps.map((step, i) => (
              <div key={i} className="space-y-1.5">
                <span className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400">
                  0{i + 1}.
                </span>
                <p className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Formula & Verified Worked Example */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 p-6 space-y-3">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Mathematical Formula</h2>
          <p className="font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300 leading-relaxed break-words">
            {guide.keyFormula.expression}
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {guide.keyFormula.explanation}
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-emerald-50/50 dark:bg-emerald-950/20 p-6 space-y-2.5">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Step-by-Step Worked Example</h2>
          <h3 className="text-sm font-bold text-emerald-800 dark:text-emerald-300">{guide.workedExample.title}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">{guide.workedExample.inputs}</p>
          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{guide.workedExample.calculation}</p>
          <p className="text-sm font-bold text-slate-900 dark:text-white pt-1">
            {guide.workedExample.result}
          </p>
        </section>
      </div>

      {/* Zero-Dependency Responsive Visual Comparison Chart */}
      {enrichment && (() => {
        const maxVal = Math.max(
          ...enrichment.chart.data.flatMap(d => [d.value, d.secondaryValue || 0]),
          1
        );
        return (
          <figure className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1">
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {enrichment.chart.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {enrichment.chart.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-indigo-600" aria-hidden="true" />
                  {enrichment.chart.primaryLabel}
                </span>
                {enrichment.chart.secondaryLabel && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600" aria-hidden="true" />
                    {enrichment.chart.secondaryLabel}
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-4" role="img" aria-label={enrichment.chart.title}>
              {enrichment.chart.data.map(point => {
                const pct1 = Math.max(2, Math.round((point.value / maxVal) * 100));
                const pct2 =
                  point.secondaryValue !== undefined
                    ? Math.max(2, Math.round((point.secondaryValue / maxVal) * 100))
                    : null;
                return (
                  <div key={point.label} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3 text-xs">
                      <span className="font-bold text-slate-800 dark:text-slate-200">{point.label}</span>
                      <span className="font-mono text-slate-700 dark:text-slate-300">
                        {formatChartVal(point.value)}
                        {point.secondaryValue !== undefined ? `  ·  ${formatChartVal(point.secondaryValue)}` : ''}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-indigo-600 transition-all duration-300"
                          style={{ width: `${pct1}%` }}
                        />
                      </div>
                      {pct2 !== null && (
                        <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                            style={{ width: `${pct2}%` }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <figcaption className="text-xs text-slate-500 dark:text-slate-400">
              {enrichment.chart.caption}
            </figcaption>
          </figure>
        );
      })()}

      {/* Comparison Table */}
      {enrichment && (
        <section className="space-y-3">
          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            {enrichment.comparisonTable.title}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">{enrichment.comparisonTable.caption}</p>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  {enrichment.comparisonTable.headers.map(h => (
                    <th key={h} className="px-4 py-3 font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-950">
                {enrichment.comparisonTable.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 whitespace-nowrap ${
                          cIdx === 0
                            ? 'font-semibold text-slate-900 dark:text-white'
                            : 'font-mono text-xs sm:text-sm text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Core Editorial Article Body */}
      <div className="space-y-8 pt-2">
        {guide.sections.map((section, idx) => (
          <React.Fragment key={idx}>
            <section className="space-y-3">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">{section.heading}</h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">{section.body}</p>
              {section.points && section.points.length > 0 && (
                <ul className="space-y-2 pt-1">
                  {section.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
            {idx === 0 && enrichment?.inArticleImage && (
              <figure className="space-y-2.5 pt-1">
                <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 aspect-[16/9]">
                  <img
                    src={enrichment.inArticleImage.src}
                    alt={enrichment.inArticleImage.alt}
                    width={enrichment.inArticleImage.width}
                    height={enrichment.inArticleImage.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {enrichment.inArticleImage.caption}
                </figcaption>
              </figure>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* How to Use the DigiQuant Calculator */}
      {enrichment && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-indigo-50/60 dark:bg-indigo-950/30 p-6 sm:p-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              How to Use the DigiQuant {enrichment.howToUseCalculator.calculatorLabel}
            </h2>
            <a
              href={`/calculators/${enrichment.howToUseCalculator.calculatorId}`}
              onClick={e => handleLink(e, `/calculators/${enrichment.howToUseCalculator.calculatorId}`)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors shrink-0"
            >
              <Calculator className="w-4 h-4" />
              <span>Open Calculator</span>
            </a>
          </div>
          <ol className="space-y-2 list-decimal list-inside text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {enrichment.howToUseCalculator.steps.map((s, idx) => (
              <li key={idx}>{s}</li>
            ))}
          </ol>
        </section>
      )}

      {/* Risks, Limitations & Practical Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2 border-t border-slate-200 dark:border-slate-800">
        {enrichment && (
          <section className="space-y-3 pt-6">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
              <AlertTriangle className="w-4 h-4" />
              <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Risks, Limitations &amp; Assumptions</h2>
            </div>
            <ul className="space-y-2">
              {enrichment.risksAndLimitations.map((risk, rIdx) => (
                <li key={rIdx} className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  • {risk}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="space-y-3 pt-6">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Practical Tips &amp; Checklist</h2>
          </div>
          <ul className="space-y-2">
            {guide.tips.map((tip, tIdx) => (
              <li key={tIdx} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Related Calculator Links */}
      <section className="space-y-3 pt-6 border-t border-slate-200 dark:border-slate-800">
        <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Related DigiQuant Calculators</h2>
        <div className="flex flex-wrap gap-2.5">
          {guide.relatedCalculators.map(rc => (
            <a
              key={rc.id}
              href={`/calculators/${rc.id}`}
              onClick={e => handleLink(e, `/calculators/${rc.id}`)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-indigo-500 text-xs font-bold text-slate-800 dark:text-slate-200 transition-colors"
            >
              <Calculator className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>{rc.label}</span>
            </a>
          ))}
        </div>
      </section>

      {/* FAQs (5–7 items) */}
      {allFaqs.length > 0 && (
        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">
            Frequently Asked Questions ({allFaqs.length})
          </h2>
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {allFaqs.map((faq, idx) => (
              <div key={idx} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 shrink-0 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && (
                  <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Official Sources & Disclaimer */}
      {enrichment && (
        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="space-y-2">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">Official Sources &amp; References</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {enrichment.sources.map(src => (
                <li key={src.url}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            {enrichment.disclaimer}
          </p>
        </section>
      )}

      {/* More Guides with Lazy WebP Thumbnails */}
      <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-900 dark:text-white">More Useful Guides</h2>
          <a
            href="/guides"
            onClick={e => handleLink(e, '/guides')}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
          >
            <span>View All Guides</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {moreGuides.map(g => {
            const en = getGuideEnrichment(g.slug);
            return (
              <a
                key={g.slug}
                href={`/guides/${g.slug}`}
                onClick={e => handleLink(e, `/guides/${g.slug}`)}
                className="group overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 transition-colors"
              >
                {en && (
                  <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={en.featuredImage.src}
                      alt={en.featuredImage.alt}
                      width={1200}
                      height={675}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-3.5 space-y-1">
                  <div className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">{g.category}</div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white leading-snug group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                    {language === 'hi' ? g.titleHi : g.title}
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>
    </article>
  );
};

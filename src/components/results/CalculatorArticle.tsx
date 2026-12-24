import React, { useMemo } from 'react';
import { CalculatorItem } from '../../types/calculator';
import { CalculatorGuide } from '../../registry/calculatorGuides';
import { getCalculatorArticleMedia } from '../../registry/calculatorArticleMedia';
import { getGuideEnrichment } from '../../registry/guideVisuals';
import { useRouter } from '../../router/RouterContext';
import { BookOpen, Calculator, Lightbulb, AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react';

interface CalculatorArticleProps {
  calculator: CalculatorItem;
  categoryName: string;
  h2Heading: string;
  seoOverview: string;
  guide: CalculatorGuide;
  liveFormula?: string;
  liveFormulaNote?: string;
}

export const CalculatorArticle: React.FC<CalculatorArticleProps> = ({
  calculator,
  categoryName,
  h2Heading,
  seoOverview,
  guide,
  liveFormula,
  liveFormulaNote,
}) => {
  const { navigate } = useRouter();
  const media = useMemo(() => getCalculatorArticleMedia(calculator), [calculator]);
  const fullGuideThumb = useMemo(
    () => getGuideEnrichment(media.guideSlug)?.featuredImage,
    [media.guideSlug]
  );

  const handleGuideLink = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(`/guides/${media.guideSlug}`);
  };

  return (
    <article className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="p-6 sm:p-8 lg:p-10 space-y-10 max-w-4xl mx-auto">
        {/* Editorial Article Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5 font-bold text-indigo-600 dark:text-indigo-400">
              <BookOpen className="w-3.5 h-3.5" />
              Complete Article Guide
            </span>
            <span aria-hidden="true">·</span>
            <span>{categoryName}</span>
            <span aria-hidden="true">·</span>
            <span>{media.readTime}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
            {h2Heading}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {seoOverview}
          </p>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {media.introNote}
          </p>

          {/* Featured Hero Photo */}
          <figure className="pt-2 space-y-2">
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 aspect-[16/9]">
              <img
                src={media.heroPhoto.src}
                alt={media.heroPhoto.alt}
                width={1200}
                height={675}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              {media.heroPhoto.caption}
            </figcaption>
          </figure>
        </header>

        {/* Section 1: Formula & Key Concept */}
        <section className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 pt-6">
            <Calculator className="w-4 h-4" />
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              Formula Behind the {calculator.name}
            </h3>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Every result shown above is computed instantaneously inside your browser using the standard formula below—no guesswork and no server delay.
          </p>
          <div className="font-mono text-xs sm:text-sm font-bold bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-indigo-700 dark:text-indigo-300 overflow-x-auto leading-relaxed">
            {liveFormula || guide.formula}
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {liveFormulaNote || guide.formulaNote}
          </p>
        </section>

        {/* Section 2: Exam-Style Worked Example */}
        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <Lightbulb className="w-4 h-4" />
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              Solved Example: {guide.exampleTitle}
            </h3>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong className="text-slate-900 dark:text-white">Given Inputs: </strong>
            {guide.exampleInputs}
          </p>

          <ol className="space-y-3 pt-1">
            {guide.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>

          <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900/60 px-5 py-4 text-sm sm:text-base font-extrabold text-emerald-900 dark:text-emerald-200">
            Verified Answer: {guide.exampleResult}
          </div>
        </section>

        {/* Section 3: Inline Photo + Step-by-Step How to Use */}
        <section className="pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <figure className="md:col-span-6 space-y-2">
              <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 aspect-[16/9]">
                <img
                  src={media.inlinePhoto.src}
                  alt={media.inlinePhoto.alt}
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {media.inlinePhoto.caption}
              </figcaption>
            </figure>

            <div className="md:col-span-6 space-y-3">
              <h3 className="text-xl font-black text-slate-900 dark:text-white">
                How to Use This Calculator
              </h3>
              <ol className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-decimal list-inside">
                {guide.howToUse.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Section 4: Practical Tip & Common Mistake */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Practical Tip
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {media.practicalTip}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
              <AlertTriangle className="w-4 h-4" />
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Common Mistake to Avoid
              </h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {media.commonMistake}
            </p>
          </div>
        </section>

        {/* Recommended Full In-Depth Guide */}
        <section className="pt-6 border-t border-slate-200 dark:border-slate-800">
          <a
            href={`/guides/${media.guideSlug}`}
            onClick={handleGuideLink}
            className="group flex flex-col sm:flex-row items-stretch gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 hover:border-indigo-400 transition-colors"
          >
            {fullGuideThumb && (
              <div className="sm:w-44 shrink-0 overflow-hidden rounded-xl aspect-[16/9] bg-slate-200 dark:bg-slate-800">
                <img
                  src={fullGuideThumb.src}
                  alt={fullGuideThumb.alt}
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="flex flex-col justify-center gap-1 flex-1 min-w-0">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Read the Full Illustrated Guide
              </span>
              <span className="text-base font-black text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {media.guideTitle}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400 pt-0.5">
                <span>Tables, charts, formulas &amp; FAQs</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </a>
        </section>
      </div>
    </article>
  );
};

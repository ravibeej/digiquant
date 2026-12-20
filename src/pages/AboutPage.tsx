import React from 'react';
import { LegalLayout } from '../components/legal/LegalLayout';
import { SEOHead } from '../components/seo/SEOHead';
import { useRouter } from '../router/RouterContext';
import { 
  Cpu, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Zap, 
  Sparkles, 
  Lock, 
  FileCheck2, 
  ArrowRight, 
  Calculator,
  IndianRupee,
  Layers,
  HeartHandshake,
  Globe2,
  FileSpreadsheet,
  Mail
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { navigate } = useRouter();

  return (
    <LegalLayout
      currentTab="about"
      title="About DigiQuant"
      subtitle="India's fast, privacy-first computational suite. 99 free calculators engineered for finance, investments, math, health, conversions, business, real estate, and statistics."
      effectiveDate="Updated December 2026"
    >
      <SEOHead
        title="About Us - DigiQuant Calculator Platform"
        description="Learn about DigiQuant (digiquant.in): 99 free high-precision online calculators with 100% client-side privacy, transparent formulas, and instant INR/global results."
        canonicalPath="/about"
      />

      {/* Mission Statement Hero */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider border border-indigo-200 dark:border-indigo-800">
          <Sparkles className="w-3.5 h-3.5" />
          Our Mission & Manifesto
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Democratizing Institutional-Grade Mathematical Rigor for Every Citizen & Enterprise
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          DigiQuant was founded with a singular, uncompromising purpose: to replace clunky, ad-saturated, privacy-invasive web calculators with an <strong>institutional-grade, lightning-fast, and mathematically verifiable computation platform</strong>. 
          Whether an individual in Delhi is computing their home loan EMI, a Chartered Accountant in Mumbai is evaluating GST input tax credit, or a student in Bengaluru is modeling compound growth or physics vectors, DigiQuant delivers absolute numerical certainty in sub-milliseconds.
        </p>
      </section>

      {/* Key Numbers Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-2">
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-center">
          <div className="text-2xl sm:text-3xl font-black text-indigo-600 dark:text-indigo-400">99</div>
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mt-1">Free Calculators</div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-center">
          <div className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">100%</div>
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mt-1">Client-Side Privacy</div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-center">
          <div className="text-2xl sm:text-3xl font-black text-amber-600 dark:text-amber-400">0.0 ms</div>
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mt-1">Server Data Ingestion</div>
        </div>
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-center">
          <div className="text-2xl sm:text-3xl font-black text-rose-600 dark:text-rose-400">₹ Lakh / Cr</div>
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mt-1">Indian System Native</div>
        </div>
      </div>

      {/* The 5 Foundational Pillars */}
      <section className="space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          <Award className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          The Five Architectural Pillars of DigiQuant
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pillar 1 */}
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 space-y-3 hover:border-indigo-400 dark:hover:border-indigo-600 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              1. AST Recursive Engine & Sandboxing
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Every mathematical expression, algebraic conversion, and statistical equation is evaluated through a custom Abstract Syntax Tree (AST) parser. We strictly prohibit unsafe JavaScript <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-mono text-xs">eval()</code> or dynamic Function constructors, rendering our calculation sandbox completely immune to script injection and memory tampering.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 space-y-3 hover:border-emerald-400 dark:hover:border-emerald-600 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              2. 100% Client-Side Privacy Guarantee
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Your sensitive financial records, salaries, loan schedules, medical indicators (BMI, blood sugar, calories), and commercial margins never touch our or any third-party servers. All computations take place inside your browser’s volatile memory (RAM) and disappear the moment you close the tab.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 space-y-3 hover:border-amber-400 dark:hover:border-amber-600 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-slate-800 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <IndianRupee className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              3. Indian Statutory & Financial Standards
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Unlike generic foreign calculators, DigiQuant is calibrated for Indian and global users alike. It natively supports standard reducing-balance EMI formulas, GST brackets (0%, 5%, 12%, 18%, 28%), salary &amp; savings projections, and Indian numbering formats (Lakhs &amp; Crores).
            </p>
          </div>

          {/* Pillar 4 */}
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 space-y-3 hover:border-purple-400 dark:hover:border-purple-600 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-slate-800 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              4. Institutional Verification & Peer Review
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Every formula in DigiQuant undergoes a multi-point verification protocol comparing results against standard financial schedules, scientific reference databases (NIST, CODATA), and banking amortization tables. Every calculator provides full formula transparency so users can inspect the underlying mathematics.
            </p>
          </div>
        </div>
      </section>

      {/* Engineering Rigor & Formula Verification Process */}
      <section className="space-y-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-6 sm:p-8 border border-slate-200 dark:border-slate-800">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <FileCheck2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Mathematical Verification & Editorial Process
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          How do we ensure that every calculation on DigiQuant is 100% dependable for real-world legal, financial, and educational decisions?
        </p>

        <div className="space-y-3 pt-2">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <strong>Regular Formula &amp; Rate Maintenance:</strong> We periodically review calculation formulas, standard GST slabs, and reference exchange rates to keep estimates accurate and practical for everyday planning.
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <strong>IEEE 754 Floating-Point Precision Protection:</strong> High-precision banking math requires handling binary floating-point rounding quirks (e.g., preventing 0.1 + 0.2 = 0.30000000000000004 issues) with exact decimal rounding strategies.
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <strong>Auditable Formulas & Step-by-Step Proofs:</strong> We never hide behind a "black-box" algorithm. Every calculator features an expandable formula panel detailing the exact variables, constants, and standard operating procedures.
            </div>
          </div>
        </div>
      </section>

      {/* Categories We Cover */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Calculator className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Breadth of Computational Engines
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          From everyday personal planning to advanced business and statistical analysis, DigiQuant organizes its 99 calculators across 10 specialized categories:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {[
            'Mathematics',
            'Finance & Loans',
            'Investments & Wealth',
            'Health & Fitness',
            'Unit & Currency Conversion',
            'Date & Time',
            'Everyday Life',
            'Business & Pricing',
            'Real Estate',
            'Statistics & Probability'
          ].map((cat, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 text-center flex items-center justify-center">
              {cat}
            </div>
          ))}
        </div>
      </section>

      {/* Professional Engineering & Architecture Leadership Section */}
      <section className="p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 dark:from-slate-900 dark:via-slate-900/80 dark:to-indigo-950/20 space-y-4 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 text-white flex items-center justify-center font-black text-xl shadow-md">
              <Cpu className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold uppercase tracking-wider mb-1">
                Profession & Engineering Discipline
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">
                Software Architect & Quantitative Systems Engineering
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Precision Computational Modeling, Mathematical Algorithms & Financial Systems Architecture
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="mailto:digiqquant@gmail.com"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors shadow-xs"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>digiqquant@gmail.com</span>
            </a>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-100 dark:border-slate-800">
          Engineered, architected, and maintained by a dedicated practice of <strong>Professional Software Architects, Quantitative Engineers, and Applied Mathematics Researchers</strong>. Built with a unified mission to deliver institutional-grade computational accuracy, zero-telemetry client privacy, and sub-millisecond execution for India and global users.
        </p>
      </section>

      {/* Responsible Disclosure & Transparency */}
      <section className="p-6 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/50 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-indigo-950 dark:text-indigo-200">
            Have Feedback, a Formula Request, or Found a Mathematical Discrepancy?
          </h3>
          <p className="text-xs text-indigo-700 dark:text-indigo-400">
            Our mathematical review board welcomes peer reviews and user inquiries. We maintain a zero-tolerance policy for inaccuracies.
          </p>
        </div>
        <button
          onClick={() => navigate('/compliance')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors whitespace-nowrap"
        >
          <span>View Compliance Framework</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>
    </LegalLayout>
  );
};

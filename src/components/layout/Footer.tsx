import React from 'react';
import { useRouter } from '../../router/RouterContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { Calculator, ShieldCheck, Heart, ArrowUpRight, Cpu } from 'lucide-react';
import { CATEGORIES } from '../../registry/categories';

export const Footer: React.FC = () => {
  const { navigate } = useRouter();
  const { t, language } = useLanguage();

  return (
    <footer id="main-footer" className="w-full border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 py-12 px-4 sm:px-6 lg:px-8 mt-20 no-print">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Col 1: Brand info */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
              <Calculator className="w-4 h-4" />
            </div>
            <span className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
              DigiQuant
            </span>
          </div>
          <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {t('footer.description')}
          </p>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>100% Client-Side Privacy Guaranteed</span>
          </div>
        </div>

        {/* Col 2: Top Categories */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 mb-3">
            {t('nav.categories')}
          </h4>
          <ul className="space-y-2 text-xs font-medium">
            {CATEGORIES.slice(0, 6).map(cat => (
              <li key={cat.id}>
                <button
                  onClick={() => navigate(`/categories/${cat.id}`)}
                  className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  {language === 'hi' ? cat.nameHi : cat.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Popular Calculators */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 mb-3">
            Popular Calculators
          </h4>
          <ul className="space-y-2 text-xs font-medium">
            <li>
              <a href="/calculators/emi-calculator" onClick={e => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); navigate('/calculators/emi-calculator'); } }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                EMI Calculator (All Loans)
              </a>
            </li>
            <li>
              <a href="/calculators/car-emi-calculator" onClick={e => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); navigate('/calculators/car-emi-calculator'); } }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Car Loan EMI Calculator
              </a>
            </li>
            <li>
              <a href="/calculators/bike-emi-calculator" onClick={e => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); navigate('/calculators/bike-emi-calculator'); } }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Bike &amp; 2-Wheeler EMI
              </a>
            </li>
            <li>
              <a href="/calculators/home-loan-emi-calculator" onClick={e => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); navigate('/calculators/home-loan-emi-calculator'); } }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Home Loan EMI Calculator
              </a>
            </li>
            <li>
              <a href="/calculators/personal-loan-emi-calculator" onClick={e => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); navigate('/calculators/personal-loan-emi-calculator'); } }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Personal Loan EMI
              </a>
            </li>
            <li>
              <a href="/calculators/tractor-emi-calculator" onClick={e => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); navigate('/calculators/tractor-emi-calculator'); } }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Tractor &amp; Vehicle EMI
              </a>
            </li>
            <li>
              <a href="/calculators/sip-calculator" onClick={e => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); navigate('/calculators/sip-calculator'); } }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                SIP Calculator
              </a>
            </li>
            <li>
              <a href="/calculators/gst-calculator" onClick={e => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); navigate('/calculators/gst-calculator'); } }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                GST Calculator
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Legal & Info */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100 mb-3">
            {t('footer.legal')}
          </h4>
          <ul className="space-y-2 text-xs font-medium">
            <li>
              <a
                href="/guides"
                onClick={e => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/guides');
                  }
                }}
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                {language === 'hi' ? 'गाइड्स (20 लेख)' : 'Guides (20 Articles)'}
              </a>
            </li>
            <li>
              <button onClick={() => navigate('/about')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                {t('nav.about')}
              </button>
            </li>
            <li>
              <a
                href="/contact"
                onClick={e => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/contact');
                  }
                }}
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                {t('nav.contact')}
              </a>
            </li>
            <li>
              <button onClick={() => navigate('/privacy')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                {t('footer.privacy')}
              </button>
            </li>
            <li>
              <button onClick={() => navigate('/terms')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                {t('footer.terms')}
              </button>
            </li>
            <li>
              <button onClick={() => navigate('/disclaimer')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                {t('footer.disclaimer')}
              </button>
            </li>
            <li>
              <button onClick={() => navigate('/compliance')} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Compliance Framework
              </button>
            </li>
            <li>
              <a
                href="/sitemap"
                onClick={e => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/sitemap');
                  }
                }}
                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                HTML Sitemap
              </a>
            </li>
            <li>
              <a
                href="/sitemap.xml"
                className="inline-flex items-center gap-1 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <span>XML Sitemap</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-100 dark:border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <span>© {new Date().getFullYear()} DigiQuant. {t('footer.all_rights')}</span>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
          <span className="text-slate-400">No. 1 High-Precision Calculator Platform</span>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">•</span>
          <a
            href="/sitemap"
            onClick={e => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                navigate('/sitemap');
              }
            }}
            className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Sitemap (142 Pages)
          </a>
        </div>

        {/* Founder & Creator Attribution Card */}
        <div className="flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-indigo-400 dark:hover:border-indigo-600 transition-all group max-w-full">
          <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-500 text-white flex items-center justify-center text-[10px] font-black shadow-xs group-hover:scale-105 transition-transform flex-shrink-0">
            <Cpu className="w-3 h-3 text-white" />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs text-center">
            <span className="font-bold text-slate-900 dark:text-white tracking-wide group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              Dipesh Kushwaha
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500 dark:text-slate-400">Founder &amp; Developer</span>
            <span className="text-indigo-600 dark:text-indigo-400 text-[10px] bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 px-1.5 py-0.5 rounded-full font-bold">
              Creator of DigiQuant
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

import React from 'react';
import { useRouter } from '../router/RouterContext';
import { useLanguage } from '../i18n/LanguageContext';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SEOHead } from '../components/seo/SEOHead';
import {
  TrendingUp,
  Scale,
  Home,
  RefreshCw,
  Zap,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';

export const CalculatorComparisonHubPage: React.FC = () => {
  const { navigate } = useRouter();
  const { language, t } = useLanguage();

  const comparisonModules = [
    {
      id: 'cagr-vs-xirr',
      title: 'CAGR vs XIRR Return Modeling',
      titleHi: 'सीएजीआर बनाम एक्सआईआरआर तुलना',
      description: 'Understand the fundamental mathematical differences between lump-sum point-to-point compound growth (CAGR) and cash-flow weighted irregular returns (XIRR).',
      descriptionHi: 'बिंदु-से-बिंदु एकमुश्त वृद्धि (CAGR) और नकदी-प्रवाह आधारित वार्षिक रिटर्न (XIRR) के बीच सटीक अंतर समझें।',
      route: '/compare/cagr-vs-xirr',
      icon: TrendingUp,
      badge: 'Investment Analysis',
    },
    {
      id: 'rent-vs-buy',
      title: 'Rent vs Buy Property Decision',
      titleHi: 'किराया बनाम खरीद (Rent vs Buy)',
      description: 'Comprehensive wealth simulation comparing total real estate homeownership equity vs renting and investing the down payment into index equity funds.',
      descriptionHi: 'मकान खरीदने और किराए पर रहकर पैसे शेयर बाजार में निवेश करने के बीच 20 वर्षीय शुद्ध संपत्ति तुलना।',
      route: '/calculators/rent-vs-buy-calculator',
      icon: Home,
      badge: 'Real Estate Strategy',
    },
    {
      id: 'loan-refinance-evaluator',
      title: 'Loan Refinance & Balance Transfer ROI',
      titleHi: 'लोन ट्रांसफर और ब्याज बचत',
      description: 'Calculate if switching to a lower interest rate loan saves money after factoring processing fees and tenure adjustments.',
      descriptionHi: 'प्रोसेसिंग शुल्क और अवधि के बाद लोन रीफाइनेंस करने पर होने वाली वास्तविक शुद्ध बचत।',
      route: '/calculators/refinance-calculator',
      icon: RefreshCw,
      badge: 'Debt Optimization',
    },
    {
      id: 'sip-vs-lumpsum',
      title: 'SIP vs Lumpsum Mutual Fund Returns',
      titleHi: 'एसआईपी बनाम एकमुश्त निवेश',
      description: 'Compare dollar-cost averaging disciplined SIP investing against one-time lump-sum capital deployment.',
      descriptionHi: 'नियमित मासिक निवेश (SIP) और एक बार में किए गए एकमुश्त निवेश के रिटर्न की तुलना।',
      route: '/calculators/sip-calculator',
      icon: Scale,
      badge: 'Portfolio Strategy',
    },
  ];

  return (
    <div className="space-y-8">
      <SEOHead
        title="Calculator Comparison Hub & Strategy Models | DigiQuant"
        description="Side-by-side financial decision models: CAGR vs XIRR, Rent vs Buy, Loan Refinancing ROI, and SIP vs Lumpsum."
        canonicalPath="/compare"
      />
      <Breadcrumbs items={[{ label: t('nav.comparison') }]} />

      <div className="max-w-3xl">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">
          {t('nav.comparison')} & Strategy Models
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
          Sophisticated financial decision models designed to compare competing economic strategies, financing options, and investment return methodologies side-by-side.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {comparisonModules.map(mod => {
          const Icon = mod.icon;
          return (
            <div
              key={mod.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between hover:border-indigo-500/50 transition-colors shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    {mod.badge}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
                  {language === 'hi' ? mod.titleHi : mod.title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                  {language === 'hi' ? mod.descriptionHi : mod.description}
                </p>
              </div>

              <button
                onClick={() => navigate(mod.route)}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-indigo-600 hover:text-white transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Launch Interactive Model</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

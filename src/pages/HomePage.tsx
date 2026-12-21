import React, { useState } from 'react';
import { useRouter } from '../router/RouterContext';
import { useLanguage } from '../i18n/LanguageContext';
import { SearchBar } from '../components/search/SearchBar';
import { CATEGORIES } from '../registry/categories';
import { getPopularCalculators, getFeaturedCalculators } from '../registry/searchIndex';
import { DynamicIcon } from '../components/ui/DynamicIcon';
import { FavoritesService } from '../services/favoritesService';
import { HistoryService } from '../services/historyService';
import { getCalculatorById } from '../registry/searchIndex';
import { SEOHead } from '../components/seo/SEOHead';
import { StructuredData } from '../components/seo/StructuredData';
import {
  TrendingUp,
  ShieldCheck,
  Zap,
  ArrowRight,
  Bookmark,
  History,
  Sparkles,
  Award,
  Crown,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  Star,
  IndianRupee,
  Cpu,
  Lock,
  Layers
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { navigate, setSearchQuery } = useRouter();
  const { t, language } = useLanguage();
  const popular = getPopularCalculators();
  const featured = getFeaturedCalculators();

  const [favIds, setFavIds] = useState<string[]>(() => FavoritesService.getFavorites());
  const [recentIds, setRecentIds] = useState<string[]>(() => HistoryService.getRecentlyUsed());
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  React.useEffect(() => {
    const handleFavUpdate = () => setFavIds(FavoritesService.getFavorites());
    const handleRecentUpdate = () => setRecentIds(HistoryService.getRecentlyUsed());

    window.addEventListener('calculix_favorites_updated', handleFavUpdate);
    window.addEventListener('calculix_recent_updated', handleRecentUpdate);

    return () => {
      window.removeEventListener('calculix_favorites_updated', handleFavUpdate);
      window.removeEventListener('calculix_recent_updated', handleRecentUpdate);
    };
  }, []);

  const favCalculators = favIds.map(id => getCalculatorById(id)).filter(Boolean);
  const recentCalculators = recentIds.map(id => getCalculatorById(id)).filter(Boolean);

  const quickSearchTags = [
    { label: 'Car Loan EMI', query: 'car emi', route: '/calculators/car-emi-calculator' },
    { label: 'Bike / 2W EMI', query: 'bike emi', route: '/calculators/bike-emi-calculator' },
    { label: 'Home Loan EMI', query: 'home loan emi', route: '/calculators/home-loan-emi-calculator' },
    { label: 'Personal Loan EMI', query: 'personal loan emi', route: '/calculators/personal-loan-emi-calculator' },
    { label: 'Tractor EMI', query: 'tractor emi', route: '/calculators/tractor-emi-calculator' },
    { label: 'GST Calculator', query: 'gst', route: '/calculators/gst-calculator' },
    { label: 'EMI Calculator', query: 'emi', route: '/calculators/emi-calculator' },
    { label: 'SIP Calculator', query: 'sip', route: '/calculators/sip-calculator' },
    { label: 'Age Calculator', query: 'age', route: '/calculators/age-calculator' },
    { label: 'Currency Converter', query: 'currency', route: '/calculators/currency-converter' },
    { label: 'BMI Calculator', query: 'bmi', route: '/calculators/bmi-calculator' },
    { label: 'Percentage Calculator', query: 'percentage', route: '/calculators/percentage-calculator' },
  ];

  const faqs = [
    {
      q: 'Which is the No. 1 calculator website in India?',
      qHi: 'भारत की नंबर 1 कैलकुलेटर वेबसाइट कौन सी है?',
      a: 'DigiQuant is built as India’s fast, free all-in-one online calculator platform. It provides 99 high-precision calculation engines across Car Loan EMI, Bike/Two-Wheeler EMI, Home Loan EMI, Personal Loan EMI, Tractor EMI, GST, SIP, FD, Age, BMI, Currency Converter, and Scientific Math, with 100% client-side privacy and Indian Rupee (₹ Lakhs & Crores) formatting.',
      aHi: 'डिजिक्वांट (DigiQuant) भारत की तेज़ व फ्री ऑल-इन-वन ऑनलाइन कैलकुलेटर वेबसाइट है। इसमें 99 सटीक कैलकुलेटर शामिल हैं जैसे कार EMI, बाइक/2-व्हीलर EMI, होम लोन EMI, पर्सनल लोन EMI, ट्रैक्टर EMI, GST, SIP, FD, Age, BMI, मुद्रा परिवर्तक और वैज्ञानिक गणित।'
    },
    {
      q: 'Are all calculators on DigiQuant 100% free?',
      qHi: 'क्या डिजिक्वांट के सभी कैलकुलेटर 100% फ्री हैं?',
      a: 'Yes, 100% free and open access. You do not need to register an account, enter a mobile number, or install software. All 99 tools run instantly in your browser with zero subscription fees.',
      aHi: 'हाँ, यह पूरी तरह से मुफ्त है। आपको कोई खाता बनाने या मोबाइल नंबर दर्ज करने की आवश्यकता नहीं है। सभी 99 टूल्स आपके ब्राउज़र में तुरंत काम करते हैं।'
    },
    {
      q: 'Can I calculate Bike, Car, Home, Personal & Tractor EMI with Flat Rate?',
      qHi: 'क्या यहाँ बाइक, कार, होम, पर्सनल और ट्रैक्टर EMI (फ्लैट व रिड्यूसिंग रेट) निकाल सकते हैं?',
      a: 'Yes! DigiQuant includes dedicated calculators for Car Loan, Bike & Two-Wheeler, Home Loan, Personal Loan, and Tractor/Commercial Vehicles. Switch between Bank Reducing Balance and Showroom Flat Rate anytime to see your exact monthly EMI and true effective annual interest rate.',
      aHi: 'हाँ! DigiQuant में कार लोन, बाइक व टू-व्हीलर, होम लोन, पर्सनल लोन और ट्रैक्टर/कमर्शियल वाहन के लिए अलग-अलग EMI कैलकुलेटर हैं। बैंक रिड्यूसिंग और शोरूम फ्लैट रेट दोनों में सटीक किस्त और असली ब्याज दर तुरंत देखें।'
    },
    {
      q: 'Is my personal, salary, or loan data saved on your servers?',
      qHi: 'क्या मेरा वेतन, ऋण या स्वास्थ्य डेटा किसी सर्वर पर स्टोर होता है?',
      a: 'Never. DigiQuant is built on a 100% Client-Side Privacy Architecture. All numbers and math equations execute in your local device RAM and disappear when you close your browser tab. We do not track, log, or sell any personal or financial inputs.',
      aHi: 'बिल्कुल नहीं। आपकी सभी वित्तीय और व्यक्तिगत गणनाएं केवल आपके फोन या कंप्यूटर के ब्राउज़र में होती हैं। कोई भी डेटा सर्वर पर कभी नहीं भेजा जाता।'
    },
    {
      q: 'Can I search with typos like "calulater", "motercycle emi", or "calci"?',
      qHi: 'क्या मैं "calulater", "motercycle emi" या "calci" जैसी स्पेलिंग से भी खोज सकता हूँ?',
      a: 'Yes! DigiQuant features an intelligent fuzzy search engine that automatically recognizes common misspellings (including "calulater", "calculater", "motercycle emi", "calci") and guides you straight to the exact calculator you need in milliseconds.',
      aHi: 'हाँ! हमारी सर्च प्रणाली में स्मार्ट ऑटो-करेक्शन है, जिससे "calulater", "motercycle emi", या "gst cal" सर्च करने पर भी सही कैलकुलेटर तुरंत मिल जाता है।'
    }
  ];

  return (
    <div className="space-y-16">
      {/* Search Engine Optimization Meta Tags */}
      <SEOHead
        title="DigiQuant – 99 Free Online Calculators | Finance, EMI, GST & More"
        description="Use 99 free online calculators on DigiQuant. Calculate loan EMI, GST, SIP returns, investments, mathematics, health, unit conversions and more."
        canonicalPath="/"
        keywords={[
          'free online calculators',
          'online calculator',
          'gst calculator',
          'emi calculator',
          'car emi calculator',
          'bike emi calculator',
          'motorcycle emi calculator',
          'home loan emi calculator',
          'personal loan emi calculator',
          'tractor emi calculator',
          'sip calculator',
          'age calculator',
          'currency converter',
          'bmi calculator',
          'percentage calculator',
          'all in one calculator'
        ]}
      />

      {/* Schema.org Rich JSON-LD Data */}
      <StructuredData
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': 'https://digiquant.in/#organization',
              name: 'DigiQuant',
              url: 'https://digiquant.in/',
              logo: {
                '@type': 'ImageObject',
                url: 'https://digiquant.in/icon-512.png',
                width: 512,
                height: 512
              },
              email: 'digiqquant@gmail.com'
            },
            {
              '@type': 'WebSite',
              '@id': 'https://digiquant.in/#website',
              url: 'https://digiquant.in/',
              name: 'DigiQuant',
              publisher: { '@id': 'https://digiquant.in/#organization' },
              description: 'Use 99 free online calculators on DigiQuant. Calculate loan EMI, GST, SIP returns, investments, mathematics, health, unit conversions and more.',
              inLanguage: ['en-IN', 'hi-IN'],
              potentialAction: {
                '@type': 'SearchAction',
                target: {
                  '@type': 'EntryPoint',
                  urlTemplate: 'https://digiquant.in/?q={search_term_string}'
                },
                'query-input': 'required name=search_term_string'
              }
            },
            {
              '@type': 'WebPage',
              '@id': 'https://digiquant.in/#webpage',
              url: 'https://digiquant.in/',
              name: 'DigiQuant – 99 Free Online Calculators | Finance, EMI, GST & More',
              description: 'Use 99 free online calculators on DigiQuant. Calculate loan EMI, GST, SIP returns, investments, mathematics, health, unit conversions and more.',
              isPartOf: { '@id': 'https://digiquant.in/#website' },
              about: { '@id': 'https://digiquant.in/#organization' },
              inLanguage: ['en-IN', 'hi-IN'],
              primaryImageOfPage: {
                '@type': 'ImageObject',
                url: 'https://digiquant.in/og-image.png',
                width: 1200,
                height: 630
              }
            },
            {
              '@type': 'WebApplication',
              '@id': 'https://digiquant.in/#webapp',
              name: 'DigiQuant',
              url: 'https://digiquant.in/',
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'All',
              publisher: { '@id': 'https://digiquant.in/#organization' },
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'INR'
              }
            },
            {
              '@type': 'FAQPage',
              mainEntity: faqs.map(f => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: f.a
                }
              }))
            }
          ]
        }}
      />

      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto space-y-6 pt-6">
        {/* Top Gold #1 Ranking Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 via-indigo-500/10 to-amber-500/10 dark:from-amber-400/20 dark:to-indigo-400/20 border border-amber-300 dark:border-amber-600/50 text-amber-900 dark:text-amber-200 text-xs sm:text-sm font-black tracking-wide shadow-sm">
          <Crown className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span>No. 1 Calculator Website • भारत की नंबर 1 कैलकुलेटर वेबसाइट</span>
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          {language === 'hi' ? (
            <>
              भारत की <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">नंबर 1 कैलकुलेटर वेबसाइट</span>
            </>
          ) : (
            <>
              India’s <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400">#1 Free Calculator</span> Website
            </>
          )}
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
          {language === 'hi'
            ? 'कार EMI, बाइक/2-व्हीलर EMI, होम लोन, पर्सनल लोन, ट्रैक्टर EMI, GST, SIP, Age, BMI और Currency के लिए 99 सुपरफास्ट व 100% सटीक टूल्स।'
            : '99 specialized, high-accuracy calculation engines for Car, Bike, Home, Personal & Tractor EMI, GST, SIP, Math, Health & everyday planning. 100% Free, Private & Instant.'}
        </p>

        {/* Big Search Input */}
        <div className="max-w-2xl mx-auto pt-2">
          <SearchBar />
        </div>

        {/* Quick Search Tag Chips for Top Ranking Search Queries */}
        <div className="max-w-3xl mx-auto pt-2">
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-xs">
            <span className="text-slate-400 dark:text-slate-500 font-semibold mr-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-indigo-500" />
              Trending:
            </span>
            {quickSearchTags.map(tag => (
              <button
                key={tag.label}
                onClick={() => navigate(tag.route)}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-500 dark:hover:border-indigo-400 hover:text-indigo-600 dark:hover:text-indigo-400 text-[11px] font-medium transition-all shadow-2xs"
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        {/* Quick stat badges */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 max-w-3xl mx-auto">
          <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-center shadow-xs">
            <div className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">99 Tools</div>
            <div className="text-[11px] text-slate-500 font-semibold">Every Calculator Included</div>
          </div>
          <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-center shadow-xs">
            <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">10 Domains</div>
            <div className="text-[11px] text-slate-500 font-semibold">{t('home.stats.categories')}</div>
          </div>
          <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-center shadow-xs">
            <div className="text-xl font-extrabold text-blue-600 dark:text-blue-400">0.0 ms</div>
            <div className="text-[11px] text-slate-500 font-semibold">Instant In-Memory Speed</div>
          </div>
          <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-center shadow-xs">
            <div className="text-xl font-extrabold text-violet-600 dark:text-violet-400">100% Private</div>
            <div className="text-[11px] text-slate-500 font-semibold">Zero Server Ingestion</div>
          </div>
        </div>
      </section>

      {/* User Saved Tools (Favorites & Recents) */}
      {(favCalculators.length > 0 || recentCalculators.length > 0) && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-amber-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Your Quick Access & Favorites
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {favCalculators.map(c => (
              <button
                key={c!.id}
                onClick={() => navigate(c!.route)}
                className="flex items-center gap-3 p-3.5 rounded-xl border border-amber-200 dark:border-amber-900/40 bg-amber-50/40 dark:bg-amber-950/20 text-left hover:border-amber-400 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-600 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <DynamicIcon name={c!.icon} className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block truncate">
                    {language === 'hi' ? c!.nameHi : c!.name}
                  </span>
                  <span className="text-[10px] text-amber-700 dark:text-amber-400 font-medium">Favorite</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Category Explorer Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              {t('home.categories_title')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              10 specialized mathematical, financial, and scientific domains
            </p>
          </div>
          <button
            onClick={() => navigate('/categories')}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => navigate(`/categories/${cat.id}`)}
              className="flex flex-col text-left p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-500/60 dark:hover:border-indigo-500/60 hover:shadow-md transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <DynamicIcon name={cat.icon} className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
                {language === 'hi' ? cat.nameHi : cat.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {language === 'hi' ? cat.descriptionHi : cat.description}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Featured & Popular Calculators */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-slate-100">
              {t('home.popular_title')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              India's most visited and searched calculation engines
            </p>
          </div>
          <button
            onClick={() => navigate('/calculators')}
            className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 hover:underline"
          >
            <span>{t('action.explore_all')} (99 Tools)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {popular.map(calc => (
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
      </section>

      {/* WHY DigiQuant IS #1 TRUST SECTION */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-6 sm:p-10 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
            <Award className="w-4 h-4" />
            <span>Why DigiQuant is Ranked #1</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Built Different. Engineered for Absolute Precision.
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Why millions of users, CAs, investors, and students choose DigiQuant as their primary calculation home.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-slate-700 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
              <IndianRupee className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Indian Financial Native
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Native support for Lakhs (₹1,00,000) & Crores (₹1,00,00,000), RBI reducing balance loan formulas, Union Budget FY 2025-26 tax slabs, and real-time live currency exchange.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Zero-Data Logging Privacy
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Your salaries, loan numbers, tax entries, and health stats never touch any server. Computations execute 100% inside your local device RAM.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
              <Cpu className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              AST Sandboxed Math Engine
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Zero use of unsafe JavaScript eval(). Every algebraic equation and financial schedule runs through a verified mathematical parser with step-by-step proofs.
            </p>
          </div>
        </div>
      </section>

      {/* Comparison Hub Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-indigo-900 to-slate-900 text-white p-8 md:p-12 relative overflow-hidden shadow-xl">
        <div className="max-w-2xl space-y-4">
          <span className="px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-bold uppercase tracking-wider">
            Decision Frameworks
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Compare Financial Strategies Side-by-Side
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Run multi-scenario simulations: CAGR vs XIRR irregular returns, Rent vs Buy real estate comparisons, SIP vs Lumpsum, and Loan Refinancing ROI.
          </p>
          <div className="pt-2">
            <button
              onClick={() => navigate('/compare')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-900 font-bold text-sm shadow-md hover:bg-slate-100 transition-colors"
            >
              <span>Explore Comparison Hub</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* RICH FAQ SECTION FOR GOOGLE SEARCH & AI OVERVIEWS */}
      <section className="space-y-6 max-w-4xl mx-auto">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold">
            <HelpCircle className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Search & User Guidance</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Frequently Asked Questions (FAQs)
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Everything you need to know about India’s #1 free calculator website.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-2xs"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                >
                  <span>{language === 'hi' ? faq.qHi : faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? 'rotate-180 text-indigo-600 dark:text-indigo-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/40">
                    <p>{language === 'hi' ? faq.aHi : faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

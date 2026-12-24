import React from 'react';
import { useRouter } from '../../router/RouterContext';
import { Breadcrumbs } from '../layout/Breadcrumbs';
import { 
  ShieldCheck, 
  FileText, 
  Scale, 
  AlertTriangle, 
  Info, 
  Printer, 
  Share2, 
  CheckCircle2, 
  Lock, 
  Building2,
  Mail,
  ExternalLink
} from 'lucide-react';
import { useToast } from '../ui/ToastContext';

interface LegalLayoutProps {
  currentTab: 'about' | 'contact' | 'privacy' | 'terms' | 'disclaimer' | 'compliance';
  title: string;
  subtitle: string;
  effectiveDate?: string;
  version?: string;
  children: React.ReactNode;
}

export const LegalLayout: React.FC<LegalLayoutProps> = ({
  currentTab,
  title,
  subtitle,
  effectiveDate = 'December 2026',
  version = 'v2.7 (Live Release)',
  children,
}) => {
  const { navigate } = useRouter();
  const { showToast } = useToast();

  const tabs = [
    { id: 'about', label: 'About Us', path: '/about', icon: Info },
    { id: 'contact', label: 'Contact Us', path: '/contact', icon: Mail },
    { id: 'privacy', label: 'Privacy Policy', path: '/privacy', icon: Lock },
    { id: 'terms', label: 'Terms of Service', path: '/terms', icon: Scale },
    { id: 'disclaimer', label: 'Legal Disclaimer', path: '/disclaimer', icon: AlertTriangle },
    { id: 'compliance', label: 'Compliance & Standards', path: '/compliance', icon: ShieldCheck },
  ];

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${title} - DigiQuant`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Legal document link copied to clipboard');
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      <Breadcrumbs items={[{ label: 'Legal & Compliance', path: '/compliance' }, { label: title }]} />

      {/* Top Legal Header Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-10 shadow-xl">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Official Policy Document
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-slate-300 border border-white/10">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
              India DPDP 2023 &amp; GDPR Principles
            </span>
            <span className="text-xs text-slate-400 hidden sm:inline-block">
              {version}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
            {title}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {subtitle}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400 border-t border-white/10 mt-6">
            <div className="flex items-center gap-4">
              <span><strong>Effective Date:</strong> {effectiveDate}</span>
              <span className="hidden md:inline">•</span>
              <span className="hidden md:inline"><strong>Jurisdiction:</strong> Republic of India</span>
            </div>

            <div className="flex items-center gap-2 no-print">
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Document</span>
              </button>
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
                title="Share link"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="no-print border-b border-slate-200 dark:border-slate-800">
        <nav className="flex space-x-1 sm:space-x-3 overflow-x-auto pb-1" aria-label="Legal Tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => navigate(tab.path)}
                className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold whitespace-nowrap rounded-t-xl transition-all border-b-2 ${
                  isActive
                    ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/30'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Legal Content Container */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-10">
        {children}
      </div>

      {/* Statutory Trust & Grievance Redressal Footer */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-6 text-xs text-slate-600 dark:text-slate-400 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider">
              Legal, Privacy &amp; Support Contact
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
            <span>Platform: <strong>DigiQuant (digiquant.in)</strong> • Founder &amp; Developer: <strong>Dipesh Kushwaha</strong> (Financial Technology &amp; Quantitative Solutions)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <p className="font-semibold text-slate-800 dark:text-slate-200">Support &amp; Grievance Contact</p>
            <p>Privacy, Feedback &amp; Policy Inquiries</p>
            <a
              href="mailto:digiqquant@gmail.com"
              className="inline-flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
            >
              <Mail className="w-3.5 h-3.5" /> digiqquant@gmail.com
            </a>
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-slate-800 dark:text-slate-200">Statutory Frameworks</p>
            <p>Digital Personal Data Protection Act (DPDP), 2023</p>
            <p>Information Technology Act, 2000 (Sec 43A & 79)</p>
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-slate-800 dark:text-slate-200">Mathematical Verification</p>
            <p>RBI Reducing Balance Standard • IT Dept Slab Sched.</p>
            <p>SEBI Compounding Benchmark (CAGR / XIRR)</p>
          </div>
        </div>

        <p className="text-[11px] text-slate-500 dark:text-slate-500 pt-2 border-t border-slate-200 dark:border-slate-800">
          This documentation is an electronic record under the Information Technology Act, 2000 and the rules thereunder as applicable, and the amended provisions pertaining to electronic records in various statutes as amended by the Information Technology Act, 2000. This electronic record is generated by a computer system and does not require any physical or digital signatures.
        </p>
      </div>
    </div>
  );
};

import React from 'react';
import { LegalLayout } from '../components/legal/LegalLayout';
import { SEOHead } from '../components/seo/SEOHead';
import { useRouter } from '../router/RouterContext';
import { 
  ShieldCheck, 
  FileCheck2, 
  Lock, 
  Scale, 
  AlertTriangle, 
  Info, 
  CheckCircle2, 
  ArrowRight, 
  Building2, 
  Cpu, 
  HardDrive, 
  Mail, 
  Globe2,
  FileSpreadsheet
} from 'lucide-react';

export const CompliancePage: React.FC = () => {
  const { navigate } = useRouter();

  const complianceFrameworks = [
    {
      title: 'Digital Personal Data Protection Act (DPDP Act 2023)',
      authority: 'Ministry of Electronics and Information Technology (MeitY), Government of India',
      status: 'Fully Aligned (Zero Server-Side Storage Architecture)',
      description: 'DigiQuant operates as a zero-data-ingestion platform. We do not store, process, monetize, or transmit sensitive financial or health personal data.',
      badge: 'Statutory Act 2023'
    },
    {
      title: 'Information Technology Act, 2000 & SPDI Rules, 2011',
      authority: 'Sections 43A, 72A & 79, Republic of India',
      status: 'Full Safe Harbor & Exemption Compliance',
      description: 'Implements reasonable security practices, strict client sandboxing, and intermediary due diligence with a designated Grievance Officer.',
      badge: 'IT Act 2000'
    },
    {
      title: 'RBI Master Directions on Lending & Compounding Norms',
      authority: 'Reserve Bank of India (RBI)',
      status: 'Formula Calibration Verified',
      description: 'Lending, EMI, and amortization calculation models conform to reducing balance standards and transparent disclosure of interest compounding mechanics.',
      badge: 'Banking Standards'
    },
    {
      title: 'SEBI (Investment Advisers) Regulations, 2013 Disclosure',
      authority: 'Securities and Exchange Board of India (SEBI)',
      status: 'Non-Advisory Disclaimer Enforced',
      description: 'All investment wealth engines (SIP, Mutual Fund, CAGR, XIRR) operate strictly as educational simulation models without advisory claims.',
      badge: 'Investor Protection'
    },
    {
      title: 'Income Tax Act, 1961 & CGST Act, 2017 Updates',
      authority: 'Central Board of Direct Taxes (CBDT) & GST Council',
      status: 'FY 2025-26 Budget Slabs Integrated',
      description: 'Tax computation algorithms are synchronized with standard Finance Act provisions for both Old & New tax regimes.',
      badge: 'Fiscal Calibration'
    },
    {
      title: 'General Data Protection Regulation (GDPR - EU 2016/679)',
      authority: 'European Union Data Protection Board',
      status: 'Privacy by Design Validated',
      description: 'Client-side local execution with instant browser-controlled storage purging. Future optional analytics or ads will include clear disclosures.',
      badge: 'Global Privacy'
    }
  ];

  return (
    <LegalLayout
      currentTab="compliance"
      title="Legal & Compliance Framework"
      subtitle="DigiQuant's institutional governance, statutory alignment with Indian laws, data security architectures, and mathematical validation standards."
      effectiveDate="December 2026"
    >
      <SEOHead
        title="Legal & Compliance - Standards & Policies | DigiQuant"
        description="DigiQuant Legal & Compliance: Platform governance aligned with DPDP Act 2023 principles, IT Act 2000, RBI reducing balance norms, SEBI disclaimers, and GDPR privacy-by-design."
        canonicalPath="/compliance"
      />

      {/* Governance Statement */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-200 dark:border-emerald-800">
          <ShieldCheck className="w-3.5 h-3.5" />
          Statutory Trust & Regulatory Architecture
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Institutional Governance & Transparency Matrix
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          At DigiQuant, computational reliability is paired with uncompromising regulatory compliance. We operate in full adherence with Indian statutory enactments, global data protection frameworks, and mathematical verification standards to deliver an environment of total legal certainty and user trust.
        </p>
      </section>

      {/* Quick Navigation Cards to Key Legal Documents */}
      <section className="space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
          Access Legal Documentation
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div 
            onClick={() => navigate('/about')}
            className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 hover:border-indigo-500 cursor-pointer transition-all space-y-2 group"
          >
            <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <Info className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 flex items-center justify-between">
              About Us
              <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Our engineering mission, 5 architectural pillars, and formula verification methods.
            </p>
          </div>

          <div 
            onClick={() => navigate('/privacy')}
            className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 hover:border-emerald-500 cursor-pointer transition-all space-y-2 group"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 flex items-center justify-between">
              Privacy Policy
              <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Zero-knowledge architecture, DPDP Act 2023, and client-side sandbox execution.
            </p>
          </div>

          <div 
            onClick={() => navigate('/terms')}
            className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 hover:border-purple-500 cursor-pointer transition-all space-y-2 group"
          >
            <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-slate-800 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Scale className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 flex items-center justify-between">
              Terms of Service
              <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Electronic contract under IT Act 2000, permissible use, and liability limits.
            </p>
          </div>

          <div 
            onClick={() => navigate('/disclaimer')}
            className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 hover:border-amber-500 cursor-pointer transition-all space-y-2 group"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-slate-800 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 flex items-center justify-between">
              Legal Disclaimer
              <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Categorized SEBI, RBI, tax, and healthcare simulation notices.
            </p>
          </div>
        </div>
      </section>

      {/* Statutory Frameworks Details */}
      <section className="space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <FileCheck2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Regulatory & Statutory Framework Alignment
        </h3>

        <div className="space-y-4">
          {complianceFrameworks.map((fw, idx) => (
            <div key={idx} className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
                  {fw.title}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                  {fw.badge}
                </span>
              </div>
              <div className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">
                Regulating Body: {fw.authority}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {fw.description}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-semibold pt-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Status: {fw.status}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Security Safeguards */}
      <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Technical Security & Client Sandboxing Safeguards
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="space-y-1">
            <p className="font-bold text-slate-900 dark:text-slate-100">1. Zero Eval() AST Parsing</p>
            <p className="text-slate-600 dark:text-slate-400 text-xs">
              Prevents Cross-Site Scripting (XSS) and code injection by tokenizing and parsing mathematical operations recursively in a hardened parser.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-bold text-slate-900 dark:text-slate-100">2. HTTPS / TLS Encryption</p>
            <p className="text-slate-600 dark:text-slate-400 text-xs">
              Requests to digiquant.in are served over encrypted HTTPS connections provided by our web hosting platform.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-bold text-slate-900 dark:text-slate-100">3. Non-Persistent Memory Execution</p>
            <p className="text-slate-600 dark:text-slate-400 text-xs">
              Calculation inputs stay inside your browser session and are never transmitted to or stored on an application database.
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-bold text-slate-900 dark:text-slate-100">4. ISO / IEEE 754 Arithmetic Auditing</p>
            <p className="text-slate-600 dark:text-slate-400 text-xs">
              Decimal arithmetic precision protects against binary floating point rounding inaccuracies in financial schedules.
            </p>
          </div>
        </div>
      </section>
    </LegalLayout>
  );
};

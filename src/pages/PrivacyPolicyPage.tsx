import React from 'react';
import { LegalLayout } from '../components/legal/LegalLayout';
import { SEOHead } from '../components/seo/SEOHead';
import { 
  ShieldCheck, 
  Lock, 
  EyeOff, 
  Database, 
  CheckCircle2, 
  AlertCircle, 
  HardDrive, 
  UserCheck, 
  Mail, 
  FileText,
  Trash2,
  Cpu
} from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <LegalLayout
      currentTab="privacy"
      title="Privacy Policy"
      subtitle="Complete transparency. DigiQuant (digiquant.in) processes all calculations locally inside your browser and does not store your personal or financial inputs on any server."
      effectiveDate="December 2026"
    >
      <SEOHead
        title="Privacy Policy - DigiQuant (digiquant.in)"
        description="DigiQuant Privacy Policy: 100% client-side calculation privacy with zero server logging of financial or health inputs, local storage explanation, cookies disclosure, and contact details."
        canonicalPath="/privacy"
      />

      {/* Zero Data Retention Guarantee Callout */}
      <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 space-y-3">
        <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-sm sm:text-base">
          <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          The DigiQuant Zero-Knowledge & Client-Side Privacy Guarantee
        </div>
        <p className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-200/90 leading-relaxed">
          At DigiQuant, privacy is an unassailable engineering foundation, not merely legal compliance text. 
          <strong> All mathematical formulas, financial figures (salaries, loan amounts, SIP goals, investments), tax records, and health measurements (BMI, body fat, caloric intake) are calculated exclusively in your browser’s local memory (RAM).</strong> 
          No calculation inputs are ever sent over network requests, logged into remote databases, or shared with third parties.
        </p>
      </div>

      {/* Summary Matrix */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 text-xs">
            <EyeOff className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            No Financial Data Ingestion
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            We never see, record, or transmit the numbers or equations you enter.
          </p>
        </div>
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 text-xs">
            <HardDrive className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            Local Device Storage Only
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            History & preferences reside strictly in your browser's local memory.
          </p>
        </div>
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40">
          <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-slate-100 text-xs">
            <Lock className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            DPDP 2023 & GDPR Aligned
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Full compliance with Indian statutory privacy standards and global norms.
          </p>
        </div>
      </div>

      {/* Detailed Sections */}
      <div className="space-y-8 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              1
            </span>
            Scope & Statutory Applicability
          </h2>
          <p>
            This Privacy Policy governs your use of DigiQuant (accessible via web, mobile browsers, and progressive web application endpoints). 
            This policy is formulated in strict accordance with:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-700 dark:text-slate-300">
            <li><strong>Digital Personal Data Protection Act (DPDP Act 2023, India)</strong>;</li>
            <li><strong>Information Technology Act, 2000 (Section 43A & Section 79)</strong> and the <em>IT (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011</em>;</li>
            <li><strong>General Data Protection Regulation (Regulation (EU) 2016/679 - GDPR)</strong> for international visitors;</li>
            <li><strong>California Consumer Privacy Act (CCPA / CPRA)</strong>.</li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              2
            </span>
            Information We Explicitly DO NOT Collect
          </h2>
          <p>
            Unlike typical financial websites that require user account creation, phone numbers, or credit profile disclosures, DigiQuant has architected its platform to be completely <strong>anonymized and stateless</strong>:
          </p>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-semibold text-xs">
              <EyeOff className="w-4 h-4" />
              Strict Exclusion List:
            </div>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-400">
              <li><strong>Zero Financial Identification:</strong> We do not ask for or collect PAN numbers, Aadhaar numbers, bank account numbers, credit card details, or UPI IDs.</li>
              <li><strong>Zero Sensitive Personal Data:</strong> We do not log salary inputs, home loan amounts, loan tenure, mutual fund investments, or GST invoices.</li>
              <li><strong>Zero Health Telemetry:</strong> We do not store biometric data, body weight, blood glucose readings, or health fitness queries.</li>
              <li><strong>Zero User Profiling:</strong> We do not create behavioral advertising profiles or sell data to credit bureaus, loan aggregators, or insurance brokers.</li>
            </ul>
          </div>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              3
            </span>
            Client-Side Local Storage (How Your Data Stays on Your Device)
          </h2>
          <p>
            To provide convenience features such as calculator history, favorites, and theme selection, DigiQuant utilizes standard browser-native <code className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-mono text-xs">window.localStorage</code>. This data never leaves your browser:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/30 space-y-1">
              <div className="font-semibold text-slate-900 dark:text-slate-100 text-xs">Theme & Language Preference</div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Remembers whether you prefer Dark Mode or Light Mode, and English or Hindi language selection.
              </p>
            </div>
            <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/30 space-y-1">
              <div className="font-semibold text-slate-900 dark:text-slate-100 text-xs">Recent Calculation History</div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Cached locally on your computer/phone so you can recall recent results. You can clear this anytime with the single-click <strong>"Clear History"</strong> button.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              4
            </span>
            Anonymous Technical Logs & Network Infrastructure
          </h2>
          <p>
            When you load DigiQuant, our edge CDN and web hosting infrastructure (e.g., Hostinger / Cloudflare Edge) automatically process standard, transient HTTP request headers:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-300 text-xs sm:text-sm">
            <li><strong>Internet Protocol (IP) Address:</strong> Ephemeral network routing for DDoS protection and geographic asset distribution.</li>
            <li><strong>Browser & Device Metadata:</strong> User-Agent header to deliver responsive CSS layout for mobile, tablet, and desktop screens.</li>
            <li><strong>Zero Correlation:</strong> These server logs are standard web transport records and are never joined or correlated with any user calculations.</li>
          </ul>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              5
            </span>
            User Rights Under DPDP Act 2023 & GDPR
          </h2>
          <p>
            As a user of DigiQuant, you possess inviolable legal rights regarding your digital footprint:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/20">
              <span className="font-semibold text-slate-900 dark:text-slate-100 text-xs">Right to Erasure (DPDP Act § 12)</span>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Because we store zero personal data on servers, clearing your browser cache/cookies instantly destroys all local traces.
              </p>
            </div>
            <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/20">
              <span className="font-semibold text-slate-900 dark:text-slate-100 text-xs">Right to Grievance Redressal</span>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Direct access to our designated Compliance and Data Privacy Grievance Officer within statutory resolution timelines.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              6
            </span>
            Cookies, Third-Party Services &amp; Advertising Disclosure
          </h2>
          <p>
            To load fonts and serve the website reliably, your browser connects to standard third-party infrastructure such as <strong>Google Fonts</strong> and our web hosting/CDN provider.
          </p>
          <p>
            DigiQuant uses <strong>Google AdSense</strong> to help keep all 99 calculators and educational guides free. Third-party vendors — including Google — use cookies or web beacons to serve ads based on a user&apos;s prior visits to this website or other websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads based on your visit to DigiQuant and/or other sites on the Internet. Note that calculator inputs entered inside our tools are processed locally in your browser memory and are not sent to us or stored on our servers.
          </p>
          <p>
            You may opt out of personalized advertising at any time by visiting{' '}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
            >
              Google Ads Settings
            </a>{' '}
            or by clearing/disabling cookies in your browser settings. You can also learn more about how Google uses data from partner sites at{' '}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
            >
              Google Privacy &amp; Terms
            </a>
            .
          </p>
        </section>

        {/* Section 7 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              7
            </span>
            Security &amp; HTTPS Encryption
          </h2>
          <p>
            All access to <strong>https://digiquant.in</strong> is protected by HTTPS / TLS encryption provided by our hosting platform. Combined with client-side execution (no database storing calculator inputs), this minimizes exposure of any numbers you enter into our tools.
          </p>
        </section>

        {/* Section 8 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              8
            </span>
            Privacy &amp; Grievance Contact
          </h2>
          <p>
            If you have any questions about this Privacy Policy, wish to report an issue, or have a grievance under India&apos;s IT Rules or DPDP Act 2023, you can reach us directly using the email below:
          </p>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-xs space-y-1.5">
            <p><strong>Platform:</strong> DigiQuant (https://digiquant.in)</p>
            <p>
              <strong>Email Contact:</strong>{' '}
              <a href="mailto:digiqquant@gmail.com" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">
                digiqquant@gmail.com
              </a>
            </p>
            <p><strong>Response Goal:</strong> We aim to respond to all genuine privacy and support inquiries within 48–72 business hours.</p>
          </div>
        </section>
      </div>
    </LegalLayout>
  );
};

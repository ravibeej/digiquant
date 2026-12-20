import React from 'react';
import { LegalLayout } from '../components/legal/LegalLayout';
import { SEOHead } from '../components/seo/SEOHead';
import { 
  Scale, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  FileText, 
  HelpCircle, 
  Gavel, 
  Ban, 
  Award,
  Globe
} from 'lucide-react';

export const TermsPage: React.FC = () => {
  return (
    <LegalLayout
      currentTab="terms"
      title="Terms of Service"
      subtitle="Legally binding user agreement governing access to and usage of the DigiQuant high-precision computation platform."
      effectiveDate="December 2026"
    >
      <SEOHead
        title="Terms of Service - DigiQuant Legal Agreement"
        description="DigiQuant Terms of Service: Clear terms of use for digiquant.in under Indian law covering acceptable use, intellectual property, liability limits, and contact details."
        canonicalPath="/terms"
      />

      {/* Overview Notice */}
      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 space-y-2">
        <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-sm">
          <Scale className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Binding Electronic Contract
        </div>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Please read these Terms of Service ("Terms") carefully. By accessing, browsing, calculating with, or utilizing any component of DigiQuant, you signify your unreserved acceptance of and agreement to be bound by these Terms and our integrated Privacy Policy. If you do not agree with any part of these Terms, you must discontinue use immediately.
        </p>
      </div>

      {/* Detailed Legal Sections */}
      <div className="space-y-8 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              1
            </span>
            Acceptance of Terms & Electronic Agreement
          </h2>
          <p>
            This document constitutes an electronic record in terms of the <strong>Information Technology Act, 2000</strong> and rules thereunder as applicable, and the amended provisions pertaining to electronic records in various statutes as amended by the Information Technology Act, 2000. This electronic agreement is valid and legally binding without requiring any physical or digital signatures.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              2
            </span>
            License & Permitted Use
          </h2>
          <p>
            DigiQuant grants you a personal, non-exclusive, non-transferable, revocable, royalty-free worldwide license to use the calculators, visual charts, amortization tables, and mathematical modules subject to these Terms:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/50 dark:bg-emerald-950/20 space-y-1">
              <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                Permitted Uses
              </div>
              <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                <li>Personal financial, loan, tax, and investment calculations.</li>
                <li>Commercial planning, client presentations, and professional financial estimations.</li>
                <li>Academic, scientific, and educational research in classrooms and laboratories.</li>
                <li>Exporting, printing, and sharing calculation summaries via PDF or print sheets.</li>
              </ul>
            </div>

            <div className="p-3.5 rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/50 dark:bg-rose-950/20 space-y-1">
              <div className="flex items-center gap-2 font-bold text-rose-800 dark:text-rose-300 text-xs">
                <Ban className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                Prohibited Uses
              </div>
              <ul className="list-disc pl-4 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                <li>Automated mass scraping, harvesting, or denial-of-service (DDoS) requests.</li>
                <li>Attempting to decompile, reverse-engineer, or disassemble the AST engine.</li>
                <li>Reselling, white-labeling, or sublicensing the platform without written authorization.</li>
                <li>Injecting malicious scripts, payloads, or unauthorized frame embeddings.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              3
            </span>
            Nature of Calculation Tools (Simulations & Mathematical Models)
          </h2>
          <p>
            All calculators, algorithms, tables, charts, and formulas available on DigiQuant are intended solely for <strong>informational, simulation, and educational purposes</strong>:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-700 dark:text-slate-300">
            <li><strong>No Advisory Relationship:</strong> Using DigiQuant does not establish a client, fiduciary, financial planner, tax consultant, or doctor-patient relationship.</li>
            <li><strong>Third-Party Variations:</strong> Banks, non-banking financial companies (NBFCs), mutual fund AMCs, tax authorities (CBDT/CBIC), and medical diagnostic labs operate under their own rounding conventions, compounding policies, and statutory surcharges. Results provided by DigiQuant are mathematical estimations.</li>
          </ul>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              4
            </span>
            Intellectual Property Rights
          </h2>
          <p>
            The software architecture, user interface design, visual stylesheets, bespoke calculation engine algorithms, graphics, database schemas, and documentation are the exclusive intellectual property of DigiQuant Precision Systems and are protected under the <strong>Indian Copyright Act, 1957</strong>, the <strong>Trade Marks Act, 1999</strong>, and international intellectual property treaties. All rights not expressly granted are reserved.
          </p>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              5
            </span>
            Disclaimer of Warranties ("AS-IS" & "AS-AVAILABLE")
          </h2>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300 uppercase leading-relaxed font-mono">
            THE PLATFORM, INCLUDING ALL CALCULATORS, DATA, CODE, FORMULAS, AND RELATED CONTENT, IS PROVIDED STRICTLY ON AN "AS-IS" AND "AS-AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. DigiQuant DOES NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, DEFECT-FREE, OR ERROR-FREE.
          </div>
        </section>

        {/* Section 6 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              6
            </span>
            Comprehensive Limitation of Liability
          </h2>
          <p>
            To the maximum extent permitted by applicable law, in no event shall DigiQuant, its creators, developers, affiliates, directors, or employees be liable for:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-slate-700 dark:text-slate-300">
            <li>Any direct, indirect, incidental, special, punitive, or consequential damages whatsoever;</li>
            <li>Any loss of profits, investment losses, missed tax deductions, loan underwriting penalties, or interest discrepancies;</li>
            <li>Any healthcare, physical fitness, or dietary outcomes resulting from reliance on BMI, BMR, or Calorie calculators;</li>
            <li>Any business interruptions or loss of commercial contracts arising out of the use or inability to use the platform.</li>
          </ul>
        </section>

        {/* Section 7 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              7
            </span>
            Governing Law, Jurisdiction & Dispute Resolution
          </h2>
          <p>
            These Terms shall be governed by and construed in accordance with the substantive laws of the <strong>Republic of India</strong>, without regard to its conflict of law principles. Any dispute, controversy, or claim arising out of or relating to these Terms or the breach thereof shall be subject to the exclusive jurisdiction of the competent courts located in <strong>New Delhi, India</strong>.
          </p>
        </section>

        {/* Section 8 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              8
            </span>
            Modifications &amp; Severability
          </h2>
          <p>
            DigiQuant reserves the right to modify, amend, or update these Terms at any time without prior individual notice by publishing revised terms on this page. Continued usage of the platform following the posting of changes constitutes your acceptance of such revisions. If any provision of these Terms is deemed unlawful or unenforceable, that provision will be deemed severable and will not affect the validity of the remaining provisions.
          </p>
        </section>

        {/* Section 9 */}
        <section className="space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-black">
              9
            </span>
            Third-Party Links &amp; Contact Information
          </h2>
          <p>
            DigiQuant may contain links to external websites or resources for reference. We do not control or endorse the content or privacy practices of external sites. For any questions about these Terms, please contact us at{' '}
            <a href="mailto:digiqquant@gmail.com" className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">
              digiqquant@gmail.com
            </a>.
          </p>
        </section>
      </div>
    </LegalLayout>
  );
};

import React, { useState } from 'react';
import { LegalLayout } from '../components/legal/LegalLayout';
import { SEOHead } from '../components/seo/SEOHead';
import { useRouter } from '../router/RouterContext';
import { useToast } from '../components/ui/ToastContext';
import {
  Mail,
  Copy,
  Check,
  Send,
  UserCheck,
  MessageSquare,
  Calculator,
  ShieldCheck,
  HelpCircle,
  ArrowRight,
  Cpu,
  Clock,
} from 'lucide-react';

const CONTACT_EMAIL = 'digiqquant@gmail.com';

const SUBJECT_OPTIONS = [
  'General Inquiry & Feedback',
  'Calculator Bug or Formula Correction',
  'Request a New Calculator',
  'Partnership or Collaboration',
  'Privacy, Legal or Grievance Inquiry',
];

export const ContactPage: React.FC = () => {
  const { navigate } = useRouter();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      showToast('Email address copied to clipboard');
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      showToast(`Email: ${CONTACT_EMAIL}`);
    }
  };

  const buildFormattedBody = () => {
    const lines = [
      `Hello Dipesh Kushwaha / DigiQuant Team,`,
      '',
      message.trim(),
      '',
      '---',
      `Name: ${name.trim()}`,
    ];
    if (senderEmail.trim()) {
      lines.push(`Reply Email: ${senderEmail.trim()}`);
    }
    lines.push(`Topic: ${subject}`);
    lines.push(`Source: https://digiquant.in/contact`);
    return lines.join('\n');
  };

  const handleSendViaEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!message.trim() || message.trim().length < 10) {
      setError('Please enter a message of at least 10 characters.');
      return;
    }
    setError('');
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      `[DigiQuant] ${subject}`
    )}&body=${encodeURIComponent(buildFormattedBody())}`;
    window.location.href = mailtoUrl;
    showToast('Opening your email app with your message ready to send');
  };

  const handleCopyMessage = async () => {
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message before copying.');
      return;
    }
    setError('');
    const fullText = `To: ${CONTACT_EMAIL}\nSubject: [DigiQuant] ${subject}\n\n${buildFormattedBody()}`;
    try {
      await navigator.clipboard.writeText(fullText);
      showToast('Message copied — paste it into your email client');
    } catch {
      showToast('Could not copy automatically. Please select and copy your message.');
    }
  };

  return (
    <LegalLayout
      currentTab="contact"
      title="Contact Us"
      subtitle="Questions, calculator suggestions, formula corrections, or collaboration inquiries — reach out directly to the founder and creator of DigiQuant."
      effectiveDate="Updated December 2026"
    >
      <SEOHead
        title="Contact Us - DigiQuant | Reach Dipesh Kushwaha"
        description="Contact DigiQuant (digiquant.in) and founder Dipesh Kushwaha for calculator feedback, formula corrections, feature requests, partnerships, or privacy inquiries."
        canonicalPath="/contact"
      />

      {/* Founder & Direct Contact Card */}
      <section className="p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 dark:from-slate-900 dark:via-slate-900/80 dark:to-indigo-950/20 space-y-5 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 text-white flex items-center justify-center shadow-md flex-shrink-0">
              <Cpu className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-[10px] font-bold uppercase tracking-wider mb-1.5">
                <UserCheck className="w-3 h-3" />
                Founder &amp; Developer · Creator of DigiQuant
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Dipesh Kushwaha
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Financial Technology &amp; Quantitative Solutions
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold transition-colors shadow-xs"
            >
              <Mail className="w-4 h-4" />
              <span>{CONTACT_EMAIL}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-3 border-t border-slate-200/80 dark:border-slate-800">
          DigiQuant is independently built and maintained by <strong>Dipesh Kushwaha</strong>. Whether you spotted a rounding difference, want to suggest a new calculator, or wish to discuss a financial technology project, please write directly using the email above or the message composer below.
        </p>
      </section>

      {/* Contact Channels */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-2.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <MessageSquare className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            General Feedback &amp; Support
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Questions about how a calculator works, UI issues on mobile or desktop, or general feedback on DigiQuant guides.
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Calculator className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Formula &amp; Tool Requests
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Found a formula discrepancy or need a specific Indian/global calculator added? Include the formula or sample values.
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-2.5">
          <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
            Privacy &amp; Policy Inquiries
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            For legal, copyright, or DPDP privacy notices, email us or review our{' '}
            <button
              type="button"
              onClick={() => navigate('/privacy')}
              className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
            >
              Privacy Policy
            </button>
            .
          </p>
        </div>
      </section>

      {/* Client-Side Email Draft Composer */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Write a Message
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Because DigiQuant keeps your data 100% client-side with zero server storage, submitting prepares an email draft in your mail app addressed to <strong>{CONTACT_EMAIL}</strong>.
          </p>
        </div>

        <form onSubmit={handleSendViaEmail} className="space-y-4 p-5 sm:p-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Your Name <span className="text-rose-500">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Rahul Sharma"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Your Email <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <input
                id="contact-email"
                type="email"
                value={senderEmail}
                onChange={e => setSenderEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-subject" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Topic
            </label>
            <select
              id="contact-subject"
              value={subject}
              onChange={e => setSubject(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {SUBJECT_OPTIONS.map(opt => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="contact-message" className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Message <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="Share the calculator name, question, feedback, or details..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-y"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition-colors shadow-xs"
            >
              <Send className="w-4 h-4" />
              <span>Open in Email App</span>
            </button>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-semibold transition-colors"
            >
              <Copy className="w-4 h-4" />
              <span>Copy Message</span>
            </button>

            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 ml-auto">
              <Clock className="w-3.5 h-3.5" />
              Replies are handled directly via email
            </span>
          </div>
        </form>
      </section>

      {/* Common Contact FAQs */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          Quick Answers Before You Write
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 space-y-1.5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Are my calculator inputs saved or visible to you?
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              No. All 99 calculators run locally in your browser memory. When reporting a rounding issue, please include the input numbers you used so we can reproduce it.
            </p>
          </div>

          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 space-y-1.5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Do you offer personal financial or tax advice?
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              No. DigiQuant provides educational calculators and formula guides only. For personalized investment, loan, or tax decisions, please consult a qualified advisor.
            </p>
          </div>
        </div>
      </section>

      {/* About CTA */}
      <section className="p-6 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-indigo-950 dark:text-indigo-200">
            Want to learn more about DigiQuant?
          </h3>
          <p className="text-xs text-indigo-700 dark:text-indigo-400">
            Read about our 99 calculators, formula verification standards, and founder mission.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/about')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors whitespace-nowrap"
        >
          <span>About DigiQuant</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>
    </LegalLayout>
  );
};

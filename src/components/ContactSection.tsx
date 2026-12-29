import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import {
  INQUIRY_BUDGET_OPTIONS,
  INQUIRY_SERVICE_OPTIONS,
  PERSONAL_INFO,
} from '../data/portfolioData';
import { submitInquiry } from '../lib/firebase';
import type { InquiryBudget, InquiryService } from '../types/portfolio';
import { LiquidButton } from './LiquidButton';

interface ContactSectionProps {
  preselectedService: InquiryService | null;
  onClearPreselected: () => void;
}

const EMAIL_RE = /^[^@ ]+@[^@ ]+[.][^@ ]+$/;
const COOLDOWN_MS = 25000;
const LAST_SUBMIT_KEY = 'ma_portfolio_last_inquiry_ts';

type SubmitFeedback =
  | {
      kind: 'success';
      inquiryId: string;
      emailDelivered: boolean;
      emailConfigured: boolean;
      note: string;
    }
  | {
      kind: 'error';
      message: string;
    };

export function ContactSection({ preselectedService, onClearPreselected }: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [service, setService] = useState<InquiryService>('Website Development');
  const [budget, setBudget] = useState<InquiryBudget>('To Be Discussed');
  const [details, setDetails] = useState('');
  // Hidden honeypot spam protection
  const [websiteTrap, setWebsiteTrap] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<SubmitFeedback | null>(null);
  const [relayConfigured, setRelayConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      onClearPreselected();
    }
  }, [preselectedService, onClearPreselected]);

  useEffect(() => {
    let active = true;
    fetch('/api/inquire/status')
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        return res.ok && ct.includes('application/json') ? res.json() : null;
      })
      .then((data) => {
        if (active && data && typeof data.emailRelayConfigured === 'boolean') {
          setRelayConfigured(data.emailRelayConfigured);
        } else if (active) {
          setRelayConfigured(false);
        }
      })
      .catch(() => {
        if (active) setRelayConfigured(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const validate = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2 || fullName.trim().length > 100) {
      errors.fullName = 'Please enter your full name (2–100 characters).';
    }
    if (
      email.trim().length < 5 ||
      email.trim().length > 160 ||
      !EMAIL_RE.test(email.trim())
    ) {
      errors.email = 'Please enter a valid email address.';
    }
    if (companyName.trim().length > 120) {
      errors.companyName = 'Company name must be under 120 characters.';
    }
    if (details.trim().length < 10 || details.trim().length > 2500) {
      errors.details = 'Please describe your project (at least 10 characters).';
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    // Silent reject on bot honeypot
    if (websiteTrap.trim().length > 0) {
      setFeedback({
        kind: 'error',
        message: 'Submission could not be verified. Please contact via WhatsApp or email directly.',
      });
      return;
    }

    // Cooldown spam protection
    try {
      const lastTs = Number(window.localStorage.getItem(LAST_SUBMIT_KEY) || '0');
      const remaining = COOLDOWN_MS - (Date.now() - lastTs);
      if (remaining > 0) {
        setFeedback({
          kind: 'error',
          message: `Please wait ${Math.ceil(remaining / 1000)} seconds before sending another inquiry.`,
        });
        return;
      }
    } catch {
      // ignore storage failure
    }

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      // 1. Save real inquiry document to Firestore
      const inquiryId = await submitInquiry({
        fullName,
        email,
        companyName,
        service,
        budget,
        details,
      });

      // 2. Attempt optional server-side email notification (never fabricated)
      let emailDelivered = false;
      let emailConfigured = false;
      try {
        const res = await fetch('/api/inquire/email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            inquiryId,
            fullName: fullName.trim(),
            email: email.trim(),
            companyName: companyName.trim(),
            service,
            budget,
            details: details.trim(),
            website: websiteTrap,
          }),
        });
        const ct = res.headers.get('content-type') || '';
        if (res.ok && ct.includes('application/json')) {
          const data = await res.json();
          emailDelivered = Boolean(data?.delivered);
          emailConfigured = Boolean(data?.configured);
        }
      } catch {
        emailDelivered = false;
      }

      try {
        window.localStorage.setItem(LAST_SUBMIT_KEY, String(Date.now()));
      } catch {
        // ignore storage error
      }

      const note = emailDelivered
        ? 'Your inquiry was saved to the database and an email notification was sent.'
        : emailConfigured
          ? 'Your inquiry was saved safely to the database, though the optional email notification could not be dispatched. Feel free to follow up via WhatsApp or email.'
          : 'Your inquiry was saved safely to the database. Direct email notifications are not enabled on this server yet, so you can also message on WhatsApp for an immediate reply.';

      setFeedback({
        kind: 'success',
        inquiryId,
        emailDelivered,
        emailConfigured,
        note,
      });

      setFullName('');
      setEmail('');
      setCompanyName('');
      setDetails('');
      setFieldErrors({});
    } catch {
      setFeedback({
        kind: 'error',
        message:
          'Unable to save your inquiry right now. Please try again shortly or reach out directly via WhatsApp or email.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-24 md:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#C4D0E3]/10"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Direct Contact Column */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium text-[#00D9C5] tracking-wide">09. Contact</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-tight text-[#F5F7FA] text-balance leading-[1.12]">
            Let&apos;s Build Something Extraordinary.
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-[1.75] text-[#C4D0E3]/82 max-w-[46ch]">
            Have an idea, a project, or a business opportunity? Let&apos;s connect and turn your
            vision into reality.
          </p>

          <div className="mt-10 space-y-5 pt-6 border-t border-[#C4D0E3]/12">
            <a
              href={PERSONAL_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 p-4 rounded-2xl obsidian-panel transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#00D9C5]/10 border border-[#00D9C5]/25 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4 text-[#00D9C5]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#C4D0E3]/65">WhatsApp</p>
                  <p className="font-mono-tabular text-sm text-[#F5F7FA] truncate">
                    {PERSONAL_INFO.whatsappNumber}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#C4D0E3]/60 group-hover:text-[#00D9C5] shrink-0" />
            </a>

            <a
              href={PERSONAL_INFO.emailLink}
              className="group flex items-center justify-between gap-4 p-4 rounded-2xl obsidian-panel transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#00D9C5]/10 border border-[#00D9C5]/25 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#00D9C5]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#C4D0E3]/65">Email</p>
                  <p className="text-sm text-[#F5F7FA] truncate">{PERSONAL_INFO.email}</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#C4D0E3]/60 group-hover:text-[#00D9C5] shrink-0" />
            </a>

            <a
              href={PERSONAL_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 p-4 rounded-2xl obsidian-panel transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#00D9C5]/10 border border-[#00D9C5]/25 flex items-center justify-center shrink-0">
                  <Instagram className="w-4 h-4 text-[#00D9C5]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#C4D0E3]/65">Instagram</p>
                  <p className="text-sm text-[#F5F7FA] truncate">
                    {PERSONAL_INFO.instagramHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#C4D0E3]/60 group-hover:text-[#00D9C5] shrink-0" />
            </a>
          </div>

          {relayConfigured === false && (
            <p className="mt-6 text-xs text-[#C4D0E3]/58 leading-relaxed">
              Submissions are stored directly in the project database. Optional email relay alerts
              can be enabled anytime via server configuration.
            </p>
          )}
        </div>

        {/* Inquiry Form Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 rounded-3xl obsidian-panel p-6 sm:p-9"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Hidden honeypot */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website-trap">Website</label>
              <input
                id="contact-website-trap"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={websiteTrap}
                onChange={(e) => setWebsiteTrap(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="inq-name" className="block text-xs font-medium text-[#C4D0E3] mb-2">
                  Full Name *
                </label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  maxLength={100}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-xl bg-[#080C14] border border-[#C4D0E3]/18 px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#C4D0E3]/38 focus:border-[#00D9C5] focus:outline-none transition-colors"
                />
                {fieldErrors.fullName && (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inq-email"
                  className="block text-xs font-medium text-[#C4D0E3] mb-2"
                >
                  Email Address *
                </label>
                <input
                  id="inq-email"
                  type="email"
                  required
                  maxLength={160}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl bg-[#080C14] border border-[#C4D0E3]/18 px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#C4D0E3]/38 focus:border-[#00D9C5] focus:outline-none transition-colors"
                />
                {fieldErrors.email && (
                  <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.email}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="inq-company"
                  className="block text-xs font-medium text-[#C4D0E3] mb-2"
                >
                  Company Name
                </label>
                <input
                  id="inq-company"
                  type="text"
                  maxLength={120}
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Optional brand or company"
                  className="w-full rounded-xl bg-[#080C14] border border-[#C4D0E3]/18 px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#C4D0E3]/38 focus:border-[#00D9C5] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-service"
                  className="block text-xs font-medium text-[#C4D0E3] mb-2"
                >
                  Required Service *
                </label>
                <select
                  id="inq-service"
                  value={service}
                  onChange={(e) => setService(e.target.value as InquiryService)}
                  className="w-full rounded-xl bg-[#080C14] border border-[#C4D0E3]/18 px-4 py-3 text-sm text-[#F5F7FA] focus:border-[#00D9C5] focus:outline-none transition-colors"
                >
                  {INQUIRY_SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#080C14]">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="inq-budget"
                className="block text-xs font-medium text-[#C4D0E3] mb-2"
              >
                Estimated Budget *
              </label>
              <select
                id="inq-budget"
                value={budget}
                onChange={(e) => setBudget(e.target.value as InquiryBudget)}
                className="w-full rounded-xl bg-[#080C14] border border-[#C4D0E3]/18 px-4 py-3 text-sm text-[#F5F7FA] focus:border-[#00D9C5] focus:outline-none transition-colors"
              >
                {INQUIRY_BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#080C14]">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="inq-details" className="text-xs font-medium text-[#C4D0E3]">
                  Project Details *
                </label>
                <span className="font-mono-tabular text-[11px] text-[#C4D0E3]/50">
                  {details.length}/2500
                </span>
              </div>
              <textarea
                id="inq-details"
                rows={5}
                required
                maxLength={2500}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Share your goals, deliverables, target audience, and timeline..."
                className="w-full rounded-xl bg-[#080C14] border border-[#C4D0E3]/18 px-4 py-3 text-sm text-[#F5F7FA] placeholder:text-[#C4D0E3]/38 focus:border-[#00D9C5] focus:outline-none transition-colors resize-y"
              />
              {fieldErrors.details && (
                <p className="mt-1.5 text-xs text-rose-400">{fieldErrors.details}</p>
              )}
            </div>

            {feedback?.kind === 'success' && (
              <div
                role="status"
                className="rounded-2xl border border-[#00D9C5]/35 bg-[#00D9C5]/10 p-4 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#00D9C5] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-[#F5F7FA] space-y-1">
                  <p className="font-medium">Inquiry saved successfully</p>
                  <p className="text-[#C4D0E3]/85 text-xs leading-relaxed">{feedback.note}</p>
                  <p className="font-mono-tabular text-[11px] text-[#00D9C5]/90 pt-1">
                    Reference: {feedback.inquiryId}
                  </p>
                </div>
              </div>
            )}

            {feedback?.kind === 'error' && (
              <div
                role="alert"
                className="rounded-2xl border border-rose-400/35 bg-rose-500/10 p-4 flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-[#F5F7FA] space-y-2">
                  <p>{feedback.message}</p>
                  <div className="flex flex-wrap gap-3 text-xs">
                    <a
                      href={PERSONAL_INFO.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#00D9C5] underline underline-offset-4"
                    >
                      Send via WhatsApp
                    </a>
                    <a
                      href={PERSONAL_INFO.emailLink}
                      className="text-[#C4D0E3] underline underline-offset-4"
                    >
                      Send via Email
                    </a>
                  </div>
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <LiquidButton
                type="submit"
                variant="primary"
                disabled={submitting}
                cursorLabel="Submit"
                className={submitting ? 'opacity-80 pointer-events-none' : ''}
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </>
                )}
              </LiquidButton>
              <p className="text-[11px] text-[#C4D0E3]/55">
                Protected inquiry storage · Zero spam
              </p>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

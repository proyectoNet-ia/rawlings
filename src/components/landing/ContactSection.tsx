import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldAlert,
} from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { FadeInSection } from './FadeInSection';

interface ContactSectionProps {
  selectedPracticeArea: string;
  onPracticeAreaChange: (value: string) => void;
}

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  practiceArea: string;
  message: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  practiceArea?: string;
  message?: string;
}

export function ContactSection({
  selectedPracticeArea,
  onPracticeAreaChange,
}: ContactSectionProps) {
  const { content, showToast } = useSiteContent();
  const visiblePracticeAreas = content.practiceAreas.filter((area) => area.enabled);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitMode, setSubmitMode] = useState<'webhook' | 'demo'>('demo');
  const [errors, setErrors] = useState<FormErrors>({});

  const [form, setForm] = useState<FormState>({
    firstName: '',
    lastName: '',
    email: '',
    practiceArea: selectedPracticeArea || '',
    message: '',
  });

  useEffect(() => {
    if (selectedPracticeArea) {
      setForm((prev) => ({ ...prev, practiceArea: selectedPracticeArea }));
      setSubmitted(false);
      setErrors((prev) => ({ ...prev, practiceArea: undefined }));
    }
  }, [selectedPracticeArea]);

  const handleCopy = async (key: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      showToast(`${label} copied to clipboard.`, 'success');
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      showToast(`Could not copy ${label}. Please copy it manually.`, 'error');
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.firstName.trim()) next.firstName = 'First name is required.';
    if (!form.lastName.trim()) next.lastName = 'Last name is required.';
    if (!form.email.trim()) {
      next.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.practiceArea.trim()) next.practiceArea = 'Please select a practice area.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief description (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('Please review the highlighted form fields.', 'error');
      return;
    }

    setErrors({});
    setSubmitting(true);

    const webhookUrl = import.meta.env.VITE_CONTACT_WEBHOOK_URL as string | undefined;

    try {
      if (webhookUrl && webhookUrl.trim().length > 0) {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            ...form,
            recipientEmail: content.contact.generalEmail,
            submittedAt: new Date().toISOString(),
            source: 'rawfirm-web',
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        setSubmitMode('webhook');
        setSubmitted(true);
        showToast('Your consultation request has been sent.', 'success');
      } else {
        await new Promise((resolve) => window.setTimeout(resolve, 450));
        setSubmitMode('demo');
        setSubmitted(true);
        showToast('Inquiry received (Demo submission mode — no email sent).', 'success');
      }
    } catch {
      showToast(
        `We could not send your inquiry right now. Please call ${content.contact.phoneDisplay} or email ${content.contact.generalEmail}.`,
        'error'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setForm({
      firstName: '',
      lastName: '',
      email: '',
      practiceArea: '',
      message: '',
    });
    onPracticeAreaChange('');
    setSubmitted(false);
    setErrors({});
  };

  const fullAddress = `${content.contact.addressLine1}, ${content.contact.addressLine2}`;

  const contactCards = [
    {
      key: 'phone',
      label: 'Telephone',
      value: content.contact.phoneDisplay,
      href: content.contact.phoneHref,
      icon: Phone,
      copyLabel: 'Phone number',
    },
    {
      key: 'general-email',
      label: 'General Inquiries & Consultation Routing',
      value: content.contact.generalEmail,
      href: `mailto:${content.contact.generalEmail}`,
      icon: Mail,
      copyLabel: 'General email',
    },
    {
      key: 'direct-email',
      label: content.contact.directEmailLabel,
      value: content.contact.directEmail,
      href: `mailto:${content.contact.directEmail}`,
      icon: Mail,
      copyLabel: 'Direct attorney email',
    },
    {
      key: 'address',
      label: 'Dallas Office',
      value: fullAddress,
      href: `https://maps.google.com/?q=${encodeURIComponent(fullAddress)}`,
      icon: MapPin,
      copyLabel: 'Office address',
      external: true,
    },
  ];

  return (
    <section id="contact" className="border-t border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeInSection className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Metadata + Copy to Clipboard */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
              Schedule a Consultation
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              Speak With {content.brand.firmName}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {content.contact.formIntro}
            </p>

            <div className="mt-8 space-y-3.5">
              {contactCards.map((item) => {
                const Icon = item.icon;
                const isCopied = copiedKey === item.key;

                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-surface p-4 transition hover:border-gold-500/40"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                          {item.label}
                        </p>
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          className="mt-0.5 block truncate text-sm font-semibold text-navy-900 transition hover:text-gold-600"
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(item.key, item.value, item.copyLabel)}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition hover:border-navy-900 hover:text-navy-900"
                      aria-label={`Copy ${item.copyLabel}`}
                      title={`Copy ${item.copyLabel}`}
                    >
                      {isCopied ? (
                        <Check className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-4 text-sm text-emerald-900">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <div>
                <p className="font-semibold">{content.contact.hours}</p>
                <p className="mt-0.5 text-emerald-800">{content.contact.responseSla}</p>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Capture Form */}
          <div className="lg:col-span-7">
            <div className="legal-card-shadow rounded-2xl border border-slate-200 bg-surface p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl font-semibold text-navy-900">
                    Thank You for Reaching Out
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                    {submitMode === 'webhook'
                      ? `Your inquiry regarding ${form.practiceArea || 'your legal matter'} has been routed to ${content.contact.generalEmail}. ${content.contact.responseSla}`
                      : `Demo Mode: Your inquiry regarding ${form.practiceArea || 'your legal matter'} passed validation and would route to ${content.contact.generalEmail} once a form webhook (VITE_CONTACT_WEBHOOK_URL) is configured.`}
                  </p>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="mt-7 rounded-lg bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                    <h3 className="font-serif text-2xl font-semibold text-navy-900">
                      Request a Case Review
                    </h3>
                    <span className="text-xs text-slate-500">
                      Routed to{' '}
                      <span className="font-medium text-navy-900">
                        {content.contact.generalEmail}
                      </span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-first-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700"
                      >
                        First Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-first-name"
                        type="text"
                        autoComplete="given-name"
                        value={form.firstName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, firstName: e.target.value }));
                          if (errors.firstName) {
                            setErrors((prev) => ({ ...prev, firstName: undefined }));
                          }
                        }}
                        className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/30 ${
                          errors.firstName ? 'border-red-400' : 'border-slate-300'
                        }`}
                        placeholder="Jordan"
                        aria-invalid={Boolean(errors.firstName)}
                      />
                      {errors.firstName && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.firstName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-last-name"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700"
                      >
                        Last Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-last-name"
                        type="text"
                        autoComplete="family-name"
                        value={form.lastName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, lastName: e.target.value }));
                          if (errors.lastName) {
                            setErrors((prev) => ({ ...prev, lastName: undefined }));
                          }
                        }}
                        className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/30 ${
                          errors.lastName ? 'border-red-400' : 'border-slate-300'
                        }`}
                        placeholder="Miller"
                        aria-invalid={Boolean(errors.lastName)}
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700"
                      >
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) {
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }
                        }}
                        className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/30 ${
                          errors.email ? 'border-red-400' : 'border-slate-300'
                        }`}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-practice-area"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700"
                      >
                        Practice Area <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="contact-practice-area"
                        value={form.practiceArea}
                        onChange={(e) => {
                          const value = e.target.value;
                          setForm((prev) => ({ ...prev, practiceArea: value }));
                          onPracticeAreaChange(value);
                          if (errors.practiceArea) {
                            setErrors((prev) => ({ ...prev, practiceArea: undefined }));
                          }
                        }}
                        className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 transition focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/30 ${
                          errors.practiceArea ? 'border-red-400' : 'border-slate-300'
                        }`}
                        aria-invalid={Boolean(errors.practiceArea)}
                      >
                        <option value="">Select a practice area...</option>
                        {visiblePracticeAreas.map((area) => (
                          <option key={area.id} value={area.title}>
                            {area.title}
                          </option>
                        ))}
                        <option value="General Legal Inquiry">General Legal Inquiry</option>
                      </select>
                      {errors.practiceArea && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.practiceArea}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-700"
                    >
                      How Can We Help? <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      className={`w-full resize-y rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-gold-500/30 ${
                        errors.message ? 'border-red-400' : 'border-slate-300'
                      }`}
                      placeholder="Briefly describe your situation (without including confidential or sensitive details)..."
                      aria-invalid={Boolean(errors.message)}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
                    )}
                  </div>

                  {/* Non-Confidentiality / Conflict-of-Interest Notice */}
                  <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-950">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                    <p>{content.contact.nonConfidentialityNotice}</p>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4 text-gold-400" />
                    <span>{submitting ? 'Submitting Inquiry...' : 'Send Consultation Request'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

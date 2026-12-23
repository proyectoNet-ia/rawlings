import { ArrowRight, CheckCircle2, PhoneCall, ShieldCheck } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { FadeInSection } from './FadeInSection';

export function ConversionCtaBanner() {
  const { content } = useSiteContent();

  const pillars = [
    'Free Case Evaluation',
    '1-Business-Day Response SLA',
    'Direct Attorney Access',
  ];

  return (
    <section
      aria-label="Schedule a legal consultation"
      className="hero-patina-bg relative overflow-hidden border-y border-gold-500/40 py-20 text-white lg:py-24"
    >
      {/* Subtle luminous gold accent glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(184,145,70,0.16)_0%,transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
        <FadeInSection>
          <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/45 bg-gold-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-100">
            <ShieldCheck className="h-4 w-4 text-gold-400" />
            <span>{content.ctaBanner.eyebrow}</span>
          </div>

          <h2 className="mx-auto mt-6 max-w-3xl font-serif text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {content.ctaBanner.headline}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {content.ctaBanner.subheadline}
          </p>

          {/* 3 Scannable Trust Pillars */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-200 sm:text-sm">
            {pillars.map((pillar) => (
              <span key={pillar} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-gold-400" />
                <span>{pillar}</span>
              </span>
            ))}
          </div>

          {/* High-Impact Dual CTA Cluster */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#contact"
              className="btn-gold-sheen group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gold-500 px-8 py-4 text-base font-bold text-navy-950 shadow-xl shadow-black/30 transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-400 sm:w-auto"
            >
              <span>{content.ctaBanner.primaryCtaLabel}</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>

            <a
              href={content.contact.phoneHref}
              className="inline-flex w-full items-center justify-center gap-3 rounded-xl border-2 border-gold-400/70 bg-navy-950/60 px-7 py-4 text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-400 hover:bg-white/10 sm:w-auto"
            >
              <PhoneCall className="h-5 w-5 text-gold-400" />
              <span>{content.ctaBanner.secondaryCtaLabel}</span>
            </a>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

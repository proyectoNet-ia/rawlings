import { ArrowRight, Check, Clock, Mail, MapPin, Phone, UserRound } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { FadeInSection } from './FadeInSection';

interface PartnerCardProps {
  name: string;
  title: string;
  credentials: string;
  photoUrl: string;
  placeholderLabel: string;
}

function PartnerPortraitCard({
  name,
  title,
  credentials,
  photoUrl,
  placeholderLabel,
}: PartnerCardProps) {
  const hasPhoto = Boolean(photoUrl?.trim());

  return (
    <div className="legal-card-shadow flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-surface">
      <div className="relative aspect-square w-full overflow-hidden bg-navy-900">
        {hasPhoto ? (
          <img
            src={photoUrl}
            alt={`${name} — ${title}`}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="hero-patina-bg flex h-full w-full flex-col items-center justify-center px-5 text-center text-white">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-400/60 bg-navy-950/60 text-gold-400 shadow-inner">
              <UserRound className="h-8 w-8" />
            </div>
            <p className="mt-3.5 font-serif text-base font-semibold tracking-wide text-white">
              {name}
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-gold-400">
              {placeholderLabel}
            </p>
          </div>
        )}
      </div>
      <div className="flex-1 border-t border-slate-200 bg-white px-4 py-3.5">
        <h3 className="font-serif text-base font-semibold text-navy-900">{name}</h3>
        <p className="mt-0.5 text-xs font-medium text-gold-600">{title}</p>
        <p className="mt-1.5 text-[11px] text-slate-500">{credentials}</p>
      </div>
    </div>
  );
}

export function OverviewStrip() {
  const { content } = useSiteContent();

  return (
    <section id="about" className="border-b border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top Row: Firm Overview + Dual Partner Portraits (balanced heights) */}
        <FadeInSection className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Firm Overview */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
              {content.overview.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
              {content.overview.headline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-700">
              {content.overview.bodyPrimary}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {content.overview.bodySecondary}
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {content.overview.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-lg border border-slate-200/80 bg-surface p-3.5 text-sm text-slate-700"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Dual Leadership Portraits (Founder + Partner) */}
          <aside className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            <PartnerPortraitCard
              name={content.overview.founderName}
              title={content.overview.founderTitle}
              credentials={content.overview.founderCredentials}
              photoUrl={content.overview.founderPhotoUrl}
              placeholderLabel="Founder Portrait"
            />
            <PartnerPortraitCard
              name={content.overview.partnerName}
              title={content.overview.partnerTitle}
              credentials={content.overview.partnerCredentials}
              photoUrl={content.overview.partnerPhotoUrl}
              placeholderLabel="Partner Portrait"
            />
          </aside>
        </FadeInSection>

        {/* Bottom Strip: Full-Width Dallas Principal Office Bar */}
        <FadeInSection delay={0.08} className="mt-12">
          <div className="legal-card-shadow overflow-hidden rounded-xl border border-slate-200 bg-surface">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-navy-900 px-6 py-4 text-white sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-400">
                  Dallas Principal Office
                </p>
                <h3 className="mt-0.5 font-serif text-xl font-semibold text-white">
                  Direct Office &amp; Response Commitment
                </h3>
              </div>
              <a
                href="#contact"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-semibold text-navy-950 transition hover:bg-gold-400"
              >
                <span>Request a Free Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-navy-900">
                    {content.contact.addressLine1}
                  </p>
                  <p className="text-sm text-slate-600">{content.contact.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Telephone
                  </p>
                  <a
                    href={content.contact.phoneHref}
                    className="mt-1 block text-sm font-semibold text-navy-900 transition hover:text-gold-600"
                  >
                    {content.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    General Inquiries
                  </p>
                  <a
                    href={`mailto:${content.contact.generalEmail}`}
                    className="mt-1 block text-sm font-medium text-navy-900 transition hover:text-gold-600"
                  >
                    {content.contact.generalEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Office Hours &amp; SLA
                  </p>
                  <p className="mt-1 text-sm font-medium text-navy-900">
                    {content.contact.hours}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-emerald-700">
                    {content.contact.responseSla}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

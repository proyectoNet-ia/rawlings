import { Lock, Mail, MapPin, Phone } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

interface FooterProps {
  onNavigateAdmin: () => void;
}

export function Footer({ onNavigateAdmin }: FooterProps) {
  const { content } = useSiteContent();

  return (
    <footer className="border-t-2 border-gold-500 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 sm:px-6 md:py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Licensing */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-1 rounded-full bg-gold-500" aria-hidden="true" />
              <span className="font-serif text-lg font-bold tracking-wider text-white">
                {content.brand.firmName}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {content.legal.statewideLicensingNote}
            </p>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.12em] text-gold-400">
              {content.brand.statewideBadge}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#about" className="transition hover:text-gold-400">
                  About the Firm
                </a>
              </li>
              <li>
                <a href="#team" className="transition hover:text-gold-400">
                  Our Team
                </a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-gold-400">
                  Areas of Practice
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-gold-400">
                  Schedule Consultation
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateAdmin}
                  className="inline-flex items-center gap-1.5 text-gold-400 transition hover:text-gold-100"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Client Portal (Demo)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>
                  {content.contact.addressLine1}
                  <br />
                  {content.contact.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-gold-400" />
                <a href={content.contact.phoneHref} className="transition hover:text-white">
                  {content.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <div className="space-y-1">
                  <div>
                    <span className="block text-[11px] uppercase tracking-wide text-slate-500">
                      General Inquiries
                    </span>
                    <a
                      href={`mailto:${content.contact.generalEmail}`}
                      className="transition hover:text-white"
                    >
                      {content.contact.generalEmail}
                    </a>
                  </div>
                  <div>
                    <span className="block text-[11px] uppercase tracking-wide text-slate-500">
                      {content.contact.directEmailLabel}
                    </span>
                    <a
                      href={`mailto:${content.contact.directEmail}`}
                      className="transition hover:text-white"
                    >
                      {content.contact.directEmail}
                    </a>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* Billing Summary */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Fees &amp; Billing Terms
            </h3>
            <p className="mt-4 text-xs leading-relaxed text-slate-400">
              {content.legal.billingTermsSummary}
            </p>
          </div>
        </div>

        {/* Compliance & Advertising Disclaimer */}
        <div className="mt-12 border-t border-white/10 pt-8 text-xs leading-relaxed text-slate-500">
          <p>{content.legal.attorneyAdvertisingNotice}</p>
          <div className="mt-4 flex flex-col justify-between gap-2 text-slate-400 sm:flex-row sm:items-center">
            <p>{content.legal.copyrightText}</p>
            <p>Principal Office: Dallas, Texas</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

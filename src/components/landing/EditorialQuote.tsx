import { useSiteContent } from '../../context/SiteContentContext';
import { FadeInSection } from './FadeInSection';

export function EditorialQuote() {
  const { content } = useSiteContent();

  return (
    <section className="border-t border-slate-200 bg-white py-16 text-navy-900 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <FadeInSection>
          <div className="mx-auto mb-5 h-px w-16 bg-gold-500" aria-hidden="true" />
          <span
            className="block font-serif text-6xl leading-none text-gold-500/70"
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <blockquote className="-mt-4 font-serif text-2xl font-medium italic leading-relaxed text-navy-900 sm:text-3xl">
            {content.quote.text}
          </blockquote>
          <footer className="mt-7">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold-600">
              — {content.quote.attribution}
            </p>
            <p className="mt-2 text-xs text-slate-500">{content.quote.contextNote}</p>
          </footer>
        </FadeInSection>
      </div>
    </section>
  );
}

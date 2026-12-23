import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, MapPin, Phone, Scale } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import heroBg from '../../assets/hero-bg.jpg';

const HERO_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const { content } = useSiteContent();
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0px', '28px']);

  const trustItems = [
    {
      icon: Scale,
      title: 'Texas Statewide',
      subtitle: 'Licensed & serving clients across TX',
    },
    {
      icon: MapPin,
      title: 'Dallas Principal Office',
      subtitle: '12801 N. Central Expy, Ste 360',
    },
    {
      icon: Clock,
      title: '1-Business-Day SLA',
      subtitle: 'Prompt attorney response on inquiries',
    },
    {
      icon: CheckCircle2,
      title: 'Free Consultation',
      subtitle: 'Candid assessment of your options',
    },
  ];

  return (
    <section ref={heroRef} id="top" className="relative overflow-hidden bg-navy-900 text-white">
      {/* Background image with subtle parallax & right-to-left Deep Navy (#0F1E36) fade */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          style={prefersReducedMotion ? undefined : { y: parallaxY }}
          className="absolute inset-0 md:left-auto md:right-0 md:flex md:justify-end"
        >
          <img
            src={heroBg}
            alt=""
            fetchPriority="high"
            className="hero-img-left-mask h-full w-full object-cover object-right opacity-95 md:w-auto md:max-w-none"
          />
        </motion.div>
        <div className="hero-navy-fade-rtl absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-transparent to-navy-950/25" />
        <div className="hero-patina-subtle absolute inset-0 opacity-35" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-24 lg:pb-24 lg:pt-28">
        <div className="max-w-3xl">
          {/* Slot 1: Eyebrow + Badge (0ms) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0, ease: HERO_EASE }}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-gold-100">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400" aria-hidden="true" />
              {content.brand.statewideBadge}
            </span>
            <span className="text-xs font-medium tracking-wide text-slate-300">
              {content.hero.eyebrow}
            </span>
          </motion.div>

          {/* Slot 2: H1 Headline (120ms) */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: HERO_EASE }}
            className="mt-6 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {content.hero.headline}
          </motion.h1>

          {/* Slot 3: Subheadline + CTAs (240ms) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: HERO_EASE }}
          >
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {content.hero.subheadline}
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="btn-gold-sheen inline-flex items-center justify-center gap-2.5 rounded-lg bg-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-lg shadow-black/20 transition hover:bg-gold-400"
              >
                <span>{content.hero.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={content.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-gold-400/60 hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-gold-400" />
                <span>{content.hero.secondaryCtaLabel}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Authority Trust Strip */}
      <div className="relative z-10 border-t border-white/10 bg-navy-950/75 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-4 sm:grid-cols-2 sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:divide-x">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3.5 py-5 sm:px-4 lg:first:pl-0 lg:last:pr-0">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold-400/25 bg-gold-500/10 text-gold-400">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="mt-0.5 text-xs text-slate-300">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

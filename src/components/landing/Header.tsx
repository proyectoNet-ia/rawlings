import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { Clock, Lock, MapPin, Menu, Phone, X } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

interface HeaderProps {
  onNavigateAdmin: () => void;
}

const SECTION_IDS = ['about', 'team', 'services', 'contact'] as const;

export function Header({ onNavigateAdmin }: HeaderProps) {
  const { content } = useSiteContent();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-32% 0px -52% 0px', threshold: 0.01 }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const navLinks = [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'team', label: 'Team', href: '#team' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Top Authority Utility Bar */}
      <div className="hidden bg-navy-950 text-slate-300 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold-400" />
              <span>
                {content.contact.addressLine1}, {content.contact.addressLine2}
              </span>
            </span>
            <span className="h-3 w-px bg-white/20" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gold-400" />
              <span>{content.contact.responseSla}</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-400">{content.brand.statewideBadge}</span>
            <button
              type="button"
              onClick={onNavigateAdmin}
              className="inline-flex items-center gap-1.5 text-gold-400 transition hover:text-gold-100"
            >
              <Lock className="h-3 w-3" />
              <span>Client Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a
            href="#top"
            className="group flex items-center gap-3 text-navy-900 focus-visible:rounded"
            aria-label={content.brand.firmName}
          >
            <span
              className="h-9 w-1 rounded-full bg-gold-500 transition-all group-hover:bg-gold-600"
              aria-hidden="true"
            />
            <span className="flex flex-col">
              <span className="font-serif text-base font-bold tracking-wider text-navy-900 sm:text-lg">
                {content.brand.firmName}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-500">
                {content.brand.tagline}
              </span>
            </span>
          </a>

          {/* Desktop Nav with Active Section Indicator */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-sm font-medium transition ${
                    isActive ? 'text-navy-900' : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="header-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gold-500"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href={content.contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800"
            >
              <Phone className="h-4 w-4 text-gold-400" />
              <span>{content.contact.phoneDisplay}</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href={content.contact.phoneHref}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-gold-400 transition hover:bg-navy-800"
              aria-label={`Call ${content.contact.phoneDisplay}`}
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy-900 transition hover:bg-slate-50"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-slate-200 bg-white md:hidden"
            >
              <div className="space-y-1 px-4 py-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleNavClick}
                    className={`block rounded-lg px-3 py-2.5 text-base font-medium transition hover:bg-slate-50 ${
                      activeSection === link.id ? 'bg-gold-100/60 text-navy-900' : 'text-slate-800'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigateAdmin();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-base font-medium text-navy-900 transition hover:bg-slate-50"
                >
                  <Lock className="h-4 w-4 text-gold-600" />
                  <span>Client Portal (Demo)</span>
                </button>
                <div className="pt-2">
                  <a
                    href={content.contact.phoneHref}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-3 text-sm font-semibold text-white"
                  >
                    <Phone className="h-4 w-4 text-gold-400" />
                    <span>Call {content.contact.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll-linked 2px Gold Reading Progress Bar */}
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-gold-600 via-gold-400 to-gold-500"
          aria-hidden="true"
        />
      </header>
    </>
  );
}

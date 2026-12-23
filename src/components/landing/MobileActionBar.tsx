import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';

export function MobileActionBar() {
  const { content } = useSiteContent();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > 340);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-gold-500/35 bg-navy-950/95 px-3 py-2.5 shadow-2xl backdrop-blur-md md:hidden"
          role="region"
          aria-label="Quick contact actions"
        >
          <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
            <a
              href={content.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-3 py-2.5 text-xs font-semibold text-white transition active:scale-[0.98]"
            >
              <Phone className="h-3.5 w-3.5 text-gold-400" />
              <span>Call Now</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gold-500 px-3 py-2.5 text-xs font-bold text-navy-950 transition active:scale-[0.98]"
            >
              <span>Free Consultation</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

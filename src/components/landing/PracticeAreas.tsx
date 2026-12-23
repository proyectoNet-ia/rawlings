import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { PracticeIcon } from '../ui/PracticeIcon';
import { FadeInSection } from './FadeInSection';

interface PracticeAreasProps {
  onSelectPracticeArea: (title: string) => void;
}

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export function PracticeAreas({ onSelectPracticeArea }: PracticeAreasProps) {
  const { content } = useSiteContent();
  const visibleAreas = content.practiceAreas.filter((area) => area.enabled);
  const useFiveCardSymmetry = visibleAreas.length === 5;

  return (
    <section id="services" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeInSection className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
            Areas of Practice
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            Focused Legal Counsel Across Core Texas Matters
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Select a practice area below to pre-fill your consultation inquiry with the right
            topic.
          </p>
        </FadeInSection>

        {visibleAreas.length === 0 ? (
          <div className="mt-12 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
            No practice areas are currently enabled. Enable or add practice areas from the Client
            Portal.
          </div>
        ) : (
          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className={`mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 ${
              useFiveCardSymmetry ? 'lg:grid-cols-6' : 'lg:grid-cols-3'
            }`}
          >
            {visibleAreas.map((area, index) => {
              const colSpanClass = useFiveCardSymmetry
                ? index < 3
                  ? 'lg:col-span-2'
                  : 'lg:col-span-3'
                : '';

              return (
                <motion.article
                  key={area.id}
                  variants={cardVariants}
                  className={`legal-card-shadow group flex h-full flex-col rounded-xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-xl ${colSpanClass}`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-gold-500/25 bg-gold-100 text-navy-900 transition-colors group-hover:bg-navy-900 group-hover:text-gold-400">
                    <PracticeIcon name={area.icon} className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 font-serif text-2xl font-semibold text-navy-900">
                    {area.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-2 text-sm font-medium leading-relaxed text-slate-800">
                    {area.summary}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {area.description}
                  </p>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectPracticeArea(area.title)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition group-hover:text-gold-600"
                    >
                      <span>Inquire About {area.title}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
}

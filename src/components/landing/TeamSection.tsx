import { motion } from 'framer-motion';
import { Linkedin, Mail, Share2, UserRound } from 'lucide-react';
import { useSiteContent } from '../../context/SiteContentContext';
import { FadeInSection } from './FadeInSection';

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

export function TeamSection() {
  const { content } = useSiteContent();
  const visibleMembers = content.teamMembers.filter((member) => member.enabled);

  return (
    <section id="team" className="border-b border-slate-200 bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeInSection className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-600">
            {content.teamSection.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-navy-900 sm:text-4xl">
            {content.teamSection.headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {content.teamSection.subheadline}
          </p>
        </FadeInSection>

        {visibleMembers.length === 0 ? (
          <div className="mt-12 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
            No team members are currently visible. Enable or add team profiles from the Client
            Portal.
          </div>
        ) : (
          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 'some' }}
            className={`mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 ${
              visibleMembers.length === 2
                ? 'lg:mx-auto lg:max-w-4xl lg:grid-cols-2'
                : visibleMembers.length === 4
                  ? 'lg:grid-cols-4'
                  : 'lg:grid-cols-3'
            }`}
          >
            {visibleMembers.map((member) => {
              const hasPhoto = Boolean(member.photoUrl?.trim());
              const hasSocials =
                Boolean(member.linkedinUrl?.trim()) ||
                Boolean(member.twitterUrl?.trim()) ||
                Boolean(member.email?.trim());

              return (
                <motion.article
                  key={member.id}
                  variants={cardVariants}
                  className="legal-card-shadow group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-gold-500/60 hover:shadow-xl"
                >
                  {/* Photo Frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-navy-900">
                    {hasPhoto ? (
                      <img
                        src={member.photoUrl}
                        alt={`${member.name} — ${member.role}`}
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="hero-patina-bg flex h-full w-full flex-col items-center justify-center px-6 text-center text-white">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-gold-400/60 bg-navy-950/60 text-gold-400">
                          <UserRound className="h-8 w-8" />
                        </div>
                        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-400">
                          Team Portrait
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Member Details */}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif text-lg font-semibold text-navy-900">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-gold-600">
                      {member.role}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {member.bio}
                    </p>

                    {/* Social & Direct Contact Links */}
                    {hasSocials && (
                      <div className="mt-5 flex items-center gap-2.5 border-t border-slate-100 pt-4">
                        {member.linkedinUrl?.trim() && (
                          <a
                            href={member.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on LinkedIn`}
                            title="LinkedIn"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-surface text-navy-900 transition hover:border-navy-900 hover:bg-navy-900 hover:text-gold-400"
                          >
                            <Linkedin className="h-4 w-4" />
                          </a>
                        )}
                        {member.twitterUrl?.trim() && (
                          <a
                            href={member.twitterUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} on X / Social`}
                            title="X / Social Profile"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-surface text-navy-900 transition hover:border-navy-900 hover:bg-navy-900 hover:text-gold-400"
                          >
                            <Share2 className="h-4 w-4" />
                          </a>
                        )}
                        {member.email?.trim() && (
                          <a
                            href={`mailto:${member.email}`}
                            aria-label={`Email ${member.name}`}
                            title={member.email}
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-surface px-3 text-xs font-semibold text-navy-900 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white"
                          >
                            <Mail className="h-3.5 w-3.5 text-gold-600" />
                            <span>Email</span>
                          </a>
                        )}
                      </div>
                    )}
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

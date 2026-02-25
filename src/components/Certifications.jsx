import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';
import SectionTitle from './SectionTitle.jsx';
import GlassCard from './GlassCard.jsx';
import { portfolioData } from '../data/portfolioData.js';

/**
 * Certifications renders a grid of certification cards with a
 * subtle gold-accented badge to indicate verified achievements.
 *
 * @returns {JSX.Element}
 */
const Certifications = () => {
  const { certifications } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = shouldReduceMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <div>
      <SectionTitle eyebrow={certifications.eyebrow} title={certifications.heading} />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certifications.items.map((item, index) => (
          <motion.div
            key={item.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
            variants={cardVariants}
            transition={{
              duration: 0.5,
              ease: 'easeOut',
              delay: shouldReduceMotion ? 0 : 0.06 * index
            }}
          >
            <GlassCard className="flex h-full flex-col justify-between bg-surface/95 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold text-textPrimary">
                    {item.name}
                  </p>
                  <p className="mt-1 text-sm text-textMuted">{item.issuer}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500/90 via-yellow-400/90 to-amber-300/90 px-2 py-1 text-[0.7rem] font-semibold text-slate-900 shadow-[0_0_22px_rgba(251,191,36,0.7)]">
                    <FiAward className="h-3.5 w-3.5" />
                    <span>{certifications.badgeLabel}</span>
                  </div>
                  <span className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-textMuted">
                    {item.status}
                  </span>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Certifications;


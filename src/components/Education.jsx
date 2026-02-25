import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SectionTitle from './SectionTitle.jsx';
import GlassCard from './GlassCard.jsx';
import { portfolioData } from '../data/portfolioData.js';

/**
 * Education displays a vertical timeline of academic history,
 * with an animated connector line and alternating cards.
 *
 * @returns {JSX.Element}
 */
const Education = () => {
  const { education } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = shouldReduceMotion
    ? { hidden: { opacity: 1, x: 0 }, visible: { opacity: 1, x: 0 } }
    : {
        hidden: (index) => ({
          opacity: 0,
          x: index % 2 === 0 ? -40 : 40
        }),
        visible: { opacity: 1, x: 0 }
      };

  return (
    <div>
      <SectionTitle eyebrow={education.eyebrow} title={education.heading} />
      <div className="relative mt-6 grid gap-8 md:grid-cols-[0.3fr_minmax(0,1.7fr)]">
        <div className="relative">
          <motion.div
            className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-secondary via-primary to-transparent"
            initial={{ scaleY: 0, transformOrigin: 'top' }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
          />
        </div>
        <div className="space-y-6">
          {education.items.map((item, index) => (
            <motion.div
              key={item.title}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.55 }}
              variants={cardVariants}
              transition={{
                duration: 0.5,
                ease: 'easeOut',
                delay: shouldReduceMotion ? 0 : 0.08 * index
              }}
            >
              <GlassCard className="relative overflow-hidden bg-surface/95 p-5 md:p-6">
                <div className="absolute left-0 top-0 h-1 w-20 bg-gradient-to-r from-primary to-secondary" />
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="font-display text-lg font-semibold text-textPrimary">
                      {item.title}
                    </p>
                    <p className="text-sm font-medium text-textMuted">
                      {item.institution}
                    </p>
                    <p className="mt-1 text-xs text-textMuted/80">
                      {item.detail}
                    </p>
                  </div>
                  <div className="flex flex-col items-start text-xs text-textMuted md:items-end">
                    <p className="font-medium uppercase tracking-[0.18em]">
                      {item.period}
                    </p>
                    {item.status === education.timelineLabelCurrent && (
                      <span className="mt-2 inline-flex items-center rounded-full bg-primary/15 px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-primary">
                        {education.timelineLabelCurrent}
                      </span>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Education;


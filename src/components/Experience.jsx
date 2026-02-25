import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiClock } from 'react-icons/fi';
import SectionTitle from './SectionTitle.jsx';
import GlassCard from './GlassCard.jsx';
import { portfolioData } from '../data/portfolioData.js';

/**
 * Experience presents a concise overview of relevant project-based
 * experience in a timeline-inspired card layout.
 *
 * @returns {JSX.Element}
 */
const Experience = () => {
  const { experience } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const listVariants = shouldReduceMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };

  return (
    <div>
      <SectionTitle eyebrow={experience.eyebrow} title={experience.heading} />
      <GlassCard className="relative overflow-hidden bg-surface/95 p-5 md:p-6">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0_0,rgba(129,140,248,0.22),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(56,189,248,0.18),transparent_55%)] opacity-60" />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">
              {experience.duration}
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-textPrimary">
              {experience.role}
            </h3>
          </div>
          <div className="flex items-start gap-2 text-xs text-textMuted md:text-sm">
            <FiClock className="mt-1 h-4 w-4 text-secondary" />
            <p>
              {experience.highlights[0]}
            </p>
          </div>
        </div>
        <motion.ul
          className="mt-4 space-y-1.5 text-sm text-textMuted"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
        >
          {experience.highlights.map((item, index) => (
            <motion.li
              key={item}
              className="flex items-start gap-2"
              variants={listVariants}
              transition={{
                duration: 0.5,
                ease: 'easeOut',
                delay: shouldReduceMotion ? 0 : 0.05 * index
              }}
            >
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary to-secondary" />
              <span>{item}</span>
            </motion.li>
          ))}
        </motion.ul>
      </GlassCard>
    </div>
  );
};

export default Experience;


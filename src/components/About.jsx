import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SectionTitle from './SectionTitle.jsx';
import GlassCard from './GlassCard.jsx';
import { portfolioData } from '../data/portfolioData.js';

/**
 * About presents a brief overview of the portfolio owner along with
 * stylized initials and quick statistics summarizing experience.
 *
 * @returns {JSX.Element}
 */
const About = () => {
  const { about, meta } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const statVariants = shouldReduceMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <div>
      <SectionTitle eyebrow={about.eyebrow} title={about.heading} />
      <div className="grid gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] md:items-center">
        <div className="relative">
          <GlassCard className="relative flex h-64 items-center justify-center overflow-hidden bg-surface/90">
            <motion.div
              className="absolute inset-8 rounded-full border border-dashed border-borderSubtle/70"
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      rotate: [0, 6, 0],
                      borderColor: [
                        'rgba(148,163,184,0.4)',
                        'rgba(94,234,212,0.7)',
                        'rgba(129,140,248,0.65)',
                        'rgba(148,163,184,0.4)'
                      ]
                    }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 16,
                      ease: 'linear',
                      repeat: Infinity
                    }
              }
            />
            <div className="relative flex flex-col items-center justify-center">
              <span className="bg-gradient-to-br from-primary via-indigo-400 to-secondary bg-clip-text font-display text-6xl font-semibold tracking-tight text-transparent md:text-7xl">
                {portfolioData.nav.logoInitials}
              </span>
              <span className="mt-3 text-xs font-medium uppercase tracking-[0.26em] text-textMuted">
                {meta.name}
              </span>
            </div>
          </GlassCard>
        </div>
        <div className="space-y-6 text-sm leading-relaxed text-textMuted sm:text-base">
          <p>{about.description}</p>
          <div className="grid gap-4 sm:grid-cols-3">
            {about.quickStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="rounded-2xl border border-borderSubtle/80 bg-surface/80 px-4 py-3"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.8 }}
                variants={statVariants}
                transition={{
                  duration: 0.45,
                  ease: 'easeOut',
                  delay: shouldReduceMotion ? 0 : 0.06 * index
                }}
              >
                <p className="font-display text-xl font-semibold text-textPrimary">
                  {stat.value}
                </p>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-textMuted">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-textMuted/80">{stat.helper}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;


import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiCode, FiCpu, FiStar } from 'react-icons/fi';
import SectionTitle from './SectionTitle.jsx';
import Badge from './Badge.jsx';
import GlassCard from './GlassCard.jsx';
import { portfolioData } from '../data/portfolioData.js';

/**
 * Skills showcases technical and soft skills grouped by category,
 * using animated badges and subtle motion.
 *
 * @returns {JSX.Element}
 */
const Skills = () => {
  const { skills } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const iconMap = {
    code: FiCode,
    terminal: FiCpu,
    sparkles: FiStar
  };

  const containerVariants = shouldReduceMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.08
          }
        }
      };

  const cardVariants = shouldReduceMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } };

  return (
    <div>
      <SectionTitle eyebrow={skills.eyebrow} title={skills.heading} />
      <motion.div
        className="grid gap-6 md:grid-cols-3"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={containerVariants}
      >
        {skills.categories.map((category, categoryIndex) => {
          const Icon = iconMap[category.icon];
          return (
            <motion.div
              key={category.id}
              variants={cardVariants}
              transition={{
                duration: 0.5,
                ease: 'easeOut',
                delay: shouldReduceMotion ? 0 : 0.05 * categoryIndex
              }}
            >
              <GlassCard className="flex h-full flex-col gap-4 bg-surface/95 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary/30 via-indigo-500/25 to-secondary/30 text-primary shadow-glow shadow-primary/40">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.22em] text-textMuted">
                        {category.label}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-textMuted/80">
                    {category.items.length} {skills.itemSuffix}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((skillLabel, index) => (
                    <Badge
                      key={skillLabel}
                      label={skillLabel}
                      index={index}
                    />
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default Skills;


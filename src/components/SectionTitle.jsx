import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * SectionTitle renders a consistent, animated heading block for each section,
 * including an optional eyebrow/label and an accent underline.
 *
 * @param {Object} props
 * @param {string} props.eyebrow - Small label displayed above the main title.
 * @param {string} props.title - The main section title text.
 * @returns {JSX.Element}
 */
const SectionTitle = ({ eyebrow, title }) => {
  const shouldReduceMotion = useReducedMotion();

  const container = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className="mb-10 md:mb-12"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      variants={container}
    >
      {eyebrow && (
        <div className="inline-flex items-center rounded-full border border-borderSubtle bg-surface/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-textMuted">
          {eyebrow}
        </div>
      )}
      <div className="mt-4 flex items-center gap-4">
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-textPrimary">
          {title}
        </h2>
        <div className="hidden flex-1 items-center md:flex">
          <span className="h-px w-full bg-gradient-to-r from-primary/80 via-secondary/70 to-transparent" />
        </div>
      </div>
    </motion.div>
  );
};

export default SectionTitle;


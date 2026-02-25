import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Badge displays a compact pill used for tech stacks and skill items.
 * It supports entrance and hover animations with subtle glow effects.
 *
 * @param {Object} props
 * @param {string} props.label - Text displayed inside the badge.
 * @param {number} [props.index] - Optional index for staggered animation delay.
 * @returns {JSX.Element}
 */
const Badge = ({ label, index = 0 }) => {
  const shouldReduceMotion = useReducedMotion();

  const baseVariants = shouldReduceMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : { hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } };

  return (
    <motion.span
      className="inline-flex items-center rounded-full border border-borderSubtle bg-surface/70 px-3 py-1 text-xs font-medium text-textMuted shadow-[0_0_0_1px_rgba(15,23,42,0.7)]"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8 }}
      variants={baseVariants}
      transition={{
        duration: 0.45,
        ease: 'easeOut',
        delay: shouldReduceMotion ? 0 : 0.05 * index
      }}
      whileHover={
        shouldReduceMotion
          ? undefined
          : {
              y: -2,
              boxShadow: '0 0 22px rgba(99,102,241,0.55)',
              borderColor: 'rgba(129,140,248,0.9)'
            }
      }
      whileTap={shouldReduceMotion ? undefined : { y: 0 }}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary to-secondary mr-2" />
      {label}
    </motion.span>
  );
};

export default Badge;


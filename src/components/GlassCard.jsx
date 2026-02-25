import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * GlassCard is a reusable glassmorphism-styled container with optional
 * hover elevation and glow, used throughout the site for cards and panels.
 *
 * @param {Object} props
 * @param {React.ReactNode} props.children - Card content.
 * @param {string} [props.className] - Additional Tailwind class names.
 * @param {boolean} [props.interactive=true] - Whether to animate on hover.
 * @returns {JSX.Element}
 */
const GlassCard = ({ children, className = '', interactive = true }) => {
  const shouldReduceMotion = useReducedMotion();

  const baseClasses =
    'glass-card rounded-2xl border border-borderSubtle/60 shadow-[0_18px_60px_rgba(15,23,42,0.7)]';

  const hoverProps = interactive && !shouldReduceMotion
    ? {
        whileHover: { y: -6, boxShadow: '0 22px 80px rgba(15,23,42,0.95)' },
        whileTap: { y: -2 }
      }
    : {};

  return (
    <motion.div
      {...hoverProps}
      className={`${baseClasses} ${className}`}
      transition={{ type: 'spring', stiffness: 220, damping: 20, mass: 0.9 }}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;


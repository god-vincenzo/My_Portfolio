import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * AnimatedButton renders a primary or secondary CTA with
 * consistent styling and motion interactions.
 *
 * @param {Object} props
 * @param {'primary' | 'secondary'} [props.variant='primary'] - Visual style variant.
 * @param {string} props.label - Button text label.
 * @param {() => void} [props.onClick] - Click handler for the button.
 * @param {string} [props.className] - Additional Tailwind class names.
 * @returns {JSX.Element}
 */
const AnimatedButton = ({ variant = 'primary', label, onClick, className = '' }) => {
  const shouldReduceMotion = useReducedMotion();

  const baseClasses =
    'inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm md:text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/80 focus-visible:ring-offset-2 focus-visible:ring-offset-background';

  const primaryClasses =
    'bg-gradient-to-r from-primary via-indigo-500 to-secondary text-white shadow-glow shadow-primary/40 border border-transparent';
  const secondaryClasses =
    'border border-borderSubtle bg-surface/80 text-textPrimary hover:border-primary/70 hover:bg-surface/90';

  const classes = `${baseClasses} ${
    variant === 'primary' ? primaryClasses : secondaryClasses
  } ${className}`;

  const motionProps = shouldReduceMotion
    ? {}
    : {
        whileHover: { y: -1, scale: 1.02 },
        whileTap: { scale: 0.98 }
      };

  return (
    <motion.button
      type="button"
      className={classes}
      onClick={onClick}
      {...motionProps}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
    >
      {label}
    </motion.button>
  );
};

export default AnimatedButton;


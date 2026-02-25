import React, { useEffect } from 'react';
import { Element } from 'react-scroll';
import { motion, useReducedMotion } from 'framer-motion';
import { useInView } from '../hooks/useInView.js';

/**
 * SectionWrapper provides consistent padding, max-width, and
 * scroll-triggered entrance animations for all primary sections.
 * It also reports when its content enters the viewport so that
 * the navigation bar can highlight the active section.
 *
 * @param {Object} props
 * @param {string} props.id - Unique section identifier used for scroll and active state.
 * @param {React.ReactNode} props.children - The content of the section.
 * @param {(id: string) => void} [props.onSectionInView] - Callback fired when the section becomes active.
 * @param {string} [props.className] - Additional Tailwind class names.
 */
const SectionWrapper = ({ id, children, onSectionInView, className = '' }) => {
  const shouldReduceMotion = useReducedMotion();
  const [ref, inView] = useInView({ threshold: 0.3 });

  useEffect(() => {
    if (inView && typeof onSectionInView === 'function') {
      onSectionInView(id);
    }
  }, [inView, id, onSectionInView]);

  const variants = shouldReduceMotion
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 }
      }
    : {
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0 }
      };

  return (
    <Element name={id} className="scroll-mt-24">
      <motion.section
        ref={ref}
        id={id}
        initial="visible"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={variants}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`py-20 md:py-24 px-6 sm:px-8 lg:px-12 max-w-6xl mx-auto ${className}`}
      >
        {children}
      </motion.section>
    </Element>
  );
};

export default SectionWrapper;


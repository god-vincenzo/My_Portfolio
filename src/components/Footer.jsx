import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { Link as ScrollLink } from 'react-scroll';
import { portfolioData } from '../data/portfolioData.js';

/**
 * Footer renders a minimal, centered footer with navigation links,
 * social icons, and attribution text.
 *
 * @returns {JSX.Element}
 */
const Footer = () => {
  const { footer, nav } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const socialIconMap = {
    github: FiGithub,
    linkedin: FiLinkedin,
    email: FiMail
  };

  return (
    <footer className="mt-12 border-t border-borderSubtle/70 bg-gradient-to-t from-surface/95 via-background/95 to-transparent">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-8 sm:px-8 lg:px-12">
        <div className="flex items-center gap-2 text-sm text-textPrimary">
          <span className="font-display font-semibold">
            {footer.nameLabel}
          </span>
          <span className="h-1 w-1 rounded-full bg-secondary" />
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-textMuted">
          {nav.sections.map((section) => (
            <ScrollLink
              key={section.id}
              to={section.id}
              smooth
              duration={450}
              offset={-96}
              className="cursor-pointer rounded-full px-3 py-1 hover:bg-surface/80 hover:text-textPrimary"
            >
              {section.label}
            </ScrollLink>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {nav.social.map((item) => {
            const Icon = socialIconMap[item.id];
            return (
              <motion.a
                key={item.id}
                href={item.href}
                target={item.id === 'email' ? undefined : '_blank'}
                rel={item.id === 'email' ? undefined : 'noreferrer'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-borderSubtle/80 bg-surface/80 text-textMuted hover:border-primary/80 hover:text-primary"
                aria-label={item.label}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : { y: -2, boxShadow: '0 0 24px rgba(129,140,248,0.75)' }
                }
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              >
                <Icon className="h-4 w-4" />
              </motion.a>
            );
          })}
        </div>
        <p className="text-center text-[0.7rem] text-textMuted">
          {footer.builtWith}
        </p>
      </div>
    </footer>
  );
};

export default Footer;


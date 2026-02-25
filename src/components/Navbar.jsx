import React, { useEffect, useState } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { motion, useReducedMotion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData.js';

/**
 * Navbar renders the fixed top navigation bar with section links, logo,
 * social icons, and a mobile drawer. It highlights the active section
 * using data from Intersection Observer via the parent component.
 *
 * @param {Object} props
 * @param {string} props.activeSection - Currently active section id.
 * @returns {JSX.Element}
 */
const Navbar = ({ activeSection }) => {
  const { nav } = portfolioData;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleResize = () => setIsOpen(false);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  const socialIconMap = {
    github: FiGithub,
    linkedin: FiLinkedin,
    email: FiMail
  };

  const navVariants = shouldReduceMotion
    ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }
    : { hidden: { opacity: 0, y: -16 }, visible: { opacity: 1, y: 0 } };

  return (
    <motion.header
      initial="hidden"
      animate="visible"
      variants={navVariants}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-40"
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8 ${
          isScrolled ? 'mt-2' : 'mt-3'
        }`}
      >
        <div
          className={`nav-backdrop flex w-full items-center justify-between rounded-2xl border ${
            isScrolled ? 'border-borderSubtle/70' : 'border-transparent'
          } px-4 py-2.5 shadow-[0_18px_60px_rgba(15,23,42,0.85)] backdrop-blur-md`}
        >
          <div className="flex items-center gap-3">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-borderSubtle/60 bg-surface/60 shadow-[0_0_25px_rgba(99,102,241,0.65)]">
              <span className="font-display text-lg font-semibold tracking-tight text-textPrimary">
                {nav.logoInitials}
              </span>
              <span className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-tr from-primary/50 via-secondary/30 to-transparent opacity-50 mix-blend-screen" />
            </div>
            <div className="hidden flex-col sm:flex">
              <span className="font-medium text-xs uppercase tracking-[0.32em] text-textMuted">
                {nav.portfolioLabel}
              </span>
              <span className="font-display text-sm font-semibold text-textPrimary">
                {portfolioData.meta.name}
              </span>
            </div>
          </div>

          <nav className="hidden items-center gap-8 md:flex">
            <div className="flex items-center gap-1 text-xs font-medium">
              {nav.sections.map((section) => (
                <ScrollLink
                  key={section.id}
                  to={section.id}
                  spy
                  smooth
                  duration={450}
                  offset={-96}
                  className={`cursor-pointer rounded-full px-3 py-1 transition-colors ${
                    activeSection === section.id
                      ? 'bg-primary/20 text-textPrimary'
                      : 'text-textMuted hover:text-textPrimary'
                  }`}
                >
                  {section.label}
                </ScrollLink>
              ))}
            </div>
            <div className="flex items-center gap-3">
              {nav.social.map((item) => {
                const Icon = socialIconMap[item.id];
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    target={item.id === 'email' ? undefined : '_blank'}
                    rel={item.id === 'email' ? undefined : 'noreferrer'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-borderSubtle/70 bg-surface/70 text-textMuted hover:border-primary/80 hover:text-primary"
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : {
                            scale: 1.05,
                            boxShadow: '0 0 30px rgba(94,234,212,0.65)'
                          }
                    }
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                    aria-label={item.label}
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-borderSubtle/80 bg-surface/60 p-2 text-textMuted hover:text-textPrimary md:hidden"
            aria-label={nav.toggleLabel}
            aria-expanded={isOpen}
          >
            <span className="sr-only">{nav.toggleLabel}</span>
            <div className="flex flex-col gap-1.5">
              <span
                className={`h-0.5 w-4 rounded-full bg-current transition-transform ${
                  isOpen ? 'translate-y-1 rotate-45' : ''
                }`}
              />
              <span
                className={`h-0.5 w-4 rounded-full bg-current transition-opacity ${
                  isOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`h-0.5 w-4 rounded-full bg-current transition-transform ${
                  isOpen ? '-translate-y-1 -rotate-45' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6 lg:px-8 md:hidden">
          <div className="nav-backdrop rounded-2xl border border-borderSubtle/80 p-4 shadow-[0_18px_60px_rgba(15,23,42,0.95)] backdrop-blur-xl">
            <nav className="flex flex-col gap-2 text-sm font-medium">
              {nav.sections.map((section) => (
                <ScrollLink
                  key={section.id}
                  to={section.id}
                  spy
                  smooth
                  duration={450}
                  offset={-96}
                  onClick={() => setIsOpen(false)}
                  className={`cursor-pointer rounded-xl px-3 py-2 ${
                    activeSection === section.id
                      ? 'bg-primary/20 text-textPrimary'
                      : 'text-textMuted hover:bg-surface/80 hover:text-textPrimary'
                  }`}
                >
                  {section.label}
                </ScrollLink>
              ))}
            </nav>
            <div className="mt-4 flex items-center gap-3">
              {nav.social.map((item) => {
                const Icon = socialIconMap[item.id];
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.id === 'email' ? undefined : '_blank'}
                    rel={item.id === 'email' ? undefined : 'noreferrer'}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-borderSubtle/80 bg-surface/70 text-textMuted hover:border-primary/80 hover:text-primary"
                    aria-label={item.label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </motion.header>
  );
};

export default Navbar;


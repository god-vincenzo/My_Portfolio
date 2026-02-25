import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiMapPin, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import AnimatedButton from './AnimatedButton.jsx';
import GlassCard from './GlassCard.jsx';
import { portfolioData } from '../data/portfolioData.js';

/**
 * Hero renders the landing section with animated gradient mesh background,
 * introductory text, typewriter-style title rotation, and social links.
 *
 * @returns {JSX.Element}
 */
const Hero = () => {
  const { meta, hero, nav } = portfolioData;
  const shouldReduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayText, setDisplayText] = useState(hero.titles[0]);

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayText(hero.titles[0]);
      return;
    }

    let timeoutId;
    let charIndex = 0;

    const typeNext = () => {
      const fullText = hero.titles[currentIndex];
      setDisplayText(fullText.slice(0, charIndex + 1));

      if (charIndex < fullText.length - 1) {
        charIndex += 1;
        timeoutId = setTimeout(typeNext, 80);
      } else {
        timeoutId = setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % hero.titles.length);
          setDisplayText('');
        }, 1600);
      }
    };

    typeNext();

    return () => {
      clearTimeout(timeoutId);
    };
  }, [currentIndex, hero.titles, shouldReduceMotion]);

  const handleScrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const socialIconMap = {
    github: FiGithub,
    linkedin: FiLinkedin,
    email: FiMail
  };

  return (
    <section
      id="hero-viewport"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="gradient-mesh animate-gradient-mesh absolute inset-[-20%] opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_0_0,rgba(148,163,184,0.18),transparent_55%),radial-gradient(circle_at_100%_0,rgba(56,189,248,0.14),transparent_50%),radial-gradient(circle_at_50%_100%,rgba(30,64,175,0.35),transparent_55%)] opacity-60" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.88),rgba(15,23,42,0.92))]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(15,23,42,0.3),rgba(15,23,42,0.98))]" />
        <div className="absolute inset-x-10 top-28 grid h-64 grid-cols-12 gap-2 opacity-[0.08]">
          {Array.from({ length: 80 }).map((_, index) => (
            <div
              // eslint-disable-next-line react/no-array-index-key
              key={index}
              className="h-px w-full bg-[radial-gradient(circle_at_center,rgba(148,163,184,0.9),transparent_70%)]"
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-6 pt-28 pb-16 sm:px-8 md:flex-row md:items-center md:gap-12 lg:px-12 lg:pt-32">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 rounded-full border border-borderSubtle/80 bg-surface/70 px-3 py-1 text-xs font-medium text-textMuted shadow-[0_12px_40px_rgba(15,23,42,0.9)]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-primary to-secondary" />
            <span>{hero.greeting}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: 'easeOut' }}
            className="font-display text-4xl leading-tight tracking-tight text-textPrimary sm:text-5xl md:text-6xl lg:text-[3.6rem]"
          >
            <span className="block">{meta.name}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
            className="space-y-3"
          >
            <p className="inline-flex items-center justify-center gap-2 text-sm font-medium uppercase tracking-[0.26em] text-textMuted sm:justify-start">
              <FiMapPin className="h-4 w-4 text-secondary" />
              <span>{meta.location}</span>
            </p>
            <div className="inline-flex items-center justify-center rounded-full border border-borderSubtle bg-surface/70 px-4 py-2 text-sm text-textMuted sm:justify-start">
              <span className="mr-2 text-xs uppercase tracking-[0.24em] text-primary">
                {hero.profileCard.focusLabel}
              </span>
              <span className="font-medium text-textPrimary">
                {displayText}
                {!shouldReduceMotion && (
                  <span className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-secondary/80 align-middle" />
                )}
              </span>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
            className="max-w-xl text-sm leading-relaxed text-textMuted sm:text-base"
          >
            {hero.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.8, ease: 'easeOut' }}
            className="flex flex-wrap items-center justify-center gap-4 sm:justify-start"
          >
            <AnimatedButton
              variant="primary"
              label={hero.primaryCta.label}
              onClick={() => handleScrollTo(hero.primaryCta.targetId)}
            />
            <AnimatedButton
              variant="secondary"
              label={hero.secondaryCta.label}
              onClick={() => handleScrollTo(hero.secondaryCta.targetId)}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1, ease: 'easeOut' }}
            className="mt-3 flex flex-col items-center gap-3 sm:mt-4 sm:flex-row sm:items-center"
          >
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-textMuted">
              {hero.socialIntro}
            </span>
            <div className="flex items-center gap-3">
              {nav.social.map((item, index) => {
                const Icon = socialIconMap[item.id];
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    target={item.id === 'email' ? undefined : '_blank'}
                    rel={item.id === 'email' ? undefined : 'noreferrer'}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-borderSubtle/80 bg-surface/80 text-textMuted hover:border-secondary/70 hover:text-secondary"
                    aria-label={item.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 1 + index * 0.08,
                      ease: 'easeOut'
                    }}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : {
                            y: -2,
                            boxShadow: '0 0 26px rgba(45,212,191,0.7)'
                          }
                    }
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>

        <div className="hidden flex-1 md:block">
          <GlassCard className="relative h-[320px] w-full max-w-sm overflow-hidden bg-surface/90 p-6">
            <div className="pointer-events-none absolute inset-0">
              <div className="animate-float-slow absolute -left-10 top-8 h-40 w-40 rounded-full bg-primary/40 blur-3xl" />
              <div className="animate-float-slow absolute right-[-40px] top-1/3 h-56 w-56 rounded-full bg-secondary/30 blur-3xl" />
              <div className="absolute inset-4 rounded-3xl border border-dashed border-borderSubtle/70" />
            </div>
            <div className="relative flex h-full flex-col justify-between">
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-[0.26em] text-textMuted">
                  {hero.profileCard.title}
                </p>
                <p className="font-display text-xl font-semibold text-textPrimary">
                  {meta.name}
                </p>
                <p className="text-xs text-textMuted">{meta.location}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs text-textMuted">
                <div className="rounded-xl bg-surface/70 p-3">
                  <p className="text-[0.65rem] uppercase tracking-[0.26em] text-primary">
                    {hero.profileCard.focusLabel}
                  </p>
                  <p className="mt-1 text-textPrimary">
                    {hero.titles[1]}
                  </p>
                </div>
                <div className="rounded-xl bg-surface/70 p-3">
                  <p className="text-[0.65rem] uppercase tracking-[0.26em] text-secondary">
                    {hero.profileCard.interestLabel}
                  </p>
                  <p className="mt-1 text-textPrimary">
                    {hero.titles[2]}
                  </p>
                </div>
                <div className="col-span-2 rounded-xl bg-surface/80 p-3">
                  <p className="text-[0.65rem] uppercase tracking-[0.26em] text-textMuted">
                    {hero.profileCard.missionLabel}
                  </p>
                  <p className="mt-1 text-xs text-textPrimary">
                    {hero.tagline}
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

export default Hero;


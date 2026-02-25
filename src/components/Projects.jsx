import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiCheckCircle, FiExternalLink } from 'react-icons/fi';
import SectionTitle from './SectionTitle.jsx';
import GlassCard from './GlassCard.jsx';
import Badge from './Badge.jsx';
import { portfolioData } from '../data/portfolioData.js';

/**
 * Projects showcases featured work in a responsive grid, with
 * glassmorphism cards and interactive 3D tilt effects.
 *
 * @returns {JSX.Element}
 */
const Projects = () => {
  const { projects } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const cardHoverProps = shouldReduceMotion
    ? {}
    : {
        whileHover: {
          y: -6,
          rotateX: -4,
          rotateY: 4,
          boxShadow: '0 26px 80px rgba(15,23,42,0.95)'
        },
        whileTap: { y: -2, rotateX: 0, rotateY: 0 }
      };

  return (
    <div>
      <SectionTitle eyebrow={projects.eyebrow} title={projects.heading} />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.items.map((project, projectIndex) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{
              duration: 0.6,
              ease: 'easeOut',
              delay: shouldReduceMotion ? 0 : 0.08 * projectIndex
            }}
          >
            <GlassCard
              interactive={false}
              className="relative h-full overflow-hidden bg-surface/95 p-5"
            >
              <motion.div
                className="absolute inset-0 bg-[radial-gradient(circle_at_0_0,rgba(99,102,241,0.22),transparent_55%),radial-gradient(circle_at_100%_100%,rgba(34,211,238,0.2),transparent_55%)] opacity-60"
                {...cardHoverProps}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
              <div className="relative flex h-full flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-semibold text-textPrimary">
                      {project.title}
                    </p>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {project.techStack.map((tech, index) => (
                        <Badge key={tech} label={tech} index={index} />
                      ))}
                    </div>
                  </div>
                </div>
                <ul className="mt-1 space-y-1.5 text-sm text-textMuted">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2"
                    >
                      <FiCheckCircle className="mt-0.5 h-4 w-4 text-secondary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex items-center justify-between pt-1 text-xs text-textMuted">
                  <span>{projects.repositoryLabel}</span>
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-borderSubtle/80 bg-surface/80 px-3 py-1.5 text-xs font-medium text-textPrimary hover:border-primary/80"
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : {
                            x: 2,
                            boxShadow: '0 0 26px rgba(99,102,241,0.75)'
                          }
                    }
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  >
                    <FiExternalLink className="h-3.5 w-3.5" />
                    <span>{projects.githubCtaLabel}</span>
                  </motion.a>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;


import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import SectionTitle from './SectionTitle.jsx';
import GlassCard from './GlassCard.jsx';
import AnimatedButton from './AnimatedButton.jsx';
import { portfolioData } from '../data/portfolioData.js';

/**
 * Contact renders contact details and a UI-only contact form with
 * animated submit and success states.
 *
 * @returns {JSX.Element}
 */
const Contact = () => {
  const { contact } = portfolioData;
  const shouldReduceMotion = useReducedMotion();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const iconMap = {
    email: FiMail,
    phone: FiPhone,
    location: FiMapPin
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setIsSubmitted(false);

    window.setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 900);
  };

  const fieldClassName =
    'w-full rounded-2xl border border-borderSubtle/80 bg-surface/80 px-3.5 py-2.5 text-sm text-textPrimary placeholder:text-textMuted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/80 focus-visible:ring-offset-2 focus-visible:ring-offset-background';

  return (
    <div>
      <SectionTitle eyebrow={contact.eyebrow} title={contact.heading} />
      <div className="grid gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)] md:items-start">
        <GlassCard className="space-y-5 bg-surface/95 p-5">
          <p className="text-sm leading-relaxed text-textMuted">
            {contact.intro}
          </p>
          <div className="space-y-3 text-sm text-textMuted">
            {contact.infoItems.map((item) => {
              const Icon = iconMap[item.id];
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-surface/90 text-secondary">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.22em] text-textMuted">
                      {item.label}
                    </p>
                    <p className="text-sm text-textPrimary">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-textMuted/80">
            {contact.form.helperNote}
          </p>
        </GlassCard>

        <GlassCard className="bg-surface/95 p-5">
          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="name"
                  className="text-xs font-medium uppercase tracking-[0.22em] text-textMuted"
                >
                  {contact.form.nameLabel}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className={fieldClassName}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="text-xs font-medium uppercase tracking-[0.22em] text-textMuted"
                >
                  {contact.form.emailLabel}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={fieldClassName}
                  required
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="subject"
                className="text-xs font-medium uppercase tracking-[0.22em] text-textMuted"
              >
                {contact.form.subjectLabel}
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                className={fieldClassName}
                required
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="message"
                className="text-xs font-medium uppercase tracking-[0.22em] text-textMuted"
              >
                {contact.form.messageLabel}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                className={fieldClassName}
                required
              />
            </div>
            <div className="flex flex-col items-start gap-3 pt-1">
              <AnimatedButton
                variant="primary"
                label={
                  isSubmitting
                    ? `${contact.form.submitLabel}...`
                    : contact.form.submitLabel
                }
              />
              <p className="text-xs text-textMuted/80">
                {/* Integrate EmailJS, Formspree, or a custom backend here to handle submissions. */}
                {contact.form.integrationNote}
              </p>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-3 py-1 text-xs font-medium text-secondary"
                >
                  <FiCheckCircle className="h-4 w-4" />
                  <span>{contact.form.successMessage}</span>
                </motion.div>
              )}
            </div>
          </form>
        </GlassCard>
      </div>
    </div>
  );
};

export default Contact;


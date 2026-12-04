import React from 'react';
import { motion } from 'motion/react';
import { theme, bgImage } from '../theme';
import { FloralDivider } from './Ornament';
import { getGuestFromPath } from '../wedding';

/** Personalised invitation card, shown only when the link carries a guest name (e.g. /Mr.%20Sanjaya). */
export const GuestInvite: React.FC = () => {
  const guest = getGuestFromPath(window.location.pathname);
  if (!guest) return null;

  return (
    <section aria-label="Your invitation" className="relative px-6 py-16 sm:py-20 overflow-hidden text-center" style={bgImage('/bg/opt/bg-silk.webp', 0.25)}>
      <motion.div
        className="relative mx-auto w-full max-w-md p-1.5 rounded-md"
        style={{ background: `linear-gradient(135deg, ${theme.gold}, #F3E3BD 45%, ${theme.beige})`, boxShadow: '0 24px 50px -20px rgba(120,90,40,0.45), 0 0 40px rgba(212,175,98,0.3)' }}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <div className="relative rounded-[4px] px-6 sm:px-10 py-6 sm:py-7" style={{ background: theme.pearl, outline: `1px solid ${theme.gold}`, outlineOffset: '-7px' }}>
          <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.45em] font-sans font-medium" style={{ color: theme.inkSoft }}>
            We cordially invite
          </p>
          <div className="flex justify-center my-2"><FloralDivider className="w-full max-w-[150px]" /></div>
          <p
            className="guest-name font-display italic font-medium leading-tight break-words py-1"
            style={{ fontSize: 'clamp(2.1rem, 9vw, 3.25rem)' }}
          >
            {guest}
          </p>
          <div className="flex justify-center my-2"><FloralDivider className="w-full max-w-[150px]" /></div>
          <p className="text-sm sm:text-base font-display italic" style={{ color: theme.ink }}>
            to celebrate our special day with us.
          </p>
        </div>
      </motion.div>

    </section>
  );
};

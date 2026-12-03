import React from 'react';
import { motion } from 'motion/react';
import { theme } from '../theme';
import { FloralDivider } from './Ornament';
import { getGuestFromPath } from '../wedding';

export const HeroContent: React.FC = () => {
  const guest = getGuestFromPath(window.location.pathname);

  return (
    <section aria-label="Hero — Save the Date" className="relative min-h-[100dvh] overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0">
        <img
          src="/my/opt/photo-2.webp"
          alt="Harsha and Mithushi"
          className="h-full w-full object-cover object-[center_20%]"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          style={{ filter: 'brightness(0.78) saturate(0.92) sepia(0.08)' }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 85% 70% at 50% 55%, rgba(40,30,18,0.10) 0%, rgba(40,30,18,0.55) 100%),
                         linear-gradient(180deg, rgba(40,30,18,0.45) 0%, rgba(40,30,18,0) 30%, rgba(40,30,18,0.05) 65%, rgba(245,240,230,0.95) 100%)`,
          }}
        />
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6 sm:px-10 py-24 max-w-2xl mx-auto w-full"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      >
        <p className="font-serif text-2xl sm:text-3xl mb-2" style={{ color: theme.pearl, textShadow: '0 2px 24px rgba(0,0,0,0.35)' }}>
          Save the Date
        </p>
        <p className="text-[10px] uppercase tracking-[0.55em] mb-10 sm:mb-12 font-sans" style={{ color: 'rgba(255,253,247,0.75)' }}>
          2027
        </p>

        <h1 className="font-display font-light italic leading-[0.95] tracking-wide" style={{ fontSize: 'clamp(2.6rem, 11vw, 5.75rem)', color: theme.pearl, textShadow: '0 2px 40px rgba(0,0,0,0.45)' }}>
          Harsha
        </h1>
        <p className="font-serif leading-none select-none" style={{ fontSize: 'clamp(3.25rem, 12vw, 6rem)', color: theme.gold, textShadow: '0 2px 30px rgba(0,0,0,0.35)', margin: '0.05em 0' }}>
          &amp;
        </p>
        <h1 className="font-display font-light italic leading-[0.95] tracking-wide" style={{ fontSize: 'clamp(2.6rem, 11vw, 5.75rem)', color: theme.pearl, textShadow: '0 2px 40px rgba(0,0,0,0.45)' }}>
          Mithushi
        </h1>

        <div className="mt-9 sm:mt-11 mb-6 sm:mb-7 flex justify-center w-full">
          <FloralDivider className="w-full max-w-[220px]" />
        </div>

        <p className="text-sm sm:text-base font-light leading-snug font-sans tracking-wide" style={{ color: theme.pearl, textShadow: '0 1px 12px rgba(0,0,0,0.4)' }}>
          Wednesday, 27th of January 2027
        </p>
        <p className="mt-2 text-xs sm:text-sm font-light font-sans tracking-[0.2em] uppercase" style={{ color: '#F3E3BD', textShadow: '0 1px 12px rgba(0,0,0,0.4)' }}>
          Saminro Grand Palace
        </p>

        {guest && (
          <motion.div
            className="mt-10 px-7 py-5 rounded-sm max-w-md"
            style={{ background: 'rgba(255,253,247,0.14)', border: '1px solid rgba(212,175,98,0.7)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)' }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            <p className="text-[10px] uppercase tracking-[0.4em] font-sans" style={{ color: 'rgba(255,253,247,0.85)' }}>We cordially invite</p>
            <p className="font-display italic my-1.5 break-words" style={{ fontSize: 'clamp(1.6rem, 6vw, 2.4rem)', color: '#F3E3BD', textShadow: '0 2px 18px rgba(0,0,0,0.4)' }}>{guest}</p>
            <p className="text-xs sm:text-sm font-light font-sans" style={{ color: 'rgba(255,253,247,0.9)' }}>to celebrate our special day with us.</p>
          </motion.div>
        )}
      </motion.div>

      <motion.div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5"
        aria-hidden="true"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
      >
        <div className="w-px h-7" style={{ background: `linear-gradient(180deg, transparent, ${theme.goldDeep})` }} />
        <svg width="14" height="8" viewBox="0 0 14 8" fill="none">
          <path d="M1 1L7 7L13 1" stroke={theme.goldDeep} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  );
};

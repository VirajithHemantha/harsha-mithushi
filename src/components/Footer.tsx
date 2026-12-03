import React from 'react';
import { theme, bgImage } from '../theme';
import { DiamondRule, FloralDivider } from './Ornament';

export const Footer: React.FC = () => {
  return (
    <footer aria-label="Footer" className="relative py-20 sm:py-28 px-6 text-center overflow-hidden" style={{ ...bgImage('/bg/opt/bg-silk.webp', 0.3), backgroundPosition: 'center bottom', borderTop: `1px solid ${theme.gold}55` }}>
      <div className="relative mx-auto max-w-lg">
        <div className="mb-7"><DiamondRule /></div>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mb-4" style={{ color: theme.goldDeep }}>
          With Love, Until Then
        </h2>
        <p className="font-sans text-[11px] font-light tracking-[0.35em] uppercase mb-7" style={{ color: theme.inkSoft }}>
          27 . 01 . 2027
        </p>

        <div className="flex justify-center"><FloralDivider /></div>

        <p className="font-display mt-6 text-lg sm:text-xl font-light italic" style={{ color: theme.goldDeep }}>
          Harsha &amp; Mithushi
        </p>

        <p className="text-xs mt-10 font-sans tracking-wider" style={{ color: theme.inkSoft }}>
          Want a beautiful wedding website like this? Create yours with{' '}
          <a
            target="_blank"
            rel="noreferrer"
            href="https://wa.me/94707819074"
            className="underline underline-offset-2 font-semibold transition-colors text-[#A8823F] hover:text-[#4A3E30]"
          >
            invitemint
          </a>
        </p>
      </div>
    </footer>
  );
};

import React, { useState, useEffect } from 'react';
import { differenceInDays, differenceInHours, differenceInMinutes, differenceInSeconds } from 'date-fns';
import { theme, bgImage } from '../theme';
import { DiamondRule, FloralDivider } from './Ornament';

interface CountdownProps {
  targetDate: Date;
}

export const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTimeLeft({
        days: Math.max(0, differenceInDays(targetDate, now)),
        hours: Math.max(0, differenceInHours(targetDate, now) % 24),
        minutes: Math.max(0, differenceInMinutes(targetDate, now) % 60),
        seconds: Math.max(0, differenceInSeconds(targetDate, now) % 60),
      });
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const items = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section aria-label="Countdown" id="countdown" className="relative py-20 sm:py-28 px-6 overflow-hidden" style={bgImage('/bg/opt/bg-silk.webp', 0.2)}>
      <div className="flex justify-center mb-10 sm:mb-14">
        <FloralDivider />
      </div>

      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl mb-4" style={{ color: theme.goldDeep }}>
          Until We Say I Do
        </h2>
        <div className="mb-10 sm:mb-12">
          <DiamondRule />
        </div>

        <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-2xl mx-auto">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-2 py-5 sm:py-7 rounded-2xl"
              style={{ background: theme.pearl, border: `1px solid ${theme.gold}66`, boxShadow: '0 10px 30px -14px rgba(168,130,63,0.35)' }}
            >
              <span className="font-display text-4xl sm:text-5xl md:text-6xl font-light leading-none" style={{ color: theme.goldDeep, fontVariantNumeric: 'tabular-nums' }}>
                {String(item.value).padStart(2, '0')}
              </span>
              <div className="w-8 h-px" style={{ background: theme.gold }} />
              <span className="text-[8px] sm:text-[10px] uppercase tracking-[0.3em] font-sans" style={{ color: theme.inkSoft }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

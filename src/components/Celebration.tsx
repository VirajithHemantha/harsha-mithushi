import React from 'react';
import { motion } from 'motion/react';
import { MapPin, CalendarDays, Clock } from 'lucide-react';
import { theme } from '../theme';
import { DiamondRule, FloralCorners, FloralDivider } from './Ornament';

const VENUE_NAME = 'Saminro Grand Palace';
const VENUE_ADDRESS = '287 Makola Road, Kiribathgoda';
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${VENUE_NAME}, ${VENUE_ADDRESS}`)}`;

const timeline = [
  { time: '9:00 AM', title: 'Guest Arrival' },
  { time: '9:00 AM', title: 'Wedding Ceremony' },
  { time: '10:00 AM', title: 'Blessings & Photography' },
  { time: '10:30 AM', title: 'Group Photographs' },
  { time: '11:00 AM', title: 'Celebrations & Reception' },
  { time: '12:00 PM', title: 'Lunch & Entertainment' },
  { time: '3:30 PM', title: 'Thank You & Farewell' },
];

const cardStyle: React.CSSProperties = {
  background: theme.pearl,
  border: `1px solid ${theme.gold}80`,
  boxShadow: '0 18px 40px -22px rgba(168,130,63,0.45)',
};

export const Celebration: React.FC = () => {
  return (
    <section aria-label="Celebration details" id="celebration" className="relative py-20 sm:py-28 px-6 overflow-hidden" style={{ background: theme.pearl }}>
      <div className="relative mx-auto max-w-4xl">
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl" style={{ color: theme.goldDeep }}>
            The Celebration
          </h2>
          <div className="flex justify-center mt-4">
            <FloralDivider />
          </div>
        </motion.div>

        {/* Photo banner */}
        <motion.div
          className="mb-14 sm:mb-16"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className="relative overflow-hidden mx-auto max-w-2xl rounded-t-[10rem] p-2" style={{ background: theme.ivory, border: `1.5px solid ${theme.gold}` }}>
            <div className="aspect-[4/3] w-full overflow-hidden rounded-t-[9.5rem]">
              <img src="/my/opt/photo-3.webp" alt="Harsha and Mithushi" className="h-full w-full object-cover object-[center_40%]" loading="lazy" decoding="async" />
            </div>
          </div>
        </motion.div>

        {/* Date / time / venue card */}
        <motion.div
          className="relative max-w-xl mx-auto p-8 sm:p-10 text-center rounded-sm"
          style={cardStyle}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <FloralCorners />
          <h3 className="font-display text-2xl sm:text-3xl font-light italic mb-3" style={{ color: theme.goldDeep }}>Wedding Day</h3>
          <div className="mb-6"><DiamondRule /></div>

          <div className="space-y-4 font-sans" style={{ color: theme.ink }}>
            <p className="flex items-center justify-center gap-2 text-sm sm:text-base">
              <CalendarDays className="w-4 h-4" style={{ color: theme.goldDeep }} />
              Wednesday, 27th January 2027
            </p>
            <p className="font-display text-3xl sm:text-4xl tracking-[0.12em]" style={{ color: theme.goldDeep }}>2027.01.27</p>
            <p className="flex items-center justify-center gap-2 text-sm sm:text-base">
              <Clock className="w-4 h-4" style={{ color: theme.goldDeep }} />
              9.00 AM to 4.00 PM
            </p>
            <div className="pt-2">
              <p className="font-serif text-xl sm:text-2xl" style={{ color: theme.ink }}>{VENUE_NAME}</p>
              <p className="mt-1 flex items-center justify-center gap-1.5 text-xs sm:text-sm uppercase tracking-[0.18em]" style={{ color: theme.inkSoft }}>
                <MapPin className="w-3.5 h-3.5" style={{ color: theme.goldDeep }} />
                {VENUE_ADDRESS}
              </p>
            </div>
          </div>

          <a
            href={MAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-sans text-[11px] uppercase tracking-[0.3em] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98]"
            style={{ background: `linear-gradient(135deg, ${theme.gold} 0%, ${theme.beige} 100%)`, color: theme.pearl }}
          >
            <MapPin className="w-4 h-4" />
            Location
          </a>
        </motion.div>

        {/* Event timeline */}
        <motion.div
          className="mt-20 sm:mt-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-10 sm:mb-12">
            <h3 className="font-serif text-3xl sm:text-4xl" style={{ color: theme.goldDeep }}>Event Timeline</h3>
            <div className="mt-4"><DiamondRule /></div>
          </div>

          <ol className="relative mx-auto max-w-xl">
            <div className="absolute left-[5.5rem] sm:left-1/2 top-2 bottom-2 w-px sm:-translate-x-1/2" style={{ background: `linear-gradient(180deg, transparent, ${theme.gold}, transparent)` }} aria-hidden="true" />
            {timeline.map((item, i) => (
              <motion.li
                key={item.title}
                className="relative grid grid-cols-[5.5rem_1fr] sm:grid-cols-[1fr_auto_1fr] items-center gap-x-5 sm:gap-x-8 py-4"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <span className="font-display italic text-lg sm:text-2xl text-right pr-4 sm:pr-0" style={{ color: theme.goldDeep }}>{item.time}</span>
                <span className="absolute left-[5.5rem] top-1/2 -translate-y-1/2 sm:static sm:translate-y-0 -translate-x-1/2 sm:translate-x-0 w-3 h-3 rotate-45" style={{ background: theme.pearl, border: `1.5px solid ${theme.gold}` }} aria-hidden="true" />
                <span className="font-sans text-sm sm:text-base pl-1 sm:pl-0" style={{ color: theme.ink }}>{item.title}</span>
              </motion.li>
            ))}
          </ol>
        </motion.div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="mb-4"><DiamondRule /></div>
          <p className="text-xs font-light font-sans">
            <span className="text-[10px] uppercase tracking-[0.42em]" style={{ color: theme.goldDeep }}>Dress code</span>
            <span className="mx-2 opacity-40" aria-hidden="true">·</span>
            <span style={{ color: theme.inkSoft }}>Come as you feel your best! Your presence is all that matters to us 🤍</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

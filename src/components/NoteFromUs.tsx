import React from 'react';
import { motion } from 'motion/react';
import { theme } from '../theme';
import { DiamondRule, FloralDivider } from './Ornament';

const families = [
  {
    name: 'Harsha',
    relation: 'Loving son of',
    parents: ['Mr. K. P. Sanjaya Wasana Gunasekara', '& Mrs. T. Dayani Lakmini Mendis'],
  },
  {
    name: 'Mithushi',
    relation: 'Loving daughter of',
    parents: ['Mr. M. A. Samantha', '& Mrs. Anusha Ranasinghe'],
  },
];

export const NoteFromUs: React.FC = () => {
  return (
    <section aria-label="A note from us" id="note" className="relative py-24 sm:py-32 px-6 overflow-hidden" style={{ background: theme.ivory }}>
      <div className="relative mx-auto max-w-5xl">
        <motion.div
          className="text-center mb-12 sm:mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-serif text-3xl sm:text-4xl mb-4" style={{ color: theme.goldDeep }}>A Note From Us</p>
          <DiamondRule />
        </motion.div>

        <div className="grid items-center gap-12 lg:gap-16 md:grid-cols-12">
          <motion.div
            className="md:col-span-5"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative mx-auto w-full max-w-sm md:max-w-none px-3 py-6 sm:px-4 sm:py-8">
              <div className="overflow-hidden rounded-t-full p-2" style={{ background: theme.pearl, border: `1.5px solid ${theme.gold}`, boxShadow: '0 24px 50px -24px rgba(168,130,63,0.5)' }}>
                <img src="/my/opt/photo-7-sm.webp" alt="Harsha and Mithushi" className="aspect-[3/4] w-full object-cover rounded-t-full" loading="lazy" decoding="async" />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="md:col-span-7 text-center"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="font-display font-light italic leading-[1.45] px-2" style={{ fontSize: 'clamp(1.35rem, 3.4vw, 2rem)', color: theme.ink }}>
              With hearts full of love, we, together with our parents, warmly invite you to join us as we begin our new life together.
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {families.map((f) => (
                <div key={f.name}>
                  <p className="font-display italic text-3xl sm:text-4xl" style={{ color: theme.goldDeep }}>{f.name}</p>
                  <p className="mt-2 text-[10px] uppercase tracking-[0.35em] font-sans" style={{ color: theme.beige }}>{f.relation}</p>
                  <p className="mt-2 font-serif text-sm sm:text-base leading-relaxed" style={{ color: theme.ink }}>
                    {f.parents[0]}<br />{f.parents[1]}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-10 font-display italic text-lg sm:text-xl leading-relaxed" style={{ color: theme.inkSoft }}>
              Your presence will be a true blessing to us. We look forward to sharing this joyful day with you ✨
            </p>

            <div className="mt-8 sm:mt-10">
              <div className="flex justify-center mb-4"><FloralDivider className="w-full max-w-[200px]" /></div>
              <p className="font-serif text-2xl sm:text-3xl" style={{ color: theme.goldDeep }}>Harsha &amp; Mithushi</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

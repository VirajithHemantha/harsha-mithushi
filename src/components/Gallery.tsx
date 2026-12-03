import React from 'react';
import { motion } from 'motion/react';
import { theme } from '../theme';
import { FloralDivider } from './Ornament';

const galleryImages = [
  { id: 1, src: '/my/opt/photo-5-sm.webp', aspectRatio: '2/3', rotate: '0deg' },
  { id: 2, src: '/my/opt/photo-3-sm.webp', aspectRatio: '1/1', rotate: '0.4deg' },
  { id: 3, src: '/my/opt/photo-1-sm.webp', aspectRatio: '538/852', rotate: '-0.35deg' },
  { id: 4, src: '/my/opt/photo-6-sm.webp', aspectRatio: '2/3', rotate: '0deg' },
  { id: 5, src: '/my/opt/photo-2-sm.webp', aspectRatio: '708/1280', rotate: '0.4deg' },
  { id: 6, src: '/my/opt/photo-4-sm.webp', aspectRatio: '9/16', rotate: '-0.35deg' },
  { id: 7, src: '/my/opt/photo-7-sm.webp', aspectRatio: '2/3', rotate: '0deg' },
];

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" aria-label="Our Gallery" className="relative overflow-hidden py-24 sm:py-32 px-4 sm:px-6" style={{ background: theme.pearl }}>
      <div className="relative mx-auto max-w-6xl">
        <motion.div
          className="mb-14 sm:mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-serif text-3xl sm:text-4xl mb-3" style={{ color: theme.goldDeep }}>Our Gallery</p>
          <div className="flex justify-center mb-6"><FloralDivider /></div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-[2.85rem] font-light italic" style={{ color: theme.ink }}>
            Moments Together
          </h2>
        </motion.div>

        <div className="columns-1 gap-4 sm:columns-2 sm:gap-5 lg:columns-3 lg:gap-6">
          {galleryImages.map((img, index) => (
            <motion.div
              key={img.id}
              className="group mb-4 w-full break-inside-avoid sm:mb-5 lg:mb-6"
              style={{ rotate: img.rotate }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, delay: index * 0.08 }}
            >
              <div
                className="relative overflow-hidden rounded-2xl p-1.5 transition duration-500 ease-out group-hover:-translate-y-1"
                style={{ background: theme.ivory, border: `1px solid ${theme.gold}99`, boxShadow: '0 16px 36px -18px rgba(168,130,63,0.5)' }}
              >
                <div className="relative w-full overflow-hidden rounded-xl" style={{ aspectRatio: img.aspectRatio }}>
                  <img src={img.src} alt="Harsha and Mithushi" className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]" loading="lazy" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { bgImage } from '../theme';

interface IntroVideoProps {
  onComplete: () => void;
}

const images = [
  '/my/photo-5.jpg',
  '/my/photo-1.jpg',
  '/my/photo-3.jpg',
  '/my/photo-6.jpg',
  '/my/photo-7.jpg',
  '/my/photo-2.jpg',
];

export const IntroVideo: React.FC<IntroVideoProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'enter' | 'exit'>('enter');

  useEffect(() => {
    // Images fall one by one. Hold them for a bit.
    const exitTimer = setTimeout(() => {
      setPhase('exit');
    }, 4500);

    // Call onComplete after exit animation finishes
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 5500);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden" style={bgImage('/bg/bg-frame.jpg', 0)}>
      <AnimatePresence>
        {images.map((src, index) => {
          const rotations = [-12, 8, -6, 10, -8, 4];
          const xOffsets = [-50, 40, -20, 30, -30, 10];
          
          return (
            <motion.div
              key={src}
              initial={{ y: "-120vh", rotate: rotations[index], x: xOffsets[index], opacity: 1 }}
              animate={{ 
                y: phase === 'enter' ? 0 : "120vh", 
                rotate: rotations[index], 
                x: xOffsets[index] 
              }}
              transition={{
                y: phase === 'enter' 
                  ? { delay: index * 0.4, duration: 1.2, type: "spring", bounce: 0.3 }
                  : { duration: 1, ease: "easeInOut" } // Exit simultaneously
              }}
              className="absolute shadow-[0_20px_50px_rgba(120,90,40,0.35)] bg-[#FFFDF7] ring-1 ring-[#D4AF62]/60 p-3 sm:p-5 pb-8 sm:pb-12 rounded-sm"
              style={{ zIndex: index + 10 }}
            >
              {/* Whole photo, no cropping: the frame sizes itself to the image */}
              <img
                src={src}
                alt={`Intro ${index}`}
                className="block w-auto h-auto max-w-[72vw] max-h-[58vh] sm:max-w-[30rem] sm:max-h-[36rem] rounded-sm"
              />
            </motion.div>
          );
        })}
      </AnimatePresence>



    </div>
  );
};


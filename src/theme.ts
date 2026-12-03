import type React from 'react';

// Elegant Luxury – Ivory & Gold palette
export const theme = {
  ivory: '#F5F0E6',
  gold: '#D4AF62',
  pearl: '#FFFDF7',
  beige: '#BFA17A',
  // Deeper tones derived from the palette, used where text needs contrast on light backgrounds
  goldDeep: '#A8823F',
  ink: '#4A3E30',
  inkSoft: '#7A6A55',
} as const;

/** Background-image style with a soft ivory wash on top so text stays readable. */
export const bgImage = (url: string, wash = 0.35): React.CSSProperties => ({
  backgroundColor: theme.ivory,
  backgroundImage: `linear-gradient(rgba(245,240,230,${wash}), rgba(245,240,230,${wash})), url('${url}')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
});

import React from 'react';
import { theme } from '../theme';

/** Delicate gold floral divider: a centre bloom with leafy sprigs either side. */
export const FloralDivider: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-full max-w-[240px] sm:max-w-xs',
  color = theme.gold,
}) => (
  <svg className={className} viewBox="0 0 240 30" fill="none" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    <line x1="0" y1="15" x2="78" y2="15" stroke={color} strokeWidth="0.75" strokeOpacity="0.7" />
    <line x1="162" y1="15" x2="240" y2="15" stroke={color} strokeWidth="0.75" strokeOpacity="0.7" />
    {/* left sprig */}
    <path d="M80 15 C88 15 94 12 100 9" stroke={color} strokeWidth="0.8" />
    <path d="M88 14 C89 9 93 7 96 7 C95 10 92 13 88 14Z" fill={color} fillOpacity="0.55" />
    <path d="M92 16 C94 20 98 21 101 20 C99 17 96 16 92 16Z" fill={color} fillOpacity="0.4" />
    {/* right sprig */}
    <path d="M160 15 C152 15 146 12 140 9" stroke={color} strokeWidth="0.8" />
    <path d="M152 14 C151 9 147 7 144 7 C145 10 148 13 152 14Z" fill={color} fillOpacity="0.55" />
    <path d="M148 16 C146 20 142 21 139 20 C141 17 144 16 148 16Z" fill={color} fillOpacity="0.4" />
    {/* centre bloom */}
    <g transform="translate(120 15)">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-6" rx="3.2" ry="6" fill={color} fillOpacity="0.35" transform={`rotate(${a})`} />
      ))}
      <circle r="2.6" fill={color} />
      <circle r="9.5" stroke={color} strokeWidth="0.6" strokeOpacity="0.5" />
    </g>
  </svg>
);

/** Small diamond flanked by fading lines. */
export const DiamondRule: React.FC<{ color?: string }> = ({ color = theme.gold }) => (
  <div className="flex items-center justify-center gap-3" aria-hidden="true">
    <div className="h-px w-12 sm:w-16" style={{ background: `linear-gradient(90deg, transparent, ${color})` }} />
    <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
      <polygon points="4.5,0 9,4.5 4.5,9 0,4.5" fill={color} />
    </svg>
    <div className="h-px w-12 sm:w-16" style={{ background: `linear-gradient(270deg, transparent, ${color})` }} />
  </div>
);

/** Line-art floral corner, drawn for the top-left; rotate for other corners. */
export const FloralCorner: React.FC<{ className?: string; color?: string }> = ({ className = '', color = theme.gold }) => (
  <svg className={`pointer-events-none absolute w-24 h-24 sm:w-36 sm:h-36 ${className}`} viewBox="0 0 120 120" fill="none" aria-hidden="true">
    <path d="M4 116 C4 60 30 20 116 4" stroke={color} strokeWidth="0.9" strokeOpacity="0.6" />
    <path d="M10 90 C20 70 34 56 52 46" stroke={color} strokeWidth="0.7" strokeOpacity="0.5" />
    {[
      [18, 70, -40], [30, 50, -30], [46, 34, -20], [66, 22, -10], [88, 13, 0],
    ].map(([x, y, r], i) => (
      <path key={i} d="M0 0 C3 -6 9 -8 13 -7 C11 -2 6 1 0 0Z" fill={color} fillOpacity="0.45" transform={`translate(${x} ${y}) rotate(${r})`} />
    ))}
    {[
      [26, 62, -120], [40, 42, -110], [57, 28, -100], [78, 17, -95],
    ].map(([x, y, r], i) => (
      <path key={i} d="M0 0 C3 -6 9 -8 13 -7 C11 -2 6 1 0 0Z" fill={color} fillOpacity="0.3" transform={`translate(${x} ${y}) rotate(${r})`} />
    ))}
    <g transform="translate(16 18)">
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <ellipse key={a} cx="0" cy="-5" rx="2.6" ry="5" fill={color} fillOpacity="0.4" transform={`rotate(${a})`} />
      ))}
      <circle r="2" fill={color} />
    </g>
  </svg>
);

export const FloralCorners: React.FC<{ color?: string }> = ({ color }) => (
  <>
    <FloralCorner color={color} className="top-3 left-3" />
    <FloralCorner color={color} className="top-3 right-3 -scale-x-100" />
    <FloralCorner color={color} className="bottom-3 left-3 -scale-y-100" />
    <FloralCorner color={color} className="bottom-3 right-3 scale-[-1]" />
  </>
);

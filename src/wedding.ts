// Single source of truth for the couple's names used across the invitation and the admin link generator.
export const wedding = {
  groomName: 'Harsha',
  brideName: 'Mithushi',
} as const;

/** Live site address — invitation links from /admin always use this, even when /admin is opened locally. */
export const SITE_URL = 'https://harsha-mithushi-wedding.vercel.app';

export const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;
export type Prefix = (typeof PREFIXES)[number];

/**
 * Combine prefix + guest name into the name shown to the guest.
 * "Dear" is a greeting style, not a title, so it adds nothing here —
 * the greeting itself already starts with "Dear".
 */
export function buildDisplayName(prefix: Prefix, guestName: string): string {
  const name = guestName.trim().replace(/\s+/g, ' ');
  if (!name) return '';
  switch (prefix) {
    case 'Family':
      return `${name} and Family`;
    case 'Dear':
      return name;
    default:
      return `${prefix} ${name}`;
  }
}

export function buildGreeting(displayName: string): string {
  return `Dear ${displayName} ❤️`;
}

export function buildInviteLink(baseUrl: string, displayName: string): string {
  return `${baseUrl.replace(/\/$/, '')}/${encodeURIComponent(displayName)}`;
}

export function buildInviteMessage(displayName: string, link: string): string {
  return `${buildGreeting(displayName)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${wedding.groomName} & ${wedding.brideName}`;
}

/** Guest display name from the URL path (e.g. /Mr.%20Sanjaya → "Mr. Sanjaya"), or null. */
export function getGuestFromPath(pathname: string): string | null {
  const raw = pathname.replace(/^\/+|\/+$/g, '');
  if (!raw || raw.includes('/')) return null;
  try {
    const name = decodeURIComponent(raw).trim();
    if (!name || name.toLowerCase() === 'admin' || name.length > 80) return null;
    return name;
  } catch {
    return null;
  }
}

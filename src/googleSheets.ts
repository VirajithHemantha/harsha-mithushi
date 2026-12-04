type SheetName = 'rsvp';

type SheetPayload = Record<string, string | number>;

// Harsha & Mithushi RSVP Apps Script (writes to the couple's Google Sheet)
const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbw4QyxLo4D23tR7akELBn7y7jrQL3UFbHCiQaDvpMfDPGstwq7U8GR6m102BzSkYys1zg/exec';

export class SheetNotConfiguredError extends Error {}

export async function submitToGoogleSheet(sheet: SheetName, payload: SheetPayload): Promise<{ updated: boolean }> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new SheetNotConfiguredError('VITE_GOOGLE_SCRIPT_URL is not set');
  }

  const body = new URLSearchParams();
  body.append('sheet', sheet);
  body.append('payload', JSON.stringify(payload));

  // A form-encoded POST is a "simple" request (no CORS preflight), and Apps Script's
  // response allows any origin, so we can read the result and show real errors.
  const res = await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', body });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || `RSVP failed (HTTP ${res.status})`);
  }
  return { updated: Boolean(data.updated) };
}

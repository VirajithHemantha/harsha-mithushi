import React, { useEffect, useState } from 'react';
import { Copy, Link2, Check } from 'lucide-react';
import { theme } from '../theme';
import {
  PREFIXES,
  type Prefix,
  buildDisplayName,
  buildGreeting,
  buildInviteLink,
  buildInviteMessage,
  wedding,
} from '../wedding';
import { FloralDivider } from './Ornament';

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for non-HTTPS origins (e.g. opening the dev server over the LAN)
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }
}

const inputStyle: React.CSSProperties = {
  background: theme.pearl,
  border: `1px solid ${theme.gold}`,
  color: theme.ink,
};

export const Admin: React.FC = () => {
  const [prefix, setPrefix] = useState<Prefix>('Mr.');
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState<{ displayName: string; link: string; message: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.title = `Invitation Links · ${wedding.groomName} & ${wedding.brideName}`;
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName = buildDisplayName(prefix, guestName);
    if (!displayName) {
      setError('Please enter the guest name');
      setGenerated(null);
      return;
    }
    setError(null);
    const link = buildInviteLink(window.location.origin, displayName);
    setGenerated({ displayName, link, message: buildInviteMessage(displayName, link) });
  };

  const handleCopy = async (text: string, label: string) => {
    setToast((await copyText(text)) ? label : 'Copy failed — please copy manually');
  };

  return (
    <main className="min-h-screen px-4 py-12 sm:py-16" style={{ background: theme.ivory, color: theme.ink }}>
      <div className="mx-auto max-w-xl">
        <header className="text-center mb-8">
          <p className="text-[10px] uppercase tracking-[0.45em] font-sans" style={{ color: theme.inkSoft }}>Admin</p>
          <h1 className="font-serif text-3xl sm:text-4xl mt-2" style={{ color: theme.goldDeep }}>Invitation Link Generator</h1>
          <p className="font-display italic text-xl mt-1" style={{ color: theme.ink }}>{wedding.groomName} &amp; {wedding.brideName}</p>
          <div className="flex justify-center mt-4"><FloralDivider className="w-full max-w-[200px]" /></div>
        </header>

        <form
          onSubmit={handleGenerate}
          className="rounded-2xl p-6 sm:p-8 space-y-5"
          style={{ background: theme.pearl, border: `1px solid ${theme.gold}80`, boxShadow: '0 18px 40px -24px rgba(168,130,63,0.5)' }}
        >
          <div className="grid gap-5 sm:grid-cols-[10rem_1fr]">
            <label className="block">
              <span className="block text-xs uppercase tracking-[0.2em] mb-2 font-sans" style={{ color: theme.inkSoft }}>Prefix</span>
              <select
                value={prefix}
                onChange={(e) => setPrefix(e.target.value as Prefix)}
                className="w-full rounded-lg px-3 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF62]/50"
                style={inputStyle}
              >
                {PREFIXES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="block text-xs uppercase tracking-[0.2em] mb-2 font-sans" style={{ color: theme.inkSoft }}>Guest Name</span>
              <input
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Sanjaya"
                className="w-full rounded-lg px-3 py-2.5 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[#D4AF62]/50 placeholder:text-[#BFA17A]"
                style={inputStyle}
              />
            </label>
          </div>
          {error && <p className="text-sm text-red-700 font-sans">{error}</p>}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3 font-sans text-xs uppercase tracking-[0.3em] font-semibold transition hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.99]"
            style={{ background: `linear-gradient(135deg, ${theme.gold}, ${theme.beige})`, color: theme.pearl }}
          >
            <Link2 className="w-4 h-4" /> Generate Link
          </button>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={!generated}
              onClick={() => generated && handleCopy(generated.link, 'Link copied!')}
              className="inline-flex items-center justify-center gap-2 rounded-full py-3 font-sans text-xs uppercase tracking-[0.2em] transition enabled:hover:bg-[#F5F0E6] disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ border: `1px solid ${theme.gold}`, color: theme.ink }}
            >
              <Copy className="w-4 h-4" /> Copy Link Only
            </button>
            <button
              type="button"
              disabled={!generated}
              onClick={() => generated && handleCopy(generated.message, 'Message copied!')}
              className="inline-flex items-center justify-center gap-2 rounded-full py-3 font-sans text-xs uppercase tracking-[0.2em] transition enabled:hover:bg-[#F5F0E6] disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ border: `1px solid ${theme.gold}`, color: theme.ink }}
            >
              <Copy className="w-4 h-4" /> Copy Full Message
            </button>
          </div>
        </form>

        {generated && (
          <section className="mt-8 space-y-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] mb-2 font-sans" style={{ color: theme.inkSoft }}>Greeting</p>
              <p className="font-display text-2xl" style={{ color: theme.goldDeep }}>{buildGreeting(generated.displayName)}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] mb-2 font-sans" style={{ color: theme.inkSoft }}>Invitation link</p>
              <a
                href={generated.link}
                target="_blank"
                rel="noreferrer"
                className="block break-all rounded-lg px-3 py-2.5 font-mono text-sm underline-offset-2 hover:underline"
                style={{ ...inputStyle, color: theme.goldDeep }}
              >
                {generated.link}
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] mb-2 font-sans" style={{ color: theme.inkSoft }}>Message preview</p>
              <pre className="whitespace-pre-wrap rounded-lg p-4 font-sans text-sm leading-relaxed" style={inputStyle}>{generated.message}</pre>
            </div>
          </section>
        )}
      </div>

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-sans text-sm shadow-lg"
          style={{ background: theme.ink, color: theme.pearl }}
        >
          <Check className="w-4 h-4" style={{ color: theme.gold }} /> {toast}
        </div>
      )}
    </main>
  );
};

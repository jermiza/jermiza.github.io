import { useEffect, useId, useRef, useState } from 'react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import whatsappIcon from '../assets/whatsapp.svg';
import telegramIcon from '../assets/telegram.svg';
import { profile } from '../data/profile';

type MessagingConfig = {
  whatsappUrl?: string;
  whatsappMessage?: string;
  telegramUrl?: string;
};

function contactOptions({ whatsappUrl = '', whatsappMessage, telegramUrl = '' }: MessagingConfig) {
  const options = [];
  if (/^https:\/\/wa\.me\/[1-9]\d{6,14}\/?$/.test(whatsappUrl)) {
    const url = new URL(whatsappUrl);
    if (whatsappMessage?.trim()) url.searchParams.set('text', whatsappMessage.trim());
    options.push({ label: 'WhatsApp', href: url.href, icon: whatsappIcon });
  }
  if (/^https:\/\/t\.me\/[a-z][a-z\d_]{3,30}[a-z\d]\/?$/i.test(telegramUrl)) {
    options.push({ label: 'Telegram', href: telegramUrl, icon: telegramIcon });
  }
  return options;
}

export function FloatingContact({ contacts = profile.messaging }: { contacts?: MessagingConfig }) {
  const [open, setOpen] = useState(false);
  const widget = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const options = contactOptions(contacts);

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !widget.current?.contains(event.target)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  if (!options.length) return null;

  return (
    <div ref={widget} className="floating-contact no-print" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <button
        ref={trigger}
        type="button"
        aria-label="Contact options"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="grid size-13 cursor-pointer place-items-center rounded-full bg-(--accent) text-(--accent-contrast) shadow-lg transition-shadow hover:shadow-xl"
      >
        {open ? <X size={22} aria-hidden="true" /> : <MessageCircle size={22} aria-hidden="true" />}
      </button>
      <section id={panelId} aria-labelledby={panelId + '-heading'} inert={!open}
        className="floating-contact-panel rounded-2xl border border-(--border-subtle) bg-(--bg-card) p-4 text-(--text-primary) shadow-xl">
        <h2 id={panelId + '-heading'} className="mb-3 text-lg font-semibold tracking-tight">Let's connect</h2>
        {options.map(({ label, href, icon }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer"
            className="flex min-h-12 items-center gap-3 rounded-lg px-2 text-sm font-medium transition-colors hover:bg-(--bg-secondary) focus-visible:bg-(--bg-secondary)">
            <img src={icon} alt="" width="22" height="22" />
            {label}<span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight size={15} aria-hidden="true" className="ml-auto text-(--text-secondary)" />
          </a>
        ))}
      </section>
    </div>
  );
}

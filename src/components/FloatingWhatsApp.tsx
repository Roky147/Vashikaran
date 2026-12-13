import { DEFAULT_WHATSAPP_URL, Language, UI_COPY } from '../data/content';

interface FloatingWhatsAppProps {
  language: Language;
}

export function FloatingWhatsApp({ language }: FloatingWhatsAppProps) {
  const copy = UI_COPY[language];

  return (
    <a
      href={DEFAULT_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.common.enquireOnWhatsapp}
      className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-whatsapp text-white text-sm font-bold shadow-lg border border-celestial-gold/40 hover:opacity-95 transition-opacity"
    >
      <span className="material-symbols-outlined text-lg" aria-hidden="true">
        chat
      </span>
      <span>{copy.common.chatOnWhatsapp}</span>
    </a>
  );
}

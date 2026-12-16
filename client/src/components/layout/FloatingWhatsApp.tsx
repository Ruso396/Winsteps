import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND } from '../../constants/brand';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={BRAND.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Winsteps Academy on WhatsApp (${BRAND.helpline})`}
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-elevated transition hover:scale-105 hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp • {BRAND.helpline}</span>
    </a>
  );
};

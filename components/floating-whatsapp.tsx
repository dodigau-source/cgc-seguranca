'use client';

import { useEffect, useState } from 'react';
import { whatsappLink, defaultWhatsappMessage } from '@/lib/site';
import { WhatsappIcon } from '@/components/icons';

/** Botão flutuante do WhatsApp — sempre visível para captar contatos. */
export function FloatingWhatsApp() {
  const [show, setShow] = useState(false);

  // Aparece após o usuário rolar um pouco (depois do hero).
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 120);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={whatsappLink(defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 transition-all duration-500 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <span className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-card sm:inline-block">
        Fale conosco
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-card transition-transform hover:scale-105">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-whatsapp" />
        <WhatsappIcon className="relative h-7 w-7" />
      </span>
    </a>
  );
}

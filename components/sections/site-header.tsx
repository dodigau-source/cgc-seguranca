'use client';

import { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Logo } from '@/components/logo';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#contato', label: 'Contato' },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/95 shadow-soft backdrop-blur supports-[backdrop-filter]:bg-white/80'
          : 'bg-transparent'
      )}
    >
      <div className="container-tight flex h-[72px] items-center justify-between gap-4">
        <a href="#top" aria-label={site.name} className="shrink-0">
          <Logo light={!scrolled} />
        </a>

        {/* Navegação desktop */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                'text-sm font-semibold transition-colors hover:text-amber-brand',
                scrolled ? 'text-ink/80' : 'text-white/90'
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${site.phoneTel}`}
            className={cn(
              'inline-flex items-center gap-2 text-sm font-semibold transition-colors',
              scrolled ? 'text-ink/80 hover:text-brand' : 'text-white/90 hover:text-white'
            )}
          >
            <Phone className="h-4 w-4" />
            {site.phoneDisplay}
          </a>
          <WhatsAppButton className="px-5 py-2.5 text-sm">
            Orçamento grátis
          </WhatsAppButton>
        </div>

        {/* Botão mobile */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menu"
          aria-expanded={open}
          className={cn(
            'inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors lg:hidden',
            scrolled ? 'text-ink hover:bg-ink/5' : 'text-white hover:bg-white/10'
          )}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Menu mobile */}
      {open && (
        <div className="border-t border-slate-200 bg-white/98 backdrop-blur lg:hidden">
          <nav className="container-tight flex flex-col gap-1 py-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-semibold text-ink/80 hover:bg-sand"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 px-1">
              <a
                href={`tel:${site.phoneTel}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-ink"
              >
                <Phone className="h-4 w-4" /> {site.phoneDisplay}
              </a>
              <WhatsAppButton className="w-full" message="Olá! Vim pelo site e gostaria de um orçamento.">
                Falar no WhatsApp
              </WhatsAppButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

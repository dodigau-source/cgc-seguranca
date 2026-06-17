'use client';

import { useState } from 'react';
import { MapPin, Play } from 'lucide-react';
import { site } from '@/lib/site';

/**
 * "Fachada" do mapa: mostra um placeholder leve e só carrega o iframe pesado
 * do Google Maps quando o usuário clica. Melhora performance e privacidade
 * (o embed do Google usa cookies de terceiros).
 */
export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <iframe
        title="Localização da CGC Segurança e Serviços"
        src={site.googleMapsEmbed}
        className="h-full w-full"
        style={{ minHeight: 420, border: 0 }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setLoaded(true)}
      aria-label="Carregar mapa interativo"
      className="group relative flex h-full min-h-[420px] w-full flex-col items-center justify-center overflow-hidden bg-navy text-white"
    >
      {/* Padrão de "mapa" estilizado */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '38px 38px',
        }}
      />
      <div className="brand-gradient absolute inset-0 opacity-70" />

      <div className="relative flex flex-col items-center px-6 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-brand text-ink shadow-card transition-transform group-hover:scale-110">
          <MapPin className="h-8 w-8" />
        </span>
        <p className="mt-5 font-display text-lg font-bold">
          {site.address.district}
        </p>
        <p className="text-sm text-blue-100/80">
          {site.address.city} – {site.address.state}
        </p>
        <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-5 py-2.5 text-sm font-semibold backdrop-blur transition-colors group-hover:bg-white/25">
          <Play className="h-4 w-4 fill-current" />
          Carregar mapa interativo
        </span>
      </div>
    </button>
  );
}

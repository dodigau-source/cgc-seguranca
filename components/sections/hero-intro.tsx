import { ShieldCheck, Star, MapPin } from 'lucide-react';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { site } from '@/lib/site';

/** Conteúdo que aparece dentro do hero após a expansão da mídia. */
export function HeroIntro() {
  return (
    <div className="mx-auto max-w-4xl text-center">
      <span className="section-eyebrow mb-5">
        <ShieldCheck className="h-4 w-4" />
        Segurança e Serviços
      </span>

      <h2 className="font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl md:text-5xl">
        Proteja, climatize e reforme com quem entrega{' '}
        <span className="text-brand">qualidade de verdade</span>.
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-lg text-ink/70">
        A {site.name} reúne câmeras de segurança, ar-condicionado, reformas e
        construção civil em um só lugar — com a equipe do {site.owner} cuidando
        de cada detalhe, em São José dos Campos e região.
      </p>

      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <WhatsAppButton
          className="w-full px-7 py-3.5 text-base sm:w-auto"
          message="Olá! Vim pelo site e gostaria de solicitar um orçamento."
        >
          Solicitar orçamento grátis
        </WhatsAppButton>
        <a
          href="#servicos"
          className="btn btn-amber w-full bg-transparent text-brand shadow-none ring-1 ring-brand/20 hover:bg-brand/5 sm:w-auto"
        >
          Ver serviços
        </a>
      </div>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-ink/70">
        <span className="inline-flex items-center gap-1.5">
          <Star className="h-4 w-4 fill-amber-brand text-amber-brand" />
          {site.rating} no Google ({site.reviewCount} avaliações)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-4 w-4 text-brand" />
          {site.address.city} e região
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-4 w-4 text-whatsapp" />
          Orçamento sem compromisso
        </span>
      </div>
    </div>
  );
}

import Image from 'next/image';
import { Phone } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { images } from '@/lib/images';
import { site } from '@/lib/site';

export function CTA() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <Image
        src={images.ctaBg}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-ink/80" />
      <div className="brand-gradient absolute inset-0 opacity-70" />

      <div className="container-tight relative">
        <Reveal className="mx-auto max-w-3xl text-center text-white">
          <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
            Peça seu orçamento agora — é grátis e sem compromisso
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-blue-100/85">
            Conte o que você precisa pelo WhatsApp e receba um atendimento
            rápido da equipe da {site.name}.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              className="w-full px-8 py-4 text-base sm:w-auto"
              message="Olá! Vim pelo site e gostaria de solicitar um orçamento gratuito."
            >
              Falar no WhatsApp
            </WhatsAppButton>
            <a
              href={`tel:${site.phoneTel}`}
              className="btn-ghost w-full px-8 py-4 text-base sm:w-auto"
            >
              <Phone className="h-5 w-5" />
              {site.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

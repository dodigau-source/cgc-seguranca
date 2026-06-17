import Image from 'next/image';
import { Check } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { images } from '@/lib/images';

const bullets = [
  'Câmeras com imagem em alta definição e acesso pelo celular',
  'Monitoramento de casa, comércio e condomínio',
  'Alarmes, sensores e cercas elétricas',
  'Portões automáticos e controle de acesso',
];

export function SecurityHighlight() {
  return (
    <section className="brand-gradient py-20 text-white md:py-28">
      <div className="container-tight grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="section-eyebrow mb-4 bg-white/10 text-amber-light">
            Segurança eletrônica
          </span>
          <h2 className="font-display text-3xl font-extrabold md:text-4xl">
            Sua casa e seu negócio protegidos 24 horas
          </h2>
          <p className="mt-4 text-lg text-blue-100/80">
            Instalamos e configuramos sistemas de segurança completos, com
            tecnologia que você acompanha de qualquer lugar pelo celular.
          </p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-brand text-ink">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <span className="text-sm text-blue-50/90">{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <WhatsAppButton
              variant="amber"
              className="px-7 py-3.5 text-base"
              message="Olá! Gostaria de um orçamento para sistema de segurança (câmeras/alarme)."
            >
              Quero proteger meu imóvel
            </WhatsAppButton>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="overflow-hidden rounded-3xl shadow-card ring-1 ring-white/10">
            <Image
              src={images.security}
              alt="Câmeras de segurança instaladas pela CGC"
              width={1280}
              height={960}
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

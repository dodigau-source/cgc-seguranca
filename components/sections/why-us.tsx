import Image from 'next/image';
import { Star, Users, Gauge, HeartHandshake } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { images } from '@/lib/images';
import { site } from '@/lib/site';

const points = [
  {
    icon: Star,
    title: 'Nota 5,0 no Google',
    desc: `${site.reviewCount} avaliações e 100% de recomendações. Reputação construída com trabalho bem-feito.`,
  },
  {
    icon: Users,
    title: 'Equipe profissional',
    desc: 'Profissionalismo, organização e cuidado em todos os detalhes — do orçamento à entrega.',
  },
  {
    icon: Gauge,
    title: 'Agilidade com qualidade',
    desc: 'Serviço executado com rapidez, sem abrir mão do acabamento e da segurança.',
  },
  {
    icon: HeartHandshake,
    title: 'Atendimento próximo',
    desc: `${site.owner} acompanha cada serviço de perto para garantir o seu resultado.`,
  },
];

export function WhyUs() {
  return (
    <section id="diferenciais" className="bg-white py-20 md:py-28">
      <div className="container-tight grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-card">
              <Image
                src={images.about}
                alt="Planejamento técnico de um projeto da CGC"
                width={1280}
                height={960}
                className="h-full w-full object-cover"
              />
            </div>
            {/* Selo de avaliação sobreposto */}
            <div className="absolute -bottom-6 -right-3 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card ring-1 ring-slate-100 sm:-right-6">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-brand/15">
                <span className="font-display text-2xl font-extrabold text-amber-dark">
                  {site.rating}
                </span>
              </div>
              <div>
                <div className="flex text-amber-brand">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs font-medium text-ink/60">
                  {site.reviewCount} avaliações no Google
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="section-eyebrow mb-4">Por que a CGC</span>
            <h2 className="font-display text-3xl font-extrabold text-ink md:text-4xl">
              Confiança, capricho e o resultado que você espera
            </h2>
            <p className="mt-4 text-lg text-ink/65">
              Não é só instalar ou construir — é entregar tranquilidade. Veja o
              que faz nossos clientes recomendarem a CGC.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {points.map((p, i) => {
              const Icon = p.icon;
              return (
                <Reveal key={p.title} delay={i * 0.08}>
                  <div className="flex gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                      <Icon className="h-6 w-6" strokeWidth={1.9} />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-ink">
                        {p.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink/65">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

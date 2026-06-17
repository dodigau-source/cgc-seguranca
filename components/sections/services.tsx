import {
  Cctv,
  Wind,
  Hammer,
  Building2,
  Zap,
  Siren,
  DoorOpen,
  Wrench,
  ArrowRight,
} from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { whatsappLink } from '@/lib/site';
import type { LucideIcon } from 'lucide-react';

interface Service {
  icon: LucideIcon;
  title: string;
  desc: string;
  msg: string;
}

const services: Service[] = [
  {
    icon: Cctv,
    title: 'Câmeras de Segurança (CFTV)',
    desc: 'Instalação, configuração e manutenção de câmeras com acesso pelo celular para casa, comércio e condomínio.',
    msg: 'Olá! Gostaria de um orçamento para câmeras de segurança (CFTV).',
  },
  {
    icon: Wind,
    title: 'Ar-Condicionado',
    desc: 'Instalação, higienização e manutenção de split. Climatização sob medida para cada ambiente.',
    msg: 'Olá! Gostaria de um orçamento para instalação/manutenção de ar-condicionado.',
  },
  {
    icon: Hammer,
    title: 'Reformas & Pisos',
    desc: 'Reformas residenciais e comerciais, troca de pisos, revestimentos e acabamentos com qualidade.',
    msg: 'Olá! Gostaria de um orçamento para reforma / troca de piso.',
  },
  {
    icon: Building2,
    title: 'Construção Civil',
    desc: 'Obras, ampliações e construção do zero com equipe qualificada e prazos cumpridos.',
    msg: 'Olá! Gostaria de falar sobre um projeto de construção civil.',
  },
  {
    icon: Zap,
    title: 'Instalações Elétricas',
    desc: 'Instalação e adequação elétrica feita com segurança e dentro das normas técnicas.',
    msg: 'Olá! Gostaria de um orçamento para serviço elétrico.',
  },
  {
    icon: Siren,
    title: 'Alarmes & Cercas Elétricas',
    desc: 'Sistemas de alarme, sensores e cercas elétricas para proteger o seu patrimônio.',
    msg: 'Olá! Gostaria de um orçamento para alarme / cerca elétrica.',
  },
  {
    icon: DoorOpen,
    title: 'Portões & Automação',
    desc: 'Instalação e manutenção de portões automáticos, interfones e controle de acesso.',
    msg: 'Olá! Gostaria de um orçamento para portão automático / automação.',
  },
  {
    icon: Wrench,
    title: 'Manutenção Predial',
    desc: 'Manutenção preventiva e corretiva para empresas, condomínios e residências.',
    msg: 'Olá! Gostaria de falar sobre manutenção predial.',
  },
];

export function Services() {
  return (
    <section id="servicos" className="bg-sand py-20 md:py-28">
      <div className="container-tight">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow mb-4">Nossos serviços</span>
          <h2 className="font-display text-3xl font-extrabold text-ink md:text-4xl">
            Tudo o que seu imóvel precisa, com um só time de confiança
          </h2>
          <p className="mt-4 text-lg text-ink/65">
            Da segurança eletrônica à reforma completa: soluções integradas,
            sem dor de cabeça de contratar vários fornecedores.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={(i % 4) * 0.08}>
                <a
                  href={whatsappLink(s.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-hover group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-soft"
                >
                  <span className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon className="h-7 w-7" strokeWidth={1.8} />
                  </span>
                  <h3 className="font-display text-lg font-bold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/65">
                    {s.desc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                    Solicitar orçamento
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

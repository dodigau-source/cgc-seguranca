import { MapPin, Phone, Clock, Heart } from 'lucide-react';
import { Logo } from '@/components/logo';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { site } from '@/lib/site';

const serviceLinks = [
  'Câmeras de Segurança (CFTV)',
  'Ar-Condicionado',
  'Reformas & Pisos',
  'Construção Civil',
  'Alarmes & Cercas Elétricas',
  'Portões Automáticos',
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="brand-gradient text-blue-100/80">
      <div className="container-tight grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Segurança eletrônica, climatização, reformas e construção civil em
            São José dos Campos e região.
          </p>
          <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white">
            <Heart className="h-3.5 w-3.5 text-pink-300" />
            Empresa que acolhe a comunidade LGBTQ+
          </span>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Serviços
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {serviceLinks.map((s) => (
              <li key={s}>
                <a href="#servicos" className="transition-colors hover:text-amber-light">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Contato
          </h3>
          <ul className="mt-4 space-y-3.5 text-sm">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-light" />
              <span>{site.address.full}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-light" />
              <a href={`tel:${site.phoneTel}`} className="hover:text-amber-light">
                {site.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-light" />
              <span>{site.hours}</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Orçamento
          </h3>
          <p className="mt-4 text-sm">
            Receba seu orçamento gratuito e sem compromisso pelo WhatsApp.
          </p>
          <WhatsAppButton className="mt-4 w-full">
            Pedir orçamento
          </WhatsAppButton>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-tight flex flex-col items-center justify-between gap-2 py-6 text-xs text-blue-100/60 sm:flex-row">
          <p>
            © {year} {site.name}. Todos os direitos reservados.
          </p>
          <p>São José dos Campos · SP</p>
        </div>
      </div>
    </footer>
  );
}

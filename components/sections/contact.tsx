import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { MapEmbed } from '@/components/map-embed';
import { site } from '@/lib/site';

export function Contact() {
  return (
    <section id="contato" className="bg-white py-20 md:py-28">
      <div className="container-tight">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow mb-4">Contato</span>
          <h2 className="font-display text-3xl font-extrabold text-ink md:text-4xl">
            Vamos conversar sobre o seu projeto
          </h2>
          <p className="mt-4 text-lg text-ink/65">
            Atendimento em {site.address.city} e região. Fale com a gente pelo
            canal que preferir.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="flex flex-col gap-5">
              <a
                href={site.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover flex gap-4 rounded-2xl border border-slate-100 bg-sand p-5"
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <MapPin className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-ink">Endereço</h3>
                  <p className="mt-1 text-sm text-ink/65">{site.address.full}</p>
                  <p className="mt-1 text-xs font-medium text-brand">
                    Ver no Google Maps →
                  </p>
                </div>
              </a>

              <div className="flex gap-4 rounded-2xl border border-slate-100 bg-sand p-5">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <Clock className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-ink">
                    Horário de atendimento
                  </h3>
                  <p className="mt-1 text-sm text-ink/65">{site.hours}</p>
                </div>
              </div>

              <a
                href={`tel:${site.phoneTel}`}
                className="card-hover flex gap-4 rounded-2xl border border-slate-100 bg-sand p-5"
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <Phone className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-ink">Telefone</h3>
                  <p className="mt-1 text-sm text-ink/65">{site.phoneDisplay}</p>
                </div>
              </a>

              <div className="rounded-2xl bg-gradient-to-br from-whatsapp to-whatsapp-dark p-6 text-white shadow-soft">
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-7 w-7" />
                  <h3 className="font-display text-lg font-bold">
                    Resposta rápida no WhatsApp
                  </h3>
                </div>
                <p className="mt-2 text-sm text-white/90">
                  A forma mais rápida de receber seu orçamento. Toque no botão e
                  fale agora com a nossa equipe.
                </p>
                <WhatsAppButton
                  variant="amber"
                  className="mt-4 w-full"
                  message="Olá! Vim pelo site e gostaria de um orçamento."
                >
                  Abrir conversa no WhatsApp
                </WhatsAppButton>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full min-h-[420px] overflow-hidden rounded-3xl border border-slate-100 shadow-soft">
              <MapEmbed />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

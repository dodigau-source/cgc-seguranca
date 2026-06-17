import { Star, Quote, BadgeCheck } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { site } from '@/lib/site';

interface Review {
  name: string;
  meta: string;
  guide?: boolean;
  when: string;
  text: string;
}

const reviews: Review[] = [
  {
    name: 'Emanuel da Silva',
    meta: 'Local Guide · 45 avaliações',
    guide: true,
    when: 'há 1 mês',
    text: 'Excelente experiência! O serviço foi realizado com muita agilidade e, ao mesmo tempo, com extremo cuidado e qualidade. A equipe foi muito atenciosa, demonstrando profissionalismo e habilidade em todos os detalhes. Fiquei realmente satisfeito com o resultado e com certeza recomendo!',
  },
  {
    name: 'Gabriel Scarpari',
    meta: '12 avaliações',
    when: 'há 4 semanas',
    text: 'Excelente empresa, recomendo! O Sr. Gentil, proprietário, conduz sua equipe de forma excelente. Já prestou serviços tanto de reformas de piso como projetos de ar-condicionado e câmeras.',
  },
  {
    name: 'Angela Halembeck',
    meta: '7 avaliações',
    when: 'há 4 semanas',
    text: 'Quanto ao serviço e confiança, foi ótima! Equipe pontual e atenciosa, recomendo o trabalho da CGC.',
  },
];

export function Reviews() {
  return (
    <section id="avaliacoes" className="bg-sand py-20 md:py-28">
      <div className="container-tight">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="section-eyebrow mb-4">Avaliações</span>
          <h2 className="font-display text-3xl font-extrabold text-ink md:text-4xl">
            Quem contrata, recomenda
          </h2>
          <div className="mt-5 inline-flex items-center gap-3 rounded-full bg-white px-5 py-2.5 shadow-soft">
            <span className="font-display text-2xl font-extrabold text-ink">
              {site.rating}
            </span>
            <span className="flex text-amber-brand">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </span>
            <span className="text-sm font-medium text-ink/60">
              {site.reviewCount} avaliações no Google
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-soft">
                <Quote className="h-8 w-8 text-amber-brand/40" />
                <div className="mt-3 flex text-amber-brand">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-ink/75">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 font-display text-base font-bold text-brand">
                    {r.name.charAt(0)}
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5 font-semibold text-ink">
                      {r.name}
                      {r.guide && (
                        <BadgeCheck className="h-4 w-4 text-brand" aria-label="Local Guide" />
                      )}
                    </div>
                    <p className="text-xs text-ink/55">
                      {r.meta} · {r.when}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 text-center">
          <a
            href={site.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-dark"
          >
            Ver todas as avaliações no Google →
          </a>
        </Reveal>
      </div>
    </section>
  );
}

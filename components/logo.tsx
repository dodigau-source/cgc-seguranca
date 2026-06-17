import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  /** Texto claro (para usar sobre fundo escuro) */
  light?: boolean;
  showText?: boolean;
}

/** Marca da CGC: escudo monograma + wordmark. */
export function Logo({ className, light = false, showText = true }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-navy to-brand-dark shadow-soft ring-1 ring-white/10">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
          <path
            d="M12 2 4 5v6c0 5 3.4 8.3 8 11 4.6-2.7 8-6 8-11V5l-8-3Z"
            fill="#F5A524"
          />
          <path
            d="m9 12 2.2 2.2L15.5 10"
            stroke="#0B1B2E"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              'font-display text-lg font-extrabold tracking-tight',
              light ? 'text-white' : 'text-ink'
            )}
          >
            CGC
          </span>
          <span
            className={cn(
              'text-[10px] font-medium uppercase tracking-[0.18em]',
              light ? 'text-blue-200/80' : 'text-brand'
            )}
          >
            Segurança e Serviços
          </span>
        </span>
      )}
    </span>
  );
}

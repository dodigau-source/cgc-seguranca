import { ReactNode } from 'react';
import { whatsappLink, defaultWhatsappMessage } from '@/lib/site';
import { cn } from '@/lib/utils';
import { WhatsappIcon } from '@/components/icons';

interface WhatsAppButtonProps {
  message?: string;
  children: ReactNode;
  className?: string;
  variant?: 'wa' | 'amber' | 'ghost';
  showIcon?: boolean;
}

/** Botão/link reutilizável que abre o WhatsApp com mensagem pré-preenchida. */
export function WhatsAppButton({
  message,
  children,
  className,
  variant = 'wa',
  showIcon = true,
}: WhatsAppButtonProps) {
  const variantClass =
    variant === 'wa' ? 'btn-wa' : variant === 'amber' ? 'btn-amber' : 'btn-ghost';

  return (
    <a
      href={whatsappLink(message ?? defaultWhatsappMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(variantClass, className)}
    >
      {showIcon && <WhatsappIcon className="h-5 w-5" />}
      {children}
    </a>
  );
}

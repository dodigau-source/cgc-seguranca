'use client';

import { useEffect } from 'react';

/**
 * Ativa o scroll suave (para os links de âncora do menu) somente depois que o
 * usuário passa do hero. No topo, o hero faz "scroll lock" reposicionando em
 * (0,0); com scroll suave isso entraria em loop, então mantemos instantâneo lá.
 */
export function SmoothScroll() {
  useEffect(() => {
    const onScroll = () => {
      const past = window.scrollY > window.innerHeight * 0.6;
      document.documentElement.classList.toggle('smooth-anchors', past);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return null;
}

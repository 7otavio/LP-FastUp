import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Logo } from '../Logo';
import { ProductionVisual } from './ProductionVisual';

// O player (Remotion) é pesado: só carrega depois que a página terminou de carregar e o navegador ficou ocioso.
const BrandPlayer = lazy(() => import('./BrandPlayer'));

function BrandPoster({ onPlay }: { onPlay?: () => void }) {
  return (
    <>
      <div className="film-surface film-poster">
        <ProductionVisual />
        <Logo className="absolute left-6 top-6 w-[140px]" />
        <div className="absolute left-[6.25%] top-[15.5%] font-display font-bold leading-[1.04] tracking-tight text-white" style={{ fontSize: 'clamp(32px, 8vw, 56px)' }}>Gravação<br /><span className="text-brand-300">em foco.</span></div>
        {onPlay && (
          <button type="button" onClick={onPlay} className="btn btn-secondary btn-sm absolute bottom-5 right-5 bg-ink-900/70" aria-label="Ver a animação da Fast Up">
            <Play className="h-3.5 w-3.5 fill-current text-brand-300" /> Ver animação
          </button>
        )}
      </div>
      <div className="film-poster-caption">Vídeo. Tráfego. Estratégia.<ArrowUpRight className="h-5 w-5 text-brand-300" /></div>
    </>
  );
}

/** Espera o load da página e um momento ocioso do navegador. */
function depoisDoCarregamento(callback: () => void) {
  let cancelado = false;
  let idle = 0;
  const agendar = () => {
    if (cancelado) return;
    if (typeof window.requestIdleCallback === 'function') idle = window.requestIdleCallback(() => !cancelado && callback(), { timeout: 4000 });
    else idle = setTimeout(() => !cancelado && callback(), 2000) as unknown as number;
  };
  if (document.readyState === 'complete') agendar();
  else window.addEventListener('load', agendar, { once: true });
  return () => {
    cancelado = true;
    window.removeEventListener('load', agendar);
    if (typeof window.cancelIdleCallback === 'function') window.cancelIdleCallback(idle);
    clearTimeout(idle);
  };
}

export function MotionShowcase() {
  const container = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [telaGrande, setTelaGrande] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)');
    const atualizar = () => setTelaGrande(query.matches);
    atualizar();
    query.addEventListener('change', atualizar);
    return () => query.removeEventListener('change', atualizar);
  }, []);

  useEffect(() => {
    // No celular, a animação só carrega se a pessoa pedir (economiza dados e processamento).
    if (reduced || !telaGrande) return;
    let parar = () => {};
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      parar = depoisDoCarregamento(() => setReady(true));
    }, { rootMargin: '200px' });
    if (container.current) observer.observe(container.current);
    return () => { observer.disconnect(); parar(); };
  }, [reduced, telaGrande]);

  const podeTocar = !reduced && !telaGrande && !ready;

  return (
    <figure ref={container} className="motion-showcase" aria-label="Apresentação Fast Up: gravação, edição e tráfego pago para gerar contatos.">
      <div className="showcase-topline"><span className="showcase-status" /> Do REC ao contato <ArrowUpRight className="ml-auto h-4 w-4" /></div>
      {ready && !reduced
        ? <Suspense fallback={<BrandPoster />}><BrandPlayer /></Suspense>
        : <BrandPoster onPlay={podeTocar ? () => setReady(true) : undefined} />}
      <figcaption className="sr-only">Uma apresentação em quatro cenas: gravação de vídeos, edição de conteúdo, campanhas para o público certo e a marca Fast Up.</figcaption>
    </figure>
  );
}

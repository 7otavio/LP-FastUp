import { Clapperboard, Play, VolumeX } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';

type PortfolioProps = {
  titulo?: string;
  texto?: string;
  /** id da seção (âncora). */
  id?: string;
  /** Usa o efeito de entrada da landing (.reveal). Nas páginas Astro fica desligado. */
  animar?: boolean;
};

const minutos = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/**
 * Vídeos reais produzidos pela Fast Up. Funciona na landing (React hidratado) e nas páginas Astro
 * (HTML estático): o player é o nativo do navegador, sem JavaScript, e nada é baixado antes do play.
 */
export function Portfolio({
  titulo = 'Vídeos que a Fast Up produziu',
  texto = 'Trabalhos reais: gravação no imóvel, corretor em cena, edição com legendas e os bastidores de um dia de gravação.',
  id = 'portfolio',
  animar = false,
}: PortfolioProps) {
  const reveal = animar ? 'reveal ' : '';
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="relative">
      <div className={reveal + 'flex flex-wrap items-end justify-between gap-4'}>
        <div className="max-w-2xl">
          <p className="eyebrow">Portfólio</p>
          <h2 id={`${id}-titulo`} className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">{titulo}</h2>
          <p className="mt-4 leading-relaxed text-ink-300">{texto}</p>
        </div>
        <span className="badge badge-muted"><Clapperboard className="h-3.5 w-3.5" />{PORTFOLIO.length} vídeos</span>
      </div>
      <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
        {PORTFOLIO.map((item, i) => (
          <li key={item.id} className={reveal + 'w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-auto'} style={animar ? { transitionDelay: `${i * 70}ms` } : undefined}>
            <figure className="card overflow-hidden">
              <div className="media relative aspect-[9/16]">
                {/* data-poster: a capa só é aplicada quando o vídeo chega perto da tela (script no BaseLayout). */}
                <video
                  className="relative h-full w-full object-cover"
                  src={item.video}
                  data-poster={item.poster}
                  width={item.largura}
                  height={item.altura}
                  controls
                  playsInline
                  preload="none"
                  muted={item.mudo}
                  aria-label={`${item.tipo}: ${item.titulo}`}
                />
                <span className="badge badge-glass pointer-events-none absolute left-3 top-3"><Play className="h-3 w-3 fill-current text-brand-300" />{minutos(item.duracao)}</span>
                {item.mudo && <span className="badge badge-glass pointer-events-none absolute right-3 top-3"><VolumeX className="h-3 w-3" />Sem som</span>}
              </div>
              <figcaption className="p-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-300">{item.tipo}</span>
                <p className="mt-1 font-display text-base font-bold leading-snug text-white">{item.titulo}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-300">{item.descricao}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

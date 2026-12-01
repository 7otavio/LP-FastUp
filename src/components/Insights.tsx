import { ArrowRight, ArrowUpRight, BookOpen, Clock, LayoutGrid } from 'lucide-react';
import { CATEGORY_ICON } from '@/lib/icons';

export type Destaque = {
  url: string;
  titulo: string;
  categoria: string;
  categoriaSlug: string;
  minutos: number;
  imagem: { src: string; srcSet: string; alt: string; width: number; height: number };
};

type InsightsProps = {
  posts: Destaque[];
  totalPosts: number;
  totalSolucoes: number;
};

/** Home: guias do blog e atalho para as soluções (dados reais vindos das coleções de conteúdo). */
export function Insights({ posts, totalPosts, totalSolucoes }: InsightsProps) {
  if (!posts.length) return null;
  return (
    <section id="conteudo-e-solucoes" aria-labelledby="insights-titulo" className="relative section-py">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="mx-auto max-w-7xl container-px">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Conteúdo e soluções</p>
            <h2 id="insights-titulo" className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              Aprenda com quem vive o <span className="text-gradient-green">mercado imobiliário</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-200">Guias práticos sobre anúncios, vídeo, atendimento e gestão, e como aplicamos cada serviço ao seu tipo de imóvel.</p>
          </div>
          <a href="/blog/" className="btn btn-secondary btn-md group">Ver os {totalPosts} artigos <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></a>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {posts.map((post, i) => {
            const Icon = CATEGORY_ICON[post.categoriaSlug] ?? BookOpen;
            return (
            <a key={post.url} href={post.url} className="reveal card-link group flex flex-col overflow-hidden" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="media media-zoom aspect-[16/10]">
                <img src={post.imagem.src} srcSet={post.imagem.srcSet} sizes="(min-width: 1024px) 400px, 100vw" alt={post.imagem.alt} width={post.imagem.width} height={post.imagem.height} loading="lazy" decoding="async" />
                <div className="shade-b opacity-60" />
                <span className="badge badge-glass absolute left-4 top-4"><Icon className="h-3.5 w-3.5 text-brand-300" />{post.categoria}</span>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-display text-lg font-bold leading-snug text-white transition-colors group-hover:text-brand-100">{post.titulo}</h3>
                <div className="mt-auto flex items-center justify-between pt-5">
                  <span className="flex items-center gap-1.5 text-xs text-ink-400"><Clock className="h-3.5 w-3.5" />{post.minutos} min de leitura</span>
                  <span className="card-arrow"><ArrowUpRight className="h-4 w-4" /></span>
                </div>
              </div>
            </a>
            );
          })}
        </div>

        <a href="/solucoes/" className="reveal card-link group mt-5 flex flex-col gap-5 overflow-hidden p-6 sm:flex-row sm:items-center sm:p-8">
          <span className="icon-tile-solid"><LayoutGrid className="h-5 w-5" /></span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-xl font-bold text-white">{totalSolucoes} soluções por tipo de operação</p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-300">Loteamentos, lançamentos, alto padrão, locação, imóveis na praia e mais: veja como vídeo e tráfego pago se adaptam a cada caso.</p>
          </div>
          <span className="card-arrow"><ArrowUpRight className="h-4 w-4" /></span>
        </a>
      </div>
    </section>
  );
}

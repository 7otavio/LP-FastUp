import { whatsappLink } from '@/contact';
import { ArrowDown, ArrowLeft, ArrowRight, Camera, Check, Handshake, Home, Megaphone, MessageCircle, Plus, Video } from 'lucide-react';
import { Portfolio } from '@/components/Portfolio';
import { DIFERENCIAIS_PROPRIETARIO, ENTREGAS_PROPRIETARIO, ETAPAS_PROPRIETARIO, FAQ_PROPRIETARIO, GUIAS_PROPRIETARIO } from '@/data/proprietarios';

const MENSAGEM = 'Olá! Vim pelo site da Fast Up e quero vender meu imóvel.';

/** Um ícone por item de DIFERENCIAIS_PROPRIETARIO, na mesma ordem. */
const ICONES = [Camera, Video, Megaphone, Handshake];

const LINK = 'font-medium text-brand-300 underline decoration-brand-500/40 underline-offset-4 hover:text-brand-200';

/**
 * Página /vender-meu-imovel/ (antiga /proprietarios/): divulgação e venda para proprietários.
 * Palavra-chave principal: "vender meu imóvel".
 */
export function Brokerage() {
  return (
    <section id="vender-meu-imovel" aria-labelledby="vender-titulo" className="relative overflow-hidden pb-20 pt-28 lg:pb-28 lg:pt-36">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30 mask-fade-y" />
      <div className="relative mx-auto max-w-7xl container-px">
        <a href="/" className="btn btn-ghost btn-sm -ml-3 group"><ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />Voltar para a Fast Up</a>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div className="hero-copy">
            <span className="hero-eyebrow badge badge-brand"><Home className="h-3.5 w-3.5" /> Para proprietários</span>
            <h1 id="vender-titulo" className="hero-title mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl">
              <span className="hero-line">Quer vender seu imóvel?</span>{' '}
              <span className="hero-line text-gradient-green" style={{ animationDelay: '100ms' }}>Nós cuidamos da divulgação e da venda!</span>
            </h1>
            <p className="hero-body mt-6 max-w-xl text-lg leading-relaxed text-ink-200">
              Se você pensou “quero vender meu imóvel” em Belo Horizonte ou na região metropolitana, a Fast Up cuida do caminho:
              fotos profissionais, vídeos e anúncios digitais para atrair potenciais compradores, com atendimento até a venda.
            </p>
            <div className="hero-actions mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink(MENSAGEM)} target="_blank" rel="noreferrer noopener" className="primary-cta btn btn-primary btn-lg"><MessageCircle className="h-5 w-5" />Quero vender meu imóvel</a>
              <a href="#como-funciona" className="btn btn-secondary btn-lg group">Como funciona <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" /></a>
            </div>
          </div>

          <figure className="reveal relative">
            <div className="media aspect-[4/3] rounded-[2rem] border border-white/10 shadow-panel">
              <img src="/assets/vender-meu-imovel-sala-de-estar.webp" srcSet="/assets/vender-meu-imovel-sala-de-estar-800.webp 800w, /assets/vender-meu-imovel-sala-de-estar.webp 1200w" sizes="(min-width: 1024px) 600px, 100vw" width={1200} height={900} alt="Sala de estar iluminada, com sofá de couro e janelas amplas, pronta para as fotos de venda" fetchPriority="high" />
              <div className="shade-b opacity-60" />
            </div>
            <div className="surface relative mx-3 -mt-8 flex items-center gap-3 bg-ink-800/90 p-4 backdrop-blur-xl sm:absolute sm:-bottom-6 sm:left-6 sm:mx-0 sm:mt-0">
              <span className="icon-tile-solid"><Video className="h-5 w-5" /></span>
              <span className="icon-tile-solid -ml-5 ring-4 ring-ink-800"><Megaphone className="h-5 w-5" /></span>
              <p className="ml-1 text-sm font-semibold leading-snug text-white">Fotos, vídeo e anúncios<span className="block text-xs font-normal text-ink-300">para o seu imóvel aparecer</span></p>
            </div>
          </figure>
        </div>

        <section aria-labelledby="diferenciais-titulo" className="mt-24 sm:mt-28">
          <div className="reveal max-w-2xl">
            <p className="eyebrow">Por que a Fast Up</p>
            <h2 id="diferenciais-titulo" className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">Por que vender meu imóvel com a Fast Up?</h2>
            <p className="mt-4 leading-relaxed text-ink-200">
              Um imóvel bem apresentado recebe mais atenção de quem está procurando. Por isso a nossa imobiliária começa pela apresentação:
              cada imóvel ganha fotos, vídeo e anúncios próprios, e você tem quem cuide dos interessados.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DIFERENCIAIS_PROPRIETARIO.map((item, i) => {
              const Icone = ICONES[i];
              return (
                <li key={item.titulo} className="reveal motion-card card p-6" style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="icon-tile"><Icone className="h-5 w-5" /></span>
                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-white">{item.titulo}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-200">{item.texto}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <div id="como-funciona" className="mt-24 scroll-mt-28">
          <div className="reveal max-w-2xl">
            <p className="eyebrow">Como funciona</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">Como vender meu imóvel em quatro passos</h2>
          </div>
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {ETAPAS_PROPRIETARIO.map((etapa, i) => (
              <li key={etapa.titulo} className="reveal motion-card relative rounded-3xl border border-white/10 bg-ink-900/60 p-6 backdrop-blur-sm" style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-brand-500/40 bg-ink-900 font-display text-sm font-bold text-brand-300 shadow-glow-sm">{i + 1}</span>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{etapa.titulo}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-200">{etapa.texto}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="reveal relative mt-16 overflow-hidden rounded-[2rem] border border-brand-500/20 bg-gradient-to-br from-brand-500/[0.12] via-ink-800 to-ink-900 p-7 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
            <div>
              <h2 className="font-display text-3xl font-extrabold leading-tight text-white">O que está incluído na divulgação e na venda</h2>
              <p className="mt-3 leading-relaxed text-ink-300">
                Da primeira foto à proposta, você sabe quem cuida de cada parte do trabalho.
              </p>
              <div className="media mt-6 aspect-[4/3] rounded-2xl border border-white/10">
                <img src="/assets/vender-meu-imovel-fachada-com-piscina-800.webp" srcSet="/assets/vender-meu-imovel-fachada-com-piscina-800.webp 800w, /assets/vender-meu-imovel-fachada-com-piscina.webp 1200w" sizes="(min-width: 1024px) 400px, 90vw" width={1200} height={900} alt="Fachada de casa moderna de dois andares com piscina e varanda" loading="lazy" decoding="async" />
              </div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:content-center">
              {ENTREGAS_PROPRIETARIO.map((item) => (
                <li key={item} className="flex gap-3 rounded-2xl border border-white/[0.08] bg-ink-900/50 p-4 text-[15px] leading-snug text-ink-100">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-500 text-ink-900"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24">
          <Portfolio animar titulo="Vídeos de imóveis que a Fast Up produziu" texto="Trabalhos reais, para você ver como um imóvel pode ser apresentado a quem vai comprar." />
        </div>

        <section aria-labelledby="guias-titulo" className="mt-24">
          <div className="reveal max-w-2xl">
            <p className="eyebrow">Antes de anunciar</p>
            <h2 id="guias-titulo" className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">Como se preparar para vender o imóvel</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {GUIAS_PROPRIETARIO.map((guia, i) => (
              <a key={guia.href} href={guia.href} className="reveal card-link group flex flex-col p-6 sm:p-7" style={{ transitionDelay: `${i * 80}ms` }}>
                <h3 className="font-display text-lg font-bold leading-snug text-white">{guia.titulo}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-200">{guia.texto}</p>
                <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand-300">{guia.link} <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" /></span>
              </a>
            ))}
          </div>
          <p className="reveal mt-8 max-w-3xl leading-relaxed text-ink-200">
            Quer ver como trabalhamos em cada tipo de imóvel? Conheça o <a href="/solucoes/video-imobiliario-para-imoveis-usados/" className={LINK}>vídeo para imóveis usados</a>,
            os <a href="/solucoes/trafego-pago-para-imoveis-de-alto-padrao/" className={LINK}>anúncios para imóveis de alto padrão</a> e
            o nosso <a href="/marketing-imobiliario-bh/" className={LINK}>atendimento em BH e região metropolitana</a>, ou saiba mais <a href="/sobre/" className={LINK}>sobre a Fast Up</a>.
          </p>
        </section>

        <div className="mt-24 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="reveal">
            <p className="eyebrow">Dúvidas</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">Dúvidas de quem quer vender um imóvel</h2>
            <p className="mt-4 leading-relaxed text-ink-300">Custos, prazo, documentos e financiamento: o que saber antes de colocar o imóvel à venda.</p>
          </div>
          <div className="space-y-3">
            {FAQ_PROPRIETARIO.map((item, i) => (
              <details key={item.pergunta} className="faq-item group card open:border-brand-500/30 open:bg-white/[0.04]" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-2xl px-5 py-4 text-left font-medium text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/50 sm:px-6 sm:py-5">
                  <span className="leading-snug">{item.pergunta}</span>
                  <span aria-hidden="true" className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 text-brand-300 transition-all duration-300 group-open:rotate-45 group-open:border-brand-500/50 group-open:bg-brand-500 group-open:text-ink-900"><Plus className="h-4 w-4" /></span>
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-ink-200 sm:px-6 sm:pb-6">{item.resposta}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="reveal relative mt-16 overflow-hidden rounded-[2rem] border border-brand-500/25 bg-gradient-to-r from-brand-500/15 via-ink-800 to-ink-900 p-7 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">Pronto para vender seu imóvel?</p>
              <p className="mt-3 leading-relaxed text-ink-200">Conte sobre o seu imóvel pelo WhatsApp e veja como a Fast Up cuida da divulgação e da venda.</p>
            </div>
            <a href={whatsappLink(MENSAGEM)} target="_blank" rel="noreferrer noopener" className="btn btn-primary btn-lg shrink-0"><MessageCircle className="h-5 w-5" />Falar no WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}

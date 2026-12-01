import { whatsappLink } from '@/contact';
import { ArrowDown, ArrowLeft, Home, Megaphone, MessageCircle, Video } from 'lucide-react';

const STEPS = [
  { icon: Video, title: 'Conteúdo que valoriza', text: 'Produção de vídeo para apresentar o seu imóvel.' },
  { icon: Megaphone, title: 'Anúncios com estratégia', text: 'Tráfego pago para dar visibilidade ao imóvel.' },
  { icon: MessageCircle, title: 'Contatos reais', text: 'Marketing pensado para gerar conversas com interessados.' },
];

const MENSAGEM = 'Olá! Vim pelo site da Fast Up e quero falar sobre a venda do meu imóvel.';

export function Brokerage() {
  return (
    <section id="corretagem" aria-labelledby="corretagem-titulo" className="relative overflow-hidden pb-20 pt-28 lg:pb-28 lg:pt-36">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30 mask-fade-y" />
      <div className="relative mx-auto max-w-7xl container-px">
        <a href="/" className="btn btn-ghost btn-sm -ml-3 group"><ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />Voltar para a Fast Up</a>

        <div className="mt-8 grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <div className="hero-copy">
            <span className="hero-eyebrow badge badge-brand"><Home className="h-3.5 w-3.5" /> Para proprietários</span>
            <h1 id="corretagem-titulo" className="hero-title mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              <span className="hero-line">Seu imóvel com</span>
              <span className="hero-line text-gradient-green" style={{ animationDelay: '100ms' }}>marketing por trás.</span>
            </h1>
            <p className="hero-body mt-6 max-w-xl text-lg leading-relaxed text-ink-200">A Fast Up também atua na venda do seu imóvel. Unimos produção de vídeo e tráfego pago para valorizar a apresentação, dar visibilidade e gerar contatos.</p>
            <div className="hero-actions mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink(MENSAGEM)} target="_blank" rel="noreferrer noopener" className="primary-cta btn btn-primary btn-lg"><MessageCircle className="h-5 w-5" />Falar sobre meu imóvel</a>
              <a href="#como-funciona" className="btn btn-secondary btn-lg group">Como funciona <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" /></a>
            </div>
          </div>

          <figure className="reveal relative">
            <div className="media aspect-[4/3] rounded-[2rem] border border-white/10 shadow-panel">
              <img src="/assets/interior.jpg" width={1200} height={900} alt="Sala de estar iluminada com decoração contemporânea" fetchPriority="high" />
              <div className="shade-b opacity-60" />
            </div>
            <div className="surface relative mx-3 -mt-8 flex items-center gap-3 bg-ink-800/90 p-4 backdrop-blur-xl sm:absolute sm:-bottom-6 sm:left-6 sm:mx-0 sm:mt-0">
              <span className="icon-tile-solid"><Video className="h-5 w-5" /></span>
              <span className="icon-tile-solid -ml-5 ring-4 ring-ink-800"><Megaphone className="h-5 w-5" /></span>
              <p className="ml-1 text-sm font-semibold leading-snug text-white">Vídeo + tráfego pago<span className="block text-xs font-normal text-ink-300">para o seu imóvel aparecer</span></p>
            </div>
          </figure>
        </div>

        <div id="como-funciona" className="mt-28 scroll-mt-28">
          <div className="reveal max-w-2xl">
            <p className="eyebrow">Como funciona</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-white sm:text-4xl">Do vídeo ao contato, em três frentes</h2>
          </div>
          <div className="relative mt-10">
          <div aria-hidden="true" className="pointer-events-none absolute left-[2.75rem] right-[2.75rem] top-[2.75rem] hidden h-px bg-gradient-to-r from-brand-500/60 via-white/15 to-brand-500/20 md:block" />
          <ol className="grid gap-4 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <li key={step.title} className="reveal motion-card relative rounded-3xl border border-white/10 bg-ink-900/60 p-6 backdrop-blur-sm sm:p-7" style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="flex items-center justify-between">
                  <span className="icon-tile-solid relative z-10"><step.icon className="h-5 w-5" /></span>
                  <span className="font-display text-4xl font-extrabold text-white/10">0{i + 1}</span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-white">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-ink-200">{step.text}</p>
              </li>
            ))}
          </ol>
          </div>
        </div>

        <div className="reveal relative mt-14 overflow-hidden rounded-[2rem] border border-brand-500/25 bg-gradient-to-r from-brand-500/15 via-ink-800 to-ink-900 p-7 sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">Quer vender com mais visibilidade?</p>
              <p className="mt-3 leading-relaxed text-ink-200">Conte sobre o seu imóvel pelo WhatsApp e veja como a Fast Up pode ajudar.</p>
            </div>
            <a href={whatsappLink(MENSAGEM)} target="_blank" rel="noreferrer noopener" className="btn btn-primary btn-lg shrink-0"><MessageCircle className="h-5 w-5" />Falar no WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}

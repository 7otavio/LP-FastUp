import { EMAIL, WHATSAPP_DISPLAY, whatsappLink } from '@/contact';
import { AREA, FOOTER_LINKS, NAV, NAV_INICIO, SITE } from '@/config/site';
import { ArrowUpRight, Instagram, MapPin, MessageCircle, Mail } from 'lucide-react';
import { Logo } from './Logo';

const COLUNAS = [
  { titulo: 'Navegação', links: [NAV_INICIO, ...NAV.map(({ href, label }) => ({ href, label }))] },
  { titulo: 'Blog', links: FOOTER_LINKS.blog },
  { titulo: 'Soluções', links: FOOTER_LINKS.solucoes },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-ink-900">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[720px] -translate-x-1/2 rounded-full bg-brand-500/[0.07] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl container-px pb-10 pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div className="max-w-sm">
            <a href="/" aria-label="Fast Up — início" className="inline-block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/60"><Logo className="w-[176px]" /></a>
            <p className="mt-5 text-sm leading-relaxed text-ink-300">
              Marketing digital focado no mercado imobiliário. Produção de vídeo, tráfego pago, sites e
              estratégia para corretores, imobiliárias e proprietários.
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-ink-300"><MapPin className="h-4 w-4 shrink-0 text-brand-400" />{AREA.regiao}</p>
            <p className="mt-4 font-display text-sm font-semibold text-white">Você no topo do mercado imobiliário.</p>
            <div className="mt-6 flex flex-col gap-2.5 text-sm text-ink-200">
              <a href={whatsappLink()} target="_blank" rel="noreferrer noopener" className="inline-flex w-fit items-center gap-2.5 rounded-md transition-colors hover:text-brand-300">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500/10 text-brand-300"><MessageCircle className="h-4 w-4" /></span>{WHATSAPP_DISPLAY}
              </a>
              <a href={`mailto:${EMAIL}`} className="inline-flex w-fit items-center gap-2.5 rounded-md transition-colors hover:text-brand-300">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500/10 text-brand-300"><Mail className="h-4 w-4" /></span>{EMAIL}
              </a>
              <a href={SITE.instagram} target="_blank" rel="noreferrer noopener" className="inline-flex w-fit items-center gap-2.5 rounded-md transition-colors hover:text-brand-300">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500/10 text-brand-300"><Instagram className="h-4 w-4" /></span>@sejafastup
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLUNAS.map((coluna) => (
              <nav key={coluna.titulo} aria-label={`Rodapé: ${coluna.titulo}`} className={coluna.titulo === 'Blog' ? 'col-span-2 sm:col-span-1' : undefined}>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">{coluna.titulo}</h2>
                <ul className="mt-5 space-y-3">
                  {coluna.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className="group inline-flex items-start gap-1 rounded-md text-sm leading-snug text-ink-200 transition-colors hover:text-white">
                        {link.label}
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-400 opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.07] pt-6 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Fast Up · MKT Imobiliário. Todos os direitos reservados.</p>
          <p>
            <span className="font-semibold text-brand-400">Fast</span>, porque o mercado não espera ·{' '}
            <span className="font-semibold text-brand-400">Up</span>, porque o objetivo é sempre crescer.
          </p>
        </div>
      </div>
    </footer>
  );
}

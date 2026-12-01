import { whatsappLink } from '@/contact';
import { NAV, NAV_INICIO, SITE } from '@/config/site';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Instagram, Menu, MessageCircle, X } from 'lucide-react';
import { Logo } from './Logo';
import { useActiveSection } from '@/hooks/useReveal';

const IDS = ['inicio', ...NAV.flatMap((link) => (link.section ? [link.section] : []))];

type NavbarProps = { isHome?: boolean };

export function Navbar({ isHome = true }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const section = useActiveSection(IDS);
  const active = isHome ? section : '';
  const isActive = (link: { href: string; section?: string }) => !!link.section && link.section === active;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.querySelector<HTMLButtonElement>('button')?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
      if (event.key !== 'Tab') return;
      const controls = panel.current?.querySelectorAll<HTMLElement>('a[href], button');
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onResize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
      menuButton.current?.focus();
    };
  }, [open]);

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-brand-500 focus:px-4 focus:py-3 focus:text-ink-900">Ir para o conteúdo</a>
      <header className={'fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ' + (scrolled ? 'border-white/[0.06] bg-ink-900/70 backdrop-blur-xl' : 'border-transparent bg-transparent')}>
        <nav aria-label="Navegação principal" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 container-px lg:h-[4.5rem]">
          <a href="/" aria-label="Fast Up — início" className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/60"><Logo className="w-[132px] sm:w-[150px]" /></a>

          <ul className="hidden items-center gap-0.5 rounded-full border border-white/[0.07] bg-ink-900/40 p-1 backdrop-blur-md lg:flex">
            {NAV.map((link) => (
              <li key={link.href}>
                <a href={link.href} aria-current={isActive(link) ? 'location' : undefined} className={'relative block rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400/60 ' + (isActive(link) ? 'bg-white/[0.08] text-white' : 'text-ink-200 hover:text-white')}>
                  {link.label}
                  {isActive(link) && <span aria-hidden="true" className="absolute inset-x-4 -bottom-[5px] h-px bg-brand-400 shadow-[0_0_8px_#54D654]" />}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href={SITE.instagram} target="_blank" rel="noreferrer noopener" className="btn btn-ghost btn-icon hidden border border-white/10 sm:inline-flex" aria-label="Instagram da Fast Up">
              <Instagram className="h-4 w-4" />
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer noopener" className="btn btn-primary btn-sm sm:min-h-10 sm:px-5">
              <MessageCircle className="h-4 w-4" /> Fale conosco
            </a>
            <button ref={menuButton} type="button" onClick={() => setOpen(true)} className="btn btn-secondary btn-icon lg:hidden" aria-label="Abrir menu" aria-expanded={open} aria-controls="mobile-menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div id="mobile-menu" role="dialog" aria-modal="true" aria-labelledby="menu-title" className="fixed inset-0 z-[60] animate-fade-in lg:hidden">
          <div className="absolute inset-0 bg-ink-900/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div ref={panel} className="absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto border-l border-white/10 bg-ink-800 p-6">
            <div className="flex items-center justify-between gap-4">
              <p id="menu-title" className="sr-only">Menu principal</p>
              <Logo className="w-[132px]" />
              <button type="button" onClick={() => setOpen(false)} className="btn btn-secondary btn-icon" aria-label="Fechar menu"><X className="h-5 w-5" /></button>
            </div>
            <nav aria-label="Navegação móvel" className="mt-8">
              <ul className="flex flex-col gap-1">
                {[NAV_INICIO, ...NAV].map((link) => {
                  const ativo = isActive(link);
                  return (
                    <li key={link.href}>
                      <a href={link.href} onClick={() => setOpen(false)} aria-current={ativo ? 'location' : undefined} className={'flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-colors ' + (ativo ? 'bg-brand-500/10 text-white ring-1 ring-inset ring-brand-500/30' : 'text-ink-200 hover:bg-white/5 hover:text-white')}>
                        {link.label}<ArrowUpRight className="h-4 w-4 text-brand-400" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="mt-auto space-y-3 pt-8">
              <a href={SITE.instagram} target="_blank" rel="noreferrer noopener" className="btn btn-secondary btn-md w-full"><Instagram className="h-4 w-4" /> @sejafastup</a>
              <a href={whatsappLink()} target="_blank" rel="noreferrer noopener" onClick={() => setOpen(false)} className="btn btn-primary btn-md w-full"><MessageCircle className="h-4 w-4" /> Falar no WhatsApp</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

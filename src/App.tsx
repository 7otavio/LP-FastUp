import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { Brokerage } from '@/components/Brokerage';
import { Course } from '@/components/Course';
import { Insights, type Destaque } from '@/components/Insights';
import { Portfolio } from '@/components/Portfolio';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { useReveal } from '@/hooks/useReveal';
import { PageMotion } from '@/components/motion/PageMotion';
import { lazy, Suspense, useEffect, useState } from 'react';

// Fundo animado: decorativo, carrega depois do conteúdo (quando o navegador fica ocioso).
const BackgroundScene = lazy(() => import('@/components/motion/BackgroundScene').then((m) => ({ default: m.BackgroundScene })));

type AppProps = {
  /** Qual página da landing renderizar. Vem da rota Astro (index ou proprietarios). */
  page?: 'home' | 'proprietarios';
  destaques?: Destaque[];
  totalPosts?: number;
  totalSolucoes?: number;
};

function App({ page = 'home', destaques = [], totalPosts = 0, totalSolucoes = 0 }: AppProps) {
  const ref = useReveal<HTMLDivElement>();
  const isOwnersPage = page === 'proprietarios';
  const [fundo, setFundo] = useState(false);

  useEffect(() => {
    const iniciar = () => setFundo(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(iniciar, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(iniciar, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div ref={ref} className="relative isolate min-h-screen bg-ink-900 text-ink-100">
      {fundo && <Suspense fallback={null}><BackgroundScene /></Suspense>}
      <PageMotion />
      <Navbar isHome={!isOwnersPage} />
      <main id="conteudo">
        {isOwnersPage ? <Brokerage /> : (
          <>
            <Hero />
            <Marquee />
            <About />
            <Services />
            <div className="relative mx-auto max-w-7xl container-px pb-20 sm:pb-28">
              <Portfolio animar />
            </div>
            <Course />
            <Insights posts={destaques} totalPosts={totalPosts} totalSolucoes={totalSolucoes} />
          </>
        )}
        <Contact publico={isOwnersPage ? 'proprietarios' : 'mercado'} />
      </main>
      <Footer />
    </div>
  );
}

export default App;

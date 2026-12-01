import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Marquee } from '@/components/Marquee';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { Brokerage } from '@/components/Brokerage';
import { Course } from '@/components/Course';
import { Insights, type Destaque } from '@/components/Insights';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { useReveal } from '@/hooks/useReveal';
import { PageMotion } from '@/components/motion/PageMotion';
import { BackgroundScene } from '@/components/motion/BackgroundScene';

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

  return (
    <div ref={ref} className="relative isolate min-h-screen bg-ink-900 text-ink-100">
      <BackgroundScene />
      <PageMotion />
      <Navbar isHome={!isOwnersPage} />
      <main id="conteudo">
        {isOwnersPage ? <Brokerage /> : (
          <>
            <Hero />
            <Marquee />
            <About />
            <Services />
            <Course />
            <Insights posts={destaques} totalPosts={totalPosts} totalSolucoes={totalSolucoes} />
          </>
        )}
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

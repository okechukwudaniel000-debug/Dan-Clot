import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { ThemeProvider } from './context/ThemeContext';
import { CartProvider } from './context/CartContext';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import FeaturedCollections from './components/FeaturedCollections';
import EditorialBanner from './components/EditorialBanner';
import FeaturedProducts from './components/FeaturedProducts';
import LookbookPortfolio from './components/LookbookPortfolio';
import WhyChoose from './components/WhyChoose';
import Storytelling from './components/Storytelling';
import Reviews from './components/Reviews';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProductModal, { type ModalSubject } from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import type { CoutureFinishKey } from './three/proceduralTextures';
import type { CollectionItem, ProductPiece } from './data/catalog';

function StorefrontShell() {
  const [activeFinish, setActiveFinish] = useState<CoutureFinishKey>('agbada');
  const [modalSubject, setModalSubject] = useState<ModalSubject | null>(null);
  const scrollProgressRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ({ scroll }: { scroll: number }) => {
      const heroSpan = Math.max(window.innerHeight * 0.9, 500);
      scrollProgressRef.current = Math.min(1, Math.max(0, scroll / heroSpan));
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const navigateTo = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openCollectionModal = (c: CollectionItem) => {
    setModalSubject({
      id: c.id,
      name: c.name,
      category: c.category,
      priceNgn: c.priceNgn,
      fabric: c.fabric,
      description: c.longDesc,
      image: c.image,
    });
  };

  const openProductModal = (p: ProductPiece) => {
    setModalSubject({
      id: p.id,
      name: p.name,
      category: p.collection,
      priceNgn: p.priceNgn,
      fabric: p.fabric,
      description: p.desc,
      image: p.image,
    });
  };

  return (
    <div className="min-h-screen bg-canvas text-primary flex flex-col">
      <Navigation onNavigate={navigateTo} />

      <main className="flex-1">
        <Hero
          activeFinish={activeFinish}
          onSelectFinish={setActiveFinish}
          scrollProgressRef={scrollProgressRef}
          onExploreCollections={() => navigateTo('collections')}
          onExploreFeatured={() => navigateTo('featured')}
        />

        <FeaturedCollections
          onSelectCollection={openCollectionModal}
          onPreviewFinish={setActiveFinish}
        />

        <EditorialBanner onExplore={() => navigateTo('featured')} />

        <FeaturedProducts onInspectProduct={openProductModal} />

        <LookbookPortfolio onBookFitting={() => navigateTo('contact')} />

        <WhyChoose />

        <Storytelling />

        <Reviews />

        <About />

        <Contact onSelectLookbook={() => navigateTo('lookbook')} />
      </main>

      <Footer onNavigate={navigateTo} />

      <ProductModal subject={modalSubject} onClose={() => setModalSubject(null)} />
      <CartDrawer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <StorefrontShell />
      </CartProvider>
    </ThemeProvider>
  );
}

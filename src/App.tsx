import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { TRANSLATIONS, type Locale } from './i18n/translations';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeStrip } from './components/MarqueeStrip';
import { BrandStatement } from './components/BrandStatement';
import { ServicesSection } from './components/ServicesSection';
import { SignatureThemes } from './components/SignatureThemes';
import { PortfolioSection } from './components/PortfolioSection';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { PackagesSection } from './components/PackagesSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import { BookingAndContactSection } from './components/BookingAndContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { GiftRibbonDivider } from './components/Ornament';

export default function App() {
  const [locale, setLocale] = useState<Locale>('en');
  const lenisRef = useRef<Lenis | null>(null);

  // Sync HTML lang & dir attributes for seamless EN (LTR) / اردو (RTL) switching
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ur' ? 'rtl' : 'ltr';
  }, [locale]);

  // Lenis smooth scrolling keeping native body scroll & respecting reduced-motion
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigateAnchor = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'en' ? 'ur' : 'en'));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0E0B0D] text-[#F7EDE8]">
        {/* Subtle Global Film Grain */}
        <div className="film-grain fixed inset-0 z-[60]" aria-hidden="true" />

        {/* Desktop Custom Cursor */}
        <CustomCursor viewLabel={TRANSLATIONS[locale].portfolio.viewLabel} />

        {/* 1. Sticky Navbar + Champagne Scroll Progress */}
        <Navbar
          locale={locale}
          onToggleLocale={toggleLocale}
          onNavigateAnchor={handleNavigateAnchor}
        />

        <main>
          {/* 2. Cinematic Full-Screen Hero */}
          <HeroSection locale={locale} onNavigateAnchor={handleNavigateAnchor} />

          {/* 3. Event Types Marquee */}
          <MarqueeStrip locale={locale} />

          {/* 4. Editorial Brand Statement (Blush Ivory) */}
          <BrandStatement locale={locale} />

          {/* Ribbon Transition */}
          <div className="bg-[#0E0B0D]">
            <GiftRibbonDivider dark />
          </div>

          {/* 5. Asymmetrical Services Bento Grid */}
          <ServicesSection locale={locale} />

          {/* 6. Signature Themes Tabbed Gallery (Deep Burgundy) */}
          <SignatureThemes locale={locale} />

          {/* 7. Pinned Horizontal Portfolio + Filters + Lightbox */}
          <PortfolioSection locale={locale} />

          {/* Ribbon Transition */}
          <div className="bg-[#F7EDE8]">
            <GiftRibbonDivider dark={false} />
          </div>

          {/* 8. Before / After Transformation Slider */}
          <BeforeAfterSlider locale={locale} />

          {/* 9. Event Packages (3 Tiers) */}
          <PackagesSection locale={locale} />

          {/* 10. How It Works (4 Steps + Gold Ribbon) */}
          <ProcessSection locale={locale} />

          {/* 11 & 12. Testimonials Carousel + FAQ Accordion */}
          <TestimonialsAndFaq locale={locale} />

          {/* Ribbon Transition */}
          <div className="bg-[#0E0B0D]">
            <GiftRibbonDivider dark />
          </div>

          {/* 13 & 14. Two-Column Booking Brief Form + Faisalabad Contact & Map */}
          <BookingAndContactSection locale={locale} />
        </main>

        {/* 15. Ornate Multi-Column Footer */}
        <Footer locale={locale} onNavigateAnchor={handleNavigateAnchor} />

        {/* Persistent Floating WhatsApp Button + 3s Greeting Bubble */}
        <FloatingWhatsApp locale={locale} />
      </div>
    </MotionConfig>
  );
}

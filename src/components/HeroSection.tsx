import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { buildWhatsAppUrl, getImageById } from '../config/siteConfig';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  locale: Locale;
  onNavigateAnchor: (id: string) => void;
}

const HERO_IMAGE_IDS = ['royal-walima', 'mehndi-dholki', 'entrance-lighting'] as const;

export function HeroSection({ locale, onNavigateAnchor }: HeroSectionProps) {
  const t = TRANSLATIONS[locale];
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  // Ken Burns crossfade between 3 curated event photographs
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_IMAGE_IDS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  // Subtle drifting golden bokeh particles (disabled on reduced-motion or low-core hardware)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowPower =
      typeof navigator !== 'undefined' &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 2;

    if (reduced || lowPower) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = width < 768 ? 16 : 32;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.8,
      vy: -(0.15 + Math.random() * 0.35),
      vx: (Math.random() - 0.5) * 0.22,
      alpha: 0.18 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
    }));

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -12) p.y = height + 12;
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const twinkle = 0.65 + 0.35 * Math.sin(time * 0.0018 + p.phase);
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
        grad.addColorStop(0, `rgba(245, 229, 189, ${p.alpha * twinkle})`);
        grad.addColorStop(0.5, `rgba(227, 201, 143, ${p.alpha * 0.45 * twinkle})`);
        grad.addColorStop(1, 'rgba(227, 201, 143, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const leadWords = t.hero.headlineLead.split(' ');
  const accentWords = t.hero.headlineAccent.split(' ');

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full min-h-[88vh] lg:min-h-screen flex items-end lg:items-center overflow-hidden bg-[#0E0B0D] pt-24 pb-16 lg:py-28"
    >
      {/* Parallax Ken Burns Crossfade Layer */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-12 -bottom-12 pointer-events-none"
        aria-hidden="true"
      >
        {HERO_IMAGE_IDS.map((id, idx) => {
          const asset = getImageById(id);
          const isActive = idx === activeSlide;
          return (
            <div
              key={asset.id}
              className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={asset.url}
                alt={locale === 'ur' ? asset.altUrdu : asset.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${
                  isActive ? 'animate-ken-burns' : ''
                }`}
              />
            </div>
          );
        })}

        {/* Layered Noir & Burgundy Atmospheric Scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0B0D] via-[#0E0B0D]/62 to-[#0E0B0D]/68" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0B0D]/85 via-[#0E0B0D]/40 to-transparent rtl:bg-gradient-to-l" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_32%,rgba(90,20,40,0.34),transparent_58%)]" />
      </motion.div>

      {/* Golden Bokeh & Fairy-Light Particle Layer */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[1]"
        aria-hidden="true"
      />

      {/* Main Editorial Content Container (1280–1440px desktop width) */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12"
      >
        <div className="max-w-5xl">
          {/* Fine Kicker */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs sm:text-sm tracking-[0.22em] text-[#E3C98F] mb-5 lg:mb-7"
          >
            {t.hero.kicker}
          </motion.p>

          {/* Word-by-word Split Text Oversized Hero Headline */}
          <h1
            className={`text-balance leading-[1.03] tracking-tight text-[#F7EDE8] ${
              locale === 'ur'
                ? 'font-urdu text-[clamp(2.4rem,5.2vw,5.4rem)] leading-[1.55]'
                : 'font-display text-[clamp(2.85rem,6.4vw,6.85rem)] font-medium'
            }`}
          >
            <span className="inline-block">
              {leadWords.map((word, idx) => (
                <span key={`${word}-${idx}`} className="inline-block overflow-hidden me-[0.26em]">
                  <motion.span
                    className="inline-block"
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.08 + idx * 0.075,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
            <br className="hidden sm:block" />
            <span className="inline-block">
              {accentWords.map((word, idx) => (
                <span key={`${word}-${idx}`} className="inline-block overflow-hidden me-[0.26em]">
                  <motion.span
                    className={`inline-block text-champagne-foil animate-foil-sweep ${
                      locale === 'en' ? 'italic font-semibold pr-1' : ''
                    }`}
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.32 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          {/* Urdu / English Companion Line */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className={`mt-4 lg:mt-6 text-[#E3C98F]/90 ${
              locale === 'en'
                ? 'font-urdu text-xl sm:text-2xl lg:text-3xl'
                : 'font-display italic text-xl sm:text-2xl tracking-wide'
            }`}
            dir={locale === 'en' ? 'rtl' : 'ltr'}
          >
            {t.hero.urduLine}
          </motion.p>

          {/* Editorial Subcopy */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.68 }}
            className="mt-4 max-w-2xl text-base sm:text-lg text-[#F7EDE8]/82 leading-relaxed"
          >
            {t.hero.subcopy}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-8 lg:mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href={buildWhatsAppUrl(t.hero.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              variant="champagne"
            >
              {t.hero.primaryCta}
            </MagneticButton>

            <MagneticButton
              variant="outline"
              onClick={() => onNavigateAnchor('portfolio')}
            >
              {t.hero.secondaryCta}
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Scroll Cue + Slide Indicator */}
      <div className="absolute bottom-6 inset-x-0 z-10 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
        <button
          type="button"
          onClick={() => onNavigateAnchor('statement')}
          className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#E3C98F]/80 hover:text-[#E3C98F] transition-colors cursor-pointer"
        >
          <span>{t.hero.scrollCue}</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </button>

        <div className="hidden sm:flex items-center gap-2" aria-label="Hero showcase slides">
          {HERO_IMAGE_IDS.map((id, idx) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Show hero scene ${idx + 1}`}
              className={`h-[2px] transition-all duration-300 cursor-pointer ${
                activeSlide === idx
                  ? 'w-9 bg-[#E3C98F]'
                  : 'w-4 bg-[#F7EDE8]/30 hover:bg-[#F7EDE8]/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

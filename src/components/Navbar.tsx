import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { TRANSLATIONS, type Locale } from '../i18n/translations';

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
  onNavigateAnchor: (id: string) => void;
}

export function Navbar({ locale, onToggleLocale, onNavigateAnchor }: NavbarProps) {
  const t = TRANSLATIONS[locale];
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { id: 'services', label: t.nav.services },
    { id: 'themes', label: t.nav.themes },
    { id: 'portfolio', label: t.nav.portfolio },
    { id: 'packages', label: t.nav.packages },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigateAnchor(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0E0B0D]/82 backdrop-blur-xl border-b border-[#E3C98F]/18 shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
          : 'bg-gradient-to-b from-[#0E0B0D]/75 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 h-18 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateAnchor('top');
          }}
          className={`whitespace-nowrap shrink-0 text-[#F7EDE8] hover:text-[#E3C98F] transition-colors ${
            locale === 'ur'
              ? 'font-urdu text-lg lg:text-xl'
              : 'font-display text-lg lg:text-xl tracking-tight font-medium'
          }`}
        >
          {locale === 'ur' ? BUSINESS_CONFIG.nameUrdu : BUSINESS_CONFIG.name}
        </a>

        {/* Zone 2: Horizontal Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-normal text-[#F7EDE8]/85"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.id);
              }}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#E3C98F] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#E3C98F] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switch + Primary WhatsApp Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLocale}
            className={`px-3 py-1.5 text-xs font-medium border border-[#E3C98F]/30 text-[#E3C98F] hover:bg-[#E3C98F]/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              locale === 'en' ? 'font-urdu leading-none pt-1 pb-2' : 'tracking-wider'
            }`}
            aria-label={locale === 'en' ? 'Switch language to Urdu' : 'Switch language to English'}
          >
            {t.nav.langSwitch}
          </button>

          <a
            href={buildWhatsAppUrl(t.hero.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic="true"
            className="hidden sm:inline-flex items-center px-5 py-2.5 text-xs font-medium tracking-wider uppercase bg-gradient-to-r from-[#D4B472] via-[#E3C98F] to-[#CFA663] text-[#0E0B0D] hover:brightness-105 transition-all whitespace-nowrap shrink-0"
          >
            {t.nav.bookCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#E3C98F]/28 text-[#F7EDE8] hover:text-[#E3C98F] transition-colors cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Thin Champagne Scroll-Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full origin-left rtl:origin-right bg-gradient-to-r from-[#5A1428] via-[#E3C98F] to-[#C98B7B]"
        aria-hidden="true"
      />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0E0B0D]/96 backdrop-blur-xl border-b border-[#E3C98F]/20 px-6 py-6">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className="font-display text-xl text-[#F7EDE8] hover:text-[#E3C98F] py-1.5 border-b border-[#E3C98F]/10"
              >
                {link.label}
              </a>
            ))}
            <a
              href={buildWhatsAppUrl(t.hero.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center px-5 py-3.5 text-sm font-medium bg-gradient-to-r from-[#D4B472] via-[#E3C98F] to-[#CFA663] text-[#0E0B0D]"
            >
              {t.nav.bookCta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

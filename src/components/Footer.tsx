import { BUSINESS_CONFIG, buildCallUrl, buildWhatsAppUrl } from '../config/siteConfig';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { GiftoriaRibbonBow } from './Ornament';

interface FooterProps {
  locale: Locale;
  onNavigateAnchor: (id: string) => void;
}

export function Footer({ locale, onNavigateAnchor }: FooterProps) {
  const t = TRANSLATIONS[locale].footer;
  const nav = TRANSLATIONS[locale].nav;

  const links = [
    { id: 'services', label: nav.services },
    { id: 'themes', label: nav.themes },
    { id: 'portfolio', label: nav.portfolio },
    { id: 'packages', label: nav.packages },
    { id: 'booking', label: nav.bookCta },
    { id: 'contact', label: nav.contact },
  ];

  return (
    <footer className="relative w-full bg-[#0E0B0D] text-[#F7EDE8] border-t border-[#E3C98F]/22 pt-16 sm:pt-24 pb-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Giant Outlined Wordmark Tied with Champagne Ribbon Bow */}
        <div className="relative flex flex-col items-center text-center pb-14 mb-14 border-b border-[#E3C98F]/16">
          <GiftoriaRibbonBow className="w-40 sm:w-52 h-auto -mb-2 sm:-mb-3 relative z-10" />
          <p
            className={`select-none leading-none tracking-tight ${
              locale === 'ur'
                ? 'font-urdu text-5xl sm:text-7xl lg:text-8xl text-champagne-foil py-4'
                : 'font-display text-[clamp(2.6rem,8.4vw,7.4rem)] font-semibold text-stroke-champagne-strong'
            }`}
          >
            {locale === 'ur' ? BUSINESS_CONFIG.nameUrdu : BUSINESS_CONFIG.name}
          </p>
        </div>

        {/* Multi-Column Details */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#E3C98F]/14">
          <div className="md:col-span-5">
            <h3
              className={`text-[#E3C98F] mb-3 ${
                locale === 'ur' ? 'font-urdu text-2xl' : 'font-display text-2xl font-medium'
              }`}
            >
              {locale === 'ur' ? BUSINESS_CONFIG.nameUrdu : BUSINESS_CONFIG.name}
            </h3>
            <p className="text-sm text-[#F7EDE8]/74 leading-relaxed max-w-md mb-6">
              {t.tagline}
            </p>
            <p className="font-urdu text-xl text-[#E3C98F]" dir="rtl">
              {t.blessing}
            </p>
            <p className="text-xs text-[#F7EDE8]/55 mt-1">{t.blessingTranslation}</p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs tracking-[0.18em] text-[#E3C98F] mb-4">{t.quickLinksTitle}</p>
            <ul className="space-y-2.5 text-sm text-[#F7EDE8]/78">
              {links.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateAnchor(link.id);
                    }}
                    className="hover:text-[#E3C98F] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm text-[#F7EDE8]/78">
            <p className="text-xs tracking-[0.18em] text-[#E3C98F] mb-4">{t.contactTitle}</p>
            <p>
              {locale === 'ur' ? BUSINESS_CONFIG.addressUrdu : BUSINESS_CONFIG.address}
            </p>
            <p className="text-[#F7EDE8]/65">
              {locale === 'ur' ? BUSINESS_CONFIG.cityUrdu : BUSINESS_CONFIG.city}
            </p>
            <div className="pt-2 flex flex-wrap gap-5">
              <a
                href={buildCallUrl()}
                dir="ltr"
                className="text-[#E3C98F] hover:text-[#F5E5BD] transition-colors tabular-nums"
              >
                +{BUSINESS_CONFIG.whatsappNumber}
              </a>
              <a
                href={buildWhatsAppUrl(TRANSLATIONS[locale].hero.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E3C98F] hover:text-[#F5E5BD] transition-colors underline underline-offset-4"
              >
                {nav.bookCta}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7EDE8]/55">
          <p>
            © {new Date().getFullYear()} {t.copyright}
          </p>
          <p>{locale === 'ur' ? BUSINESS_CONFIG.cityUrdu : BUSINESS_CONFIG.city}</p>
        </div>
      </div>
    </footer>
  );
}

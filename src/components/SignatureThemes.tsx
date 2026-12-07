import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { buildWhatsAppUrl, getImageById, type GalleryAsset } from '../config/siteConfig';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { LuxuryImage } from './LuxuryImage';
import { MagneticButton } from './MagneticButton';

export function SignatureThemes({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale].themes;
  const [activeId, setActiveId] = useState<string>(t.items[0].id);

  const activeTheme = t.items.find((item) => item.id === activeId) ?? t.items[0];
  const activeAsset = getImageById(activeTheme.imageId as GalleryAsset['id']);

  const buildThemeInquiry = (themeName: string) =>
    locale === 'ur'
      ? `السلام علیکم ایونٹس بائے گفٹوریا! مجھے "${themeName}" تھیم کے بارے میں تفصیلات اور نرخ درکار ہیں۔`
      : `Assalam-o-Alaikum, I would like to inquire about the "${themeName}" decor theme.`;

  return (
    <section
      id="themes"
      className="relative w-full bg-gradient-to-b from-[#390B18] via-[#5A1428] to-[#390B18] text-[#F7EDE8] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm tracking-[0.2em] text-[#E3C98F] mb-3">
              {t.sectionNumber}
            </p>
            <h2
              className={`text-balance text-[#F7EDE8] ${
                locale === 'ur'
                  ? 'font-urdu text-3xl sm:text-4xl lg:text-5xl leading-[1.65]'
                  : 'font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08]'
              }`}
            >
              {t.heading}{' '}
              <span className={locale === 'en' ? 'italic text-[#E3C98F]' : 'text-[#E3C98F]'}>
                {t.headingItalic}
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#F7EDE8]/78 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* DESKTOP TABBED GALLERY (lg and up) */}
        <div className="hidden lg:block">
          {/* Interactive Tab Bar */}
          <div
            role="tablist"
            aria-label="Signature decor themes"
            className="grid grid-cols-4 border-y border-[#E3C98F]/25 mb-10"
          >
            {t.items.map((theme, idx) => {
              const selected = theme.id === activeTheme.id;
              return (
                <button
                  key={theme.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveId(theme.id)}
                  className={`relative px-6 py-5 text-start transition-colors cursor-pointer border-e last:border-e-0 border-[#E3C98F]/20 ${
                    selected
                      ? 'bg-[#0E0B0D]/45 text-[#E3C98F]'
                      : 'text-[#F7EDE8]/75 hover:bg-[#0E0B0D]/20 hover:text-[#F7EDE8]'
                  }`}
                >
                  <span className="block text-xs tracking-[0.18em] text-[#E3C98F]/75 tabular-nums mb-1">
                    0{idx + 1}
                  </span>
                  <span
                    className={`block ${
                      locale === 'ur'
                        ? 'font-urdu text-xl'
                        : 'font-display text-xl font-medium'
                    }`}
                  >
                    {theme.name}
                  </span>
                  {selected && (
                    <motion.div
                      layoutId="activeThemeUnderline"
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-[#E3C98F]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Tab Content Split */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTheme.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-12 gap-10 items-stretch bg-[#0E0B0D]/45 border border-[#E3C98F]/22 p-6 lg:p-8"
            >
              <div className="col-span-7 aspect-[16/10] overflow-hidden border border-[#E3C98F]/20">
                <LuxuryImage
                  src={activeAsset.url}
                  alt={locale === 'ur' ? activeAsset.altUrdu : activeAsset.alt}
                  className="w-full h-full"
                  fallbackTitle={activeTheme.name}
                />
              </div>

              <div className="col-span-5 flex flex-col justify-between py-2">
                <div>
                  <p
                    className={`text-[#E3C98F] mb-2 ${
                      locale === 'en' ? 'font-urdu text-xl' : 'font-display italic text-lg'
                    }`}
                    dir={locale === 'en' ? 'rtl' : 'ltr'}
                  >
                    {activeTheme.urdu}
                  </p>

                  <h3
                    className={`text-[#F7EDE8] mb-3 ${
                      locale === 'ur'
                        ? 'font-urdu text-3xl leading-[1.6]'
                        : 'font-display text-4xl font-medium'
                    }`}
                  >
                    {activeTheme.name}
                  </h3>

                  <p className="text-xs tracking-[0.14em] text-[#E3C98F]/85 mb-5">
                    {activeTheme.palette}
                  </p>

                  <p className="text-base text-[#F7EDE8]/82 leading-relaxed mb-6">
                    {activeTheme.description}
                  </p>

                  <ul className="space-y-3 mb-8 border-t border-[#E3C98F]/16 pt-5">
                    {activeTheme.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-sm text-[#F7EDE8]/88">
                        <Check className="w-4 h-4 text-[#E3C98F] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <MagneticButton
                    href={buildWhatsAppUrl(buildThemeInquiry(activeTheme.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="champagne"
                  >
                    {t.ctaLabel}
                  </MagneticButton>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* MOBILE & TABLET STACKED LIST (< lg) */}
        <div className="lg:hidden space-y-6">
          {t.items.map((theme, idx) => {
            const asset = getImageById(theme.imageId as GalleryAsset['id']);
            return (
              <article
                key={theme.id}
                className="bg-[#0E0B0D]/55 border border-[#E3C98F]/22 overflow-hidden"
              >
                <div className="aspect-[16/10] w-full">
                  <LuxuryImage
                    src={asset.url}
                    alt={locale === 'ur' ? asset.altUrdu : asset.alt}
                    className="w-full h-full"
                    fallbackTitle={theme.name}
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs tracking-[0.16em] text-[#E3C98F] tabular-nums">
                      0{idx + 1} · {theme.palette}
                    </span>
                  </div>
                  <h3
                    className={`text-[#F7EDE8] mb-2 ${
                      locale === 'ur' ? 'font-urdu text-2xl' : 'font-display text-2xl font-medium'
                    }`}
                  >
                    {theme.name}
                  </h3>
                  <p className="text-sm text-[#F7EDE8]/80 leading-relaxed mb-4">
                    {theme.description}
                  </p>
                  <ul className="space-y-2 mb-5">
                    {theme.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#F7EDE8]/85">
                        <Check className="w-4 h-4 text-[#E3C98F] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={buildWhatsAppUrl(buildThemeInquiry(theme.name))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full py-3 px-5 text-sm font-medium bg-gradient-to-r from-[#D4B472] via-[#E3C98F] to-[#CFA663] text-[#0E0B0D]"
                  >
                    {t.ctaLabel}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

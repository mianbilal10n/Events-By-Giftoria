import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { X, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, getImageById, type GalleryAsset } from '../config/siteConfig';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { LuxuryImage } from './LuxuryImage';

interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  venue: string;
  imageId: string;
  note: string;
}

export function PortfolioSection({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale].portfolio;
  const [selectedFilter, setSelectedFilter] = useState<string>(t.allFilter);
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const pinContainerRef = useRef<HTMLDivElement | null>(null);

  // Sync active filter reset when locale flips
  useEffect(() => {
    setSelectedFilter(t.allFilter);
  }, [t.allFilter]);

  // Escape key closes lightbox
  useEffect(() => {
    if (!lightboxItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxItem]);

  const filteredItems =
    selectedFilter === t.allFilter
      ? t.items
      : t.items.filter((item) => item.category === selectedFilter);

  // Vertical scroll drives horizontal portfolio track on desktop
  const { scrollYProgress } = useScroll({
    target: pinContainerRef,
    offset: ['start start', 'end end'],
  });

  const maxShiftPercent = Math.max(0, (filteredItems.length - 2) * 28);
  const horizontalX = useTransform(
    scrollYProgress,
    [0, 1],
    locale === 'ur' ? ['0%', `${maxShiftPercent}%`] : ['0%', `-${maxShiftPercent}%`]
  );

  const shouldPinDesktop = filteredItems.length > 2;

  return (
    <section id="portfolio" className="relative w-full bg-[#0E0B0D] text-[#F7EDE8]">
      {/* Top Section Header + Interactive Filter Controls */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-28 lg:pt-32 pb-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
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
              <span className={locale === 'en' ? 'italic text-champagne-foil' : 'text-[#E3C98F]'}>
                {t.headingItalic}
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#F7EDE8]/74 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2 border-b border-[#E3C98F]/16 pb-5"
          role="group"
          aria-label="Filter portfolio by event category"
        >
          {t.filters.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-[#E3C98F] text-[#0E0B0D] border-[#E3C98F]'
                    : 'bg-transparent text-[#F7EDE8]/78 border-[#E3C98F]/22 hover:border-[#E3C98F]/60 hover:text-[#F7EDE8]'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* DESKTOP PINNED HORIZONTAL SCROLL STRIP */}
      <div
        ref={pinContainerRef}
        className={`hidden lg:block relative ${shouldPinDesktop ? 'h-[210vh]' : 'pb-24'}`}
      >
        <div
          className={
            shouldPinDesktop
              ? 'sticky top-20 h-[calc(100vh-5rem)] flex items-center overflow-hidden'
              : 'max-w-[1400px] mx-auto px-12'
          }
        >
          <motion.div
            style={shouldPinDesktop ? { x: horizontalX } : undefined}
            className={`flex gap-8 ${shouldPinDesktop ? 'px-12' : ''}`}
          >
            {filteredItems.map((item) => {
              const asset = getImageById(item.imageId as GalleryAsset['id']);
              return (
                <button
                  key={item.id}
                  type="button"
                  data-cursor="view"
                  onClick={() => setLightboxItem(item)}
                  className="group relative text-start shrink-0 w-[44vw] xl:w-[36vw] max-w-[540px] border border-[#E3C98F]/22 bg-[#171215] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E3C98F]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <LuxuryImage
                      src={asset.url}
                      alt={locale === 'ur' ? asset.altUrdu : asset.alt}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                      fallbackTitle={item.title}
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs tracking-[0.14em] text-[#E3C98F] mb-2">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#F7EDE8]/65">{item.venue}</span>
                    </div>
                    <h3
                      className={`text-[#F7EDE8] mb-1.5 ${
                        locale === 'ur'
                          ? 'font-urdu text-2xl leading-[1.6]'
                          : 'font-display text-2xl font-medium'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#F7EDE8]/72 leading-relaxed">{item.note}</p>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* MOBILE & TABLET VERTICAL MASONRY GRID (< lg) */}
      <div className="lg:hidden max-w-[1400px] mx-auto px-5 sm:px-8 pb-20">
        <div className="columns-1 sm:columns-2 gap-5 space-y-5">
          {filteredItems.map((item, idx) => {
            const asset = getImageById(item.imageId as GalleryAsset['id']);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className="break-inside-avoid block w-full text-start border border-[#E3C98F]/22 bg-[#171215] overflow-hidden cursor-pointer"
              >
                <div className={idx % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'}>
                  <LuxuryImage
                    src={asset.url}
                    alt={locale === 'ur' ? asset.altUrdu : asset.alt}
                    className="w-full h-full"
                    fallbackTitle={item.title}
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-[#E3C98F] mb-1.5">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#F7EDE8]/65">{item.venue}</span>
                  </div>
                  <h3
                    className={`text-[#F7EDE8] mb-1 ${
                      locale === 'ur' ? 'font-urdu text-xl' : 'font-display text-xl font-medium'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F7EDE8]/72">{item.note}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-[80] bg-[#0E0B0D]/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-[#171215] border border-[#E3C98F]/30 overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label={t.closeLightbox}
              className="absolute top-4 end-4 z-20 w-10 h-10 flex items-center justify-center bg-[#0E0B0D]/80 border border-[#E3C98F]/40 text-[#F7EDE8] hover:text-[#E3C98F] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 aspect-[16/10] lg:aspect-auto lg:min-h-[480px] bg-[#0E0B0D]">
                <LuxuryImage
                  src={getImageById(lightboxItem.imageId as GalleryAsset['id']).url}
                  alt={lightboxItem.title}
                  className="w-full h-full"
                  eager
                />
              </div>

              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs tracking-[0.16em] text-[#E3C98F] mb-2">
                    {lightboxItem.category} · {lightboxItem.venue}
                  </p>
                  <h3
                    className={`text-[#F7EDE8] mb-3 ${
                      locale === 'ur'
                        ? 'font-urdu text-2xl leading-[1.65]'
                        : 'font-display text-3xl font-medium'
                    }`}
                  >
                    {lightboxItem.title}
                  </h3>
                  <p className="text-sm text-[#F7EDE8]/78 leading-relaxed">{lightboxItem.note}</p>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    locale === 'ur'
                      ? `السلام علیکم! مجھے پورٹ فولیو میں "${lightboxItem.title}" جیسا انداز پسند آیا، براہ کرم تفصیلات شیئر کریں۔`
                      : `Assalam-o-Alaikum! I loved "${lightboxItem.title}" in your portfolio and would like to discuss something similar.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm font-medium bg-gradient-to-r from-[#D4B472] via-[#E3C98F] to-[#CFA663] text-[#0E0B0D]"
                >
                  <span>{TRANSLATIONS[locale].nav.bookCta}</span>
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

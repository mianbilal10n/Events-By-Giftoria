import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, getImageById, type GalleryAsset } from '../config/siteConfig';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { LuxuryImage } from './LuxuryImage';

interface ServiceCardProps {
  title: string;
  kicker: string;
  description: string;
  imageId: GalleryAsset['id'];
  span: string;
  whatsappContext: string;
  ctaLabel: string;
  locale: Locale;
  index: number;
}

function ServiceBentoCard({
  title,
  kicker,
  description,
  imageId,
  span,
  whatsappContext,
  ctaLabel,
  locale,
  index,
}: ServiceCardProps) {
  const asset = getImageById(imageId);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const prefillMessage =
    locale === 'ur'
      ? `السلام علیکم ایونٹس بائے گفٹوریا! میں ${whatsappContext} کی بکنگ کے بارے میں معلومات چاہتا ہوں۔`
      : `Assalam-o-Alaikum, I want to book ${whatsappContext}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`group relative overflow-hidden border border-[#E3C98F]/20 bg-[#171215] min-h-[360px] lg:min-h-[420px] flex flex-col justify-end ${span}`}
    >
      {/* Background Event Photography */}
      <div className="absolute inset-0 overflow-hidden">
        <LuxuryImage
          src={asset.url}
          alt={locale === 'ur' ? asset.altUrdu : asset.alt}
          className="w-full h-full"
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
          fallbackTitle={title}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0E0B0D] via-[#0E0B0D]/68 to-[#0E0B0D]/20 transition-opacity duration-300 group-hover:opacity-95"
        />
      </div>

      {/* Card Content */}
      <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-end">
        <div className="flex items-center gap-2 text-xs tracking-[0.16em] text-[#E3C98F] mb-2">
          <span className="tabular-nums">0{index + 1}</span>
          <span aria-hidden="true">·</span>
          <span>{kicker}</span>
        </div>

        <h3
          className={`text-[#F7EDE8] mb-2.5 ${
            locale === 'ur'
              ? 'font-urdu text-2xl sm:text-3xl leading-[1.7]'
              : 'font-display text-2xl sm:text-3xl font-medium leading-tight'
          }`}
        >
          {title}
        </h3>

        <p className="text-sm sm:text-[15px] text-[#F7EDE8]/78 leading-relaxed max-w-xl mb-5">
          {description}
        </p>

        <div className="pt-3 border-t border-[#E3C98F]/16 flex items-center justify-between">
          <a
            href={buildWhatsAppUrl(prefillMessage)}
            target="_blank"
            rel="noopener noreferrer"
            data-magnetic="true"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium tracking-wide text-[#E3C98F] hover:text-[#F5E5BD] transition-colors"
          >
            <span>{ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export function ServicesSection({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale].services;

  return (
    <section id="services" className="relative w-full bg-[#0E0B0D] py-20 sm:py-28 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16">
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

        {/* Asymmetrical 12-Column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {t.items.map((item, idx) => (
            <ServiceBentoCard
              key={item.id}
              title={item.title}
              kicker={item.kicker}
              description={item.description}
              imageId={item.imageId as GalleryAsset['id']}
              span={item.span}
              whatsappContext={item.whatsappContext}
              ctaLabel={t.ctaLabel}
              locale={locale}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

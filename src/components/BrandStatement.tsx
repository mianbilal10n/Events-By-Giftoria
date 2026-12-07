import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { getImageById } from '../config/siteConfig';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { LuxuryImage } from './LuxuryImage';
import { MughalJaliBackdrop } from './Ornament';

function HighlightWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.72;
  const end = Math.min(1, start + 0.14);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block me-[0.28em]">
      {word}
    </motion.span>
  );
}

export function BrandStatement({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale].statement;
  const containerRef = useRef<HTMLElement | null>(null);
  const archAsset = getImageById('minimal-nikah');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.5'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const words = t.paragraph.split(' ');

  return (
    <section
      id="statement"
      ref={containerRef}
      className="relative w-full bg-[#F7EDE8] text-[#241D20] py-20 sm:py-28 lg:py-36 overflow-hidden"
    >
      {/* Subtle Mughal arch watermark ornament in background */}
      <MughalJaliBackdrop className="hidden lg:block absolute -right-12 top-10 w-[420px] h-[520px] text-[#5A1428]/[0.06]" />

      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Editorial Progressive Word-Highlight Column */}
        <div className="lg:col-span-7">
          <p className="text-xs sm:text-sm tracking-[0.2em] text-[#5A1428] font-medium mb-4">
            {t.sectionNumber}
          </p>

          <h2
            className={`text-balance text-[#241D20] mb-8 ${
              locale === 'ur'
                ? 'font-urdu text-3xl sm:text-4xl lg:text-5xl leading-[1.7]'
                : 'font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12]'
            }`}
          >
            {t.heading}
          </h2>

          <p
            className={`text-[#241D20] leading-[1.65] ${
              locale === 'ur'
                ? 'font-urdu text-xl sm:text-2xl leading-[2.25]'
                : 'font-display text-2xl sm:text-[1.75rem] lg:text-[2.05rem] font-normal'
            }`}
          >
            {words.map((word, idx) => (
              <HighlightWord
                key={`${word}-${idx}`}
                word={word}
                index={idx}
                total={words.length}
                progress={scrollYProgress}
              />
            ))}
          </p>
        </div>

        {/* Arch-Masked Parallax Portrait Column */}
        <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
          <motion.div
            style={{ y: imageY }}
            className="relative w-full max-w-[440px]"
          >
            {/* Outer delicate champagne-burgundy Mughal arch frame */}
            <div className="relative p-3 sm:p-4 border border-[#5A1428]/25 mughal-arch-mask bg-[#EFE1DA]">
              <div className="aspect-[3/4] w-full overflow-hidden mughal-arch-mask">
                <LuxuryImage
                  src={archAsset.url}
                  alt={locale === 'ur' ? archAsset.altUrdu : archAsset.alt}
                  className="w-full h-full"
                  fallbackTitle={t.caption}
                />
              </div>
            </div>

            <p className="mt-4 text-xs tracking-[0.14em] text-[#5A1428]/80 text-center">
              {t.caption}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

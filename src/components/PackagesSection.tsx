import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { MagneticButton } from './MagneticButton';

export function PackagesSection({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale].packages;

  return (
    <section
      id="packages"
      className="relative w-full bg-[#0E0B0D] text-[#F7EDE8] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-18">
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

        {/* 3-Tier Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {t.tiers.map((tier, idx) => {
            const whatsappMsg =
              locale === 'ur'
                ? `السلام علیکم ایونٹس بائے گفٹوریا! مجھے "${tier.name}" پیکج کے لیے کوٹیشن درکار ہے۔`
                : `Assalam-o-Alaikum, I would like a custom quote for the ${tier.name} package.`;

            return (
              <motion.article
                key={tier.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className={`relative flex flex-col justify-between p-7 sm:p-9 transition-all duration-300 ${
                  tier.featured
                    ? 'bg-gradient-to-b from-[#2A0E19] via-[#191114] to-[#120D10] border border-[#E3C98F]/65 shadow-[0_0_60px_rgba(227,201,143,0.12)] lg:-translate-y-3'
                    : 'bg-[#171215] border border-[#E3C98F]/20 hover:border-[#E3C98F]/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-xs tracking-[0.18em] text-[#E3C98F] tabular-nums">
                      0{idx + 1}
                    </span>
                    {tier.featured && (
                      <span className="text-xs tracking-[0.16em] text-[#E3C98F]">
                        {t.mostChosen}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`text-[#F7EDE8] mb-2 ${
                      locale === 'ur'
                        ? 'font-urdu text-3xl leading-[1.6]'
                        : 'font-display text-3xl sm:text-4xl font-medium'
                    }`}
                  >
                    {tier.name}
                  </h3>

                  <p className="text-sm text-[#F7EDE8]/74 mb-6">{tier.subtitle}</p>

                  {/* Pricing Line (Strictly Custom Quote on WhatsApp — no invented prices) */}
                  <div className="py-4 border-y border-[#E3C98F]/18 mb-6">
                    <p
                      className={`text-[#E3C98F] ${
                        locale === 'ur'
                          ? 'font-urdu text-lg'
                          : 'font-display italic text-xl'
                      }`}
                    >
                      {t.pricePlaceholder}
                    </p>
                  </div>

                  <ul className="space-y-3.5 mb-9">
                    {tier.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm text-[#F7EDE8]/84 leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-[#E3C98F] shrink-0 mt-1" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <MagneticButton
                  href={buildWhatsAppUrl(whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={tier.featured ? 'champagne' : 'outline'}
                  className="w-full"
                >
                  {t.ctaLabel}
                </MagneticButton>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

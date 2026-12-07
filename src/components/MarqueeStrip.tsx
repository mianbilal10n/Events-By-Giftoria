import { TRANSLATIONS, type Locale } from '../i18n/translations';

export function MarqueeStrip({ locale }: { locale: Locale }) {
  const items = TRANSLATIONS[locale].marquee;
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <section
      aria-label="Event categories"
      className="relative w-full overflow-hidden bg-[#130D10] border-y border-[#E3C98F]/18 py-6 lg:py-8 select-none"
    >
      <div className="animate-marquee items-center">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center shrink-0">
            <span
              className={`px-6 lg:px-10 text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight transition-colors duration-300 hover:text-[#E3C98F] ${
                locale === 'ur'
                  ? 'font-urdu text-[#E3C98F]/75 py-2'
                  : 'font-display text-stroke-champagne'
              }`}
            >
              {label}
            </span>
            <span
              aria-hidden="true"
              className="w-2 h-2 rotate-45 border border-[#E3C98F]/55 shrink-0"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

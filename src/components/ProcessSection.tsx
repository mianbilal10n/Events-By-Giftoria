import { motion } from 'motion/react';
import { TRANSLATIONS, type Locale } from '../i18n/translations';

export function ProcessSection({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale].process;

  return (
    <section
      id="process"
      className="relative w-full bg-[#F7EDE8] text-[#241D20] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-14 lg:mb-20">
          <p className="text-xs sm:text-sm tracking-[0.2em] text-[#5A1428] font-medium mb-3">
            {t.sectionNumber}
          </p>
          <h2
            className={`text-balance text-[#241D20] ${
              locale === 'ur'
                ? 'font-urdu text-3xl sm:text-4xl lg:text-5xl leading-[1.65]'
                : 'font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08]'
            }`}
          >
            {t.heading}{' '}
            <span className={locale === 'en' ? 'italic text-[#5A1428]' : 'text-[#5A1428]'}>
              {t.headingItalic}
            </span>
          </h2>
        </div>

        {/* Desktop Connecting Animated Gold Ribbon Line */}
        <div className="relative">
          <svg
            viewBox="0 0 1200 40"
            fill="none"
            className="hidden lg:block absolute top-6 inset-x-10 w-[calc(100%-5rem)] h-10 pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              d="M0 20 C 180 4, 320 36, 500 20 C 680 4, 920 36, 1200 20"
              stroke="#B8944F"
              strokeWidth="1.6"
              strokeDasharray="0"
              initial={{ pathLength: 0, opacity: 0.3 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {t.steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative pt-2"
              >
                {/* Step Medallion */}
                <div className="relative z-10 w-14 h-14 flex items-center justify-center rounded-full bg-[#F7EDE8] border border-[#B8944F] text-[#5A1428] font-display text-lg font-semibold tabular-nums mb-6 shadow-[0_6px_20px_rgba(90,20,40,0.08)]">
                  {step.num}
                </div>

                <h3
                  className={`text-[#241D20] mb-3 ${
                    locale === 'ur'
                      ? 'font-urdu text-2xl leading-[1.6]'
                      : 'font-display text-2xl font-medium'
                  }`}
                >
                  {step.title}
                </h3>

                <p className="text-sm sm:text-[15px] text-[#241D20]/76 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

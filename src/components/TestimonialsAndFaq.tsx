import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { TRANSLATIONS, type Locale } from '../i18n/translations';

export function TestimonialsAndFaq({ locale }: { locale: Locale }) {
  const testimonials = TRANSLATIONS[locale].testimonials;
  const faq = TRANSLATIONS[locale].faq;

  const [quoteIdx, setQuoteIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const prevQuote = () =>
    setQuoteIdx((i) => (i - 1 + testimonials.items.length) % testimonials.items.length);
  const nextQuote = () => setQuoteIdx((i) => (i + 1) % testimonials.items.length);

  const activeQuote = testimonials.items[quoteIdx];

  return (
    <>
      {/* SECTION 11: TESTIMONIALS CAROUSEL (Deep Burgundy) */}
      <section
        id="testimonials"
        className="relative w-full bg-gradient-to-b from-[#390B18] via-[#5A1428] to-[#390B18] text-[#F7EDE8] py-20 sm:py-28 lg:py-32"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 lg:mb-16">
            <div>
              <p className="text-xs sm:text-sm tracking-[0.2em] text-[#E3C98F] mb-3">
                {testimonials.sectionNumber}
              </p>
              <h2
                className={`text-balance text-[#F7EDE8] ${
                  locale === 'ur'
                    ? 'font-urdu text-3xl sm:text-4xl lg:text-5xl leading-[1.65]'
                    : 'font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08]'
                }`}
              >
                {testimonials.heading}{' '}
                <span className={locale === 'en' ? 'italic text-[#E3C98F]' : 'text-[#E3C98F]'}>
                  {testimonials.headingItalic}
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={prevQuote}
                aria-label={testimonials.prevLabel}
                className="w-11 h-11 flex items-center justify-center border border-[#E3C98F]/35 text-[#E3C98F] hover:bg-[#E3C98F] hover:text-[#0E0B0D] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={nextQuote}
                aria-label={testimonials.nextLabel}
                className="w-11 h-11 flex items-center justify-center border border-[#E3C98F]/35 text-[#E3C98F] hover:bg-[#E3C98F] hover:text-[#0E0B0D] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 rtl:rotate-180" />
              </button>
            </div>
          </div>

          <div className="border-y border-[#E3C98F]/25 py-10 sm:py-14 lg:py-16">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={quoteIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="max-w-4xl"
              >
                <p
                  className={`text-[#F7EDE8] mb-8 ${
                    locale === 'ur'
                      ? 'font-urdu text-2xl sm:text-3xl leading-[2.1]'
                      : 'font-display text-2xl sm:text-3xl lg:text-4xl font-normal leading-[1.35]'
                  }`}
                >
                  “{activeQuote.quote}”
                </p>

                <footer className="flex flex-wrap items-center gap-3 text-sm text-[#E3C98F]">
                  <span className="font-medium">{activeQuote.author}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F7EDE8]/70">{activeQuote.occasion}</span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            {/* Pagination indicators */}
            <div className="mt-8 flex items-center gap-2.5">
              {testimonials.items.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setQuoteIdx(idx)}
                  aria-label={`View testimonial ${idx + 1}`}
                  className={`h-[2px] transition-all cursor-pointer ${
                    idx === quoteIdx ? 'w-10 bg-[#E3C98F]' : 'w-4 bg-[#E3C98F]/30'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: FAQ ACCORDION (Blush Ivory) */}
      <section
        id="faq"
        className="relative w-full bg-[#F7EDE8] text-[#241D20] py-20 sm:py-28 lg:py-32"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm tracking-[0.2em] text-[#5A1428] font-medium mb-3">
              {faq.sectionNumber}
            </p>
            <h2
              className={`text-balance text-[#241D20] ${
                locale === 'ur'
                  ? 'font-urdu text-3xl sm:text-4xl lg:text-5xl leading-[1.65]'
                  : 'font-display text-4xl sm:text-5xl font-medium leading-[1.1]'
              }`}
            >
              {faq.heading}{' '}
              <span className={locale === 'en' ? 'italic text-[#5A1428]' : 'text-[#5A1428]'}>
                {faq.headingItalic}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#5A1428]/18 border-y border-[#5A1428]/18">
            {faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-5 sm:py-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-6 text-start cursor-pointer group"
                  >
                    <span
                      className={`text-[#241D20] group-hover:text-[#5A1428] transition-colors ${
                        locale === 'ur'
                          ? 'font-urdu text-xl sm:text-2xl leading-[1.7]'
                          : 'font-display text-xl sm:text-2xl font-medium'
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      className={`shrink-0 w-8 h-8 flex items-center justify-center border border-[#5A1428]/25 text-[#5A1428] transition-transform duration-300 ${
                        isOpen ? 'rotate-45 bg-[#5A1428] text-[#F7EDE8]' : ''
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 text-sm sm:text-base text-[#241D20]/78 leading-relaxed max-w-2xl">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

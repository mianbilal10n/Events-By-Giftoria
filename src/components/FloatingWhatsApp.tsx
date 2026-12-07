import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { TRANSLATIONS, type Locale } from '../i18n/translations';

export function FloatingWhatsApp({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale].floatingWhatsapp;
  const [showBubble, setShowBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!dismissed) setShowBubble(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    setShowBubble(false);
  };

  return (
    <div
      dir="ltr"
      className="fixed right-4 sm:right-6 z-50 flex items-end gap-3"
      style={{ bottom: 'max(1.1rem, env(safe-area-inset-bottom))' }}
    >
      {/* Dismissible Speech Bubble after 3s */}
      <AnimatePresence>
        {showBubble && !dismissed && (
          <motion.div
            initial={{ opacity: 0, x: 14, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.94 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            dir={locale === 'ur' ? 'rtl' : 'ltr'}
            className="relative max-w-[240px] sm:max-w-[270px] bg-[#171215]/95 backdrop-blur-md border border-[#E3C98F]/40 text-[#F7EDE8] px-4 py-3 shadow-[0_12px_36px_rgba(0,0,0,0.5)]"
          >
            <button
              type="button"
              onClick={handleDismiss}
              aria-label={t.dismiss}
              className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-[#0E0B0D] border border-[#E3C98F]/40 text-[#F7EDE8]/80 hover:text-[#E3C98F] flex items-center justify-center cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <a
              href={buildWhatsAppUrl(t.prefill)}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-xs sm:text-[13px] leading-snug hover:text-[#E3C98F] transition-colors"
            >
              {t.bubble}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Official #25D366 WhatsApp Circular Button */}
      <div className="relative animate-whatsapp-hop">
        {/* Soft Pulsing Ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/45 animate-ping"
          style={{ animationDuration: '2.8s' }}
        />

        <a
          href={buildWhatsAppUrl(t.prefill)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.ariaLabel}
          className="relative w-[58px] h-[58px] sm:w-[62px] sm:h-[62px] rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_10px_28px_rgba(37,211,102,0.42)] hover:scale-105 transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {/* Official WhatsApp Glyph */}
          <svg
            viewBox="0 0 32 32"
            fill="currentColor"
            className="w-7 h-7 sm:w-8 sm:h-8"
            aria-hidden="true"
          >
            <path d="M16.04 2.67c-7.36 0-13.34 5.98-13.34 13.34 0 2.35.61 4.65 1.78 6.67L2.6 29.5l6.98-1.83a13.28 13.28 0 0 0 6.46 1.66h.01c7.36 0 13.34-5.98 13.34-13.34 0-3.56-1.39-6.91-3.91-9.43a13.24 13.24 0 0 0-9.44-3.89zm0 24.42h-.01a11.06 11.06 0 0 1-5.64-1.54l-.4-.24-4.14 1.09 1.1-4.04-.26-.41a11.03 11.03 0 0 1-1.7-5.92c0-6.11 4.97-11.08 11.09-11.08 2.96 0 5.74 1.15 7.83 3.25a11.02 11.02 0 0 1 3.25 7.84c-.01 6.11-4.98 11.05-11.12 11.05zm6.08-8.3c-.33-.17-1.97-.97-2.28-1.08-.31-.11-.53-.17-.75.17-.22.33-.86 1.08-1.05 1.3-.19.22-.39.25-.72.08-.33-.17-1.4-.52-2.67-1.65-.99-.88-1.66-1.97-1.85-2.3-.19-.33-.02-.51.15-.68.15-.15.33-.39.5-.58.17-.19.22-.33.33-.55.11-.22.06-.42-.03-.58-.08-.17-.75-1.81-1.03-2.48-.27-.65-.55-.56-.75-.57h-.64c-.22 0-.58.08-.89.42-.31.33-1.17 1.14-1.17 2.78 0 1.64 1.19 3.22 1.36 3.44.17.22 2.35 3.59 5.69 5.03.8.34 1.42.55 1.9.7.8.25 1.52.22 2.09.13.64-.1 1.97-.81 2.25-1.59.28-.78.28-1.45.19-1.59-.08-.14-.3-.22-.63-.39z" />
          </svg>

          {/* Red Unread Badge "1" */}
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#E11D48] text-white text-[11px] font-semibold flex items-center justify-center shadow-md border-2 border-[#0E0B0D] tabular-nums"
          >
            1
          </span>
        </a>
      </div>
    </div>
  );
}

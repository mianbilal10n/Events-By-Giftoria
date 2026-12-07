import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { getImageById } from '../config/siteConfig';
import { TRANSLATIONS, type Locale } from '../i18n/translations';

export function BeforeAfterSlider({ locale }: { locale: Locale }) {
  const t = TRANSLATIONS[locale].beforeAfter;
  const beforeImg = getImageById('venue-before');
  const afterImg = getImageById('royal-walima');

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(54);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(96, Math.max(4, raw)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => setDragging(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPercent((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPercent((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section
      id="transformation"
      className="relative w-full bg-[#F7EDE8] text-[#241D20] py-20 sm:py-28 lg:py-32"
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 lg:mb-12">
          <div className="max-w-2xl">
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

          <p className="max-w-md text-sm sm:text-base text-[#241D20]/75 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Interactive Drag Comparison Viewport (kept LTR spatially for intuitive slider physics) */}
        <div
          ref={containerRef}
          dir="ltr"
          tabIndex={0}
          role="slider"
          aria-label="Before and after venue transformation comparison"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(percent)}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative w-full aspect-[16/10] lg:aspect-[16/8.5] overflow-hidden border border-[#5A1428]/25 bg-[#0E0B0D] select-none touch-none cursor-ew-resize focus-visible:outline-2 focus-visible:outline-[#5A1428]"
        >
          {/* Underlying "After" Decorated Stage */}
          <img
            src={afterImg.url}
            alt={locale === 'ur' ? afterImg.altUrdu : afterImg.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Clipped "Before" Empty Hall Overlay */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
          >
            <img
              src={beforeImg.url}
              alt={locale === 'ur' ? beforeImg.altUrdu : beforeImg.alt}
              loading="lazy"
              referrerPolicy="no-referrer"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>

          {/* Corner Labels */}
          <div className="absolute top-4 left-4 z-10 px-3.5 py-1.5 bg-[#0E0B0D]/80 backdrop-blur-md border border-[#E3C98F]/30 text-xs tracking-wider text-[#F7EDE8]">
            {t.beforeLabel}
          </div>
          <div className="absolute top-4 right-4 z-10 px-3.5 py-1.5 bg-[#0E0B0D]/80 backdrop-blur-md border border-[#E3C98F]/45 text-xs tracking-wider text-[#E3C98F]">
            {t.afterLabel}
          </div>

          {/* Draggable Champagne Divider Line & Handle */}
          <div
            className="absolute inset-y-0 z-20 w-[2px] bg-[#E3C98F] shadow-[0_0_20px_rgba(227,201,143,0.75)]"
            style={{ left: `${percent}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#0E0B0D] border-2 border-[#E3C98F] text-[#E3C98F] flex items-center justify-center shadow-xl">
              <MoveHorizontal className="w-5 h-5" />
            </div>
          </div>

          {/* Subtle Bottom Drag Hint */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-3.5 py-1 bg-[#0E0B0D]/75 backdrop-blur-md border border-[#E3C98F]/25 text-[11px] tracking-[0.16em] uppercase text-[#E3C98F]">
            {t.dragHint}
          </div>
        </div>
      </div>
    </section>
  );
}

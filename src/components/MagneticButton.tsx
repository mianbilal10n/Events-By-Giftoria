import { useRef, useState, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  target?: string;
  rel?: string;
  variant?: 'champagne' | 'outline' | 'dark';
  children: ReactNode;
  className?: string;
  showArrow?: boolean;
}

/**
 * Luxury CTA button with subtle magnetic pull on desktop,
 * smooth champagne fill wipe on hover, and arrow slide.
 */
export function MagneticButton({
  href,
  onClick,
  type = 'button',
  target,
  rel,
  variant = 'champagne',
  children,
  className = '',
  showArrow = true,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    setOffset({ x, y });
  };

  const resetOffset = () => setOffset({ x: 0, y: 0 });

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden px-6 py-3.5 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3C98F] cursor-pointer';

  const variantStyles = {
    champagne:
      'bg-gradient-to-r from-[#D4B472] via-[#E3C98F] to-[#CFA663] text-[#0E0B0D] hover:shadow-[0_10px_30px_rgba(227,201,143,0.28)]',
    outline:
      'border border-[#E3C98F]/45 text-[#F7EDE8] bg-[#0E0B0D]/40 hover:text-[#0E0B0D] hover:border-[#E3C98F]',
    dark:
      'bg-[#5A1428] text-[#F7EDE8] border border-[#E3C98F]/30 hover:text-[#0E0B0D]',
  }[variant];

  const wipeOverlay =
    variant === 'champagne'
      ? 'bg-[#F5E5BD]'
      : 'bg-gradient-to-r from-[#D4B472] via-[#E3C98F] to-[#CFA663]';

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out ${wipeOverlay}`}
      />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        <span>{children}</span>
        {showArrow && (
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
        )}
      </span>
    </>
  );

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  if (href) {
    return (
      <a
        ref={(node) => {
          ref.current = node;
        }}
        href={href}
        target={target}
        rel={rel}
        data-magnetic="true"
        onMouseMove={handleMouseMove}
        onMouseLeave={resetOffset}
        style={style}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={(node) => {
        ref.current = node;
      }}
      type={type}
      onClick={onClick}
      data-magnetic="true"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetOffset}
      style={style}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {content}
    </button>
  );
}

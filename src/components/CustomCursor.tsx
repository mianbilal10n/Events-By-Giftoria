import { useEffect, useState } from 'react';

interface CustomCursorProps {
  viewLabel: string;
}

/**
 * Desktop-only blend-mode circular cursor that grows into a "View" label
 * over portfolio/gallery images and glides toward interactive buttons.
 * Disabled automatically on touch devices and prefers-reduced-motion.
 */
export function CustomCursor({ viewLabel }: CustomCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<'default' | 'view' | 'interactive'>('default');
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="view"]')) {
        setMode('view');
      } else if (target.closest('a, button, [data-magnetic="true"]')) {
        setMode('interactive');
      } else {
        setMode('default');
      }
    };

    const handleLeave = () => setVisible(false);

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      setPos({ x: currentX, y: currentY });
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [visible]);

  if (!enabled || !visible) return null;

  const size = mode === 'view' ? 76 : mode === 'interactive' ? 42 : 18;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[70] pointer-events-none hidden lg:flex items-center justify-center rounded-full transition-[width,height,background-color,border-color] duration-200 ease-out"
      style={{
        width: size,
        height: size,
        transform: `translate3d(${pos.x - size / 2}px, ${pos.y - size / 2}px, 0)`,
        mixBlendMode: mode === 'view' ? 'normal' : 'difference',
        backgroundColor:
          mode === 'view'
            ? 'rgba(227, 201, 143, 0.96)'
            : mode === 'interactive'
              ? 'rgba(227, 201, 143, 0.25)'
              : 'rgba(247, 237, 232, 0.9)',
        border:
          mode === 'interactive'
            ? '1px solid rgba(227, 201, 143, 0.85)'
            : '1px solid transparent',
      }}
    >
      {mode === 'view' && (
        <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#0E0B0D]">
          {viewLabel}
        </span>
      )}
    </div>
  );
}

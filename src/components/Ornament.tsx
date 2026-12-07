import { motion } from 'motion/react';

/**
 * Self-drawing thin champagne gift-ribbon divider connecting sections.
 */
export function GiftRibbonDivider({
  dark = true,
  className = '',
}: {
  dark?: boolean;
  className?: string;
}) {
  const strokeColor = dark ? 'rgba(227, 201, 143, 0.42)' : 'rgba(90, 20, 40, 0.25)';

  return (
    <div
      className={`relative w-full overflow-hidden py-3 pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 44"
        fill="none"
        className="w-full h-9 md:h-11"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0 22 C 260 6, 480 38, 720 22 C 960 6, 1180 38, 1440 22"
          stroke={strokeColor}
          strokeWidth="1.2"
          initial={{ pathLength: 0, opacity: 0.2 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Subtle central Mughal diamond knot */}
        <motion.path
          d="M720 14 L728 22 L720 30 L712 22 Z"
          stroke={dark ? '#E3C98F' : '#5A1428'}
          strokeWidth="1.2"
          fill={dark ? '#0E0B0D' : '#F7EDE8'}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        />
      </svg>
    </div>
  );
}

/**
 * Delicate Mughal arch & jali filigree ornament used subtly behind key editorial focal points.
 */
export function MughalJaliBackdrop({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 500"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Pointed Mughal Arch silhouette */}
      <path
        d="M40 480 V200 C40 120 110 75 200 28 C290 75 360 120 360 200 V480"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M58 480 V206 C58 136 118 92 200 48 C282 92 342 136 342 206 V480"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeDasharray="4 4"
      />
      {/* Delicate floral finial */}
      <circle cx="200" cy="28" r="5" stroke="currentColor" strokeWidth="1" />
      <path d="M200 12 V23" stroke="currentColor" strokeWidth="1" />
      {/* Subtle geometric jali lattice dots */}
      <circle cx="120" cy="140" r="2" fill="currentColor" opacity="0.45" />
      <circle cx="280" cy="140" r="2" fill="currentColor" opacity="0.45" />
      <circle cx="200" cy="82" r="2.5" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

/**
 * Elegant Giftoria ribbon bow SVG tying the footer wordmark.
 */
export function GiftoriaRibbonBow({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M110 48 C 84 14, 34 12, 26 38 C 18 62, 68 68, 110 48 Z"
        stroke="url(#champagneBow)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M110 48 C 136 14, 186 12, 194 38 C 202 62, 152 68, 110 48 Z"
        stroke="url(#champagneBow)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Trailing ribbon tails */}
      <motion.path
        d="M106 52 C 92 70, 74 82, 52 90"
        stroke="url(#champagneBow)"
        strokeWidth="1.75"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.35 }}
      />
      <motion.path
        d="M114 52 C 128 70, 146 82, 168 90"
        stroke="url(#champagneBow)"
        strokeWidth="1.75"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.35 }}
      />
      {/* Central knot */}
      <rect
        x="102"
        y="40"
        width="16"
        height="16"
        rx="4"
        fill="#0E0B0D"
        stroke="url(#champagneBow)"
        strokeWidth="2"
      />
      <defs>
        <linearGradient id="champagneBow" x1="20" y1="14" x2="200" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#B8944F" />
          <stop offset="50%" stopColor="#F5E5BD" />
          <stop offset="100%" stopColor="#C98B7B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * ============================================================================
 * EVENTS BY GIFTORIA — MASTER BUSINESS & MEDIA CONFIGURATION
 * ============================================================================
 * Edit the values in BUSINESS_CONFIG and IMAGE_GALLERY below to update
 * your business details, WhatsApp number, address, and event photography
 * across the entire website automatically.
 */

export const BUSINESS_CONFIG = {
  name: 'Events By Giftoria',
  nameUrdu: 'ایونٹس بائے گفٹوریا',
  city: 'Faisalabad, Punjab, Pakistan',
  cityUrdu: 'فیصل آباد، پنجاب، پاکستان',

  /** Exact street / office address in Faisalabad */
  address: '[ADD EXACT ADDRESS]',
  addressUrdu: '[یہاں مکمل پتہ درج کریں — فیصل آباد]',

  /**
   * SINGLE SOURCE OF TRUTH FOR WHATSAPP & PHONE LINKS
   * Format: 92XXXXXXXXXX (e.g. "923001234567" without '+' or spaces)
   * Every WhatsApp link becomes: https://wa.me/{whatsappNumber}?text=...
   * Every phone call link becomes: tel:+{whatsappNumber}
   */
  whatsappNumber: '[ADD NUMBER]',

  /** Editable studio consultation hours */
  hours: '[Add consultation hours, e.g. Mon–Sun, 11:00 AM – 9:00 PM]',
  hoursUrdu: '[ملاقات کے اوقات درج کریں، مثلاً پیر تا اتوار، صبح 11 تا رات 9]',

  /** Editable services list (confirmed by owner) */
  servicesList: [
    'Wedding & Walima Planning',
    'Mehndi Decor',
    'Stage & Floral Decor',
    'Entrance & Lighting Design',
    'Birthday & Engagement Events',
    'Corporate Events',
  ],
} as const;

/**
 * Builds an official wa.me link from the single whatsappNumber constant.
 */
export function buildWhatsAppUrl(message: string): string {
  const raw = BUSINESS_CONFIG.whatsappNumber.trim();
  const digitsOnly = raw.replace(/[^\d]/g, '');
  const target = digitsOnly.length >= 10 ? digitsOnly : raw;
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a tel:+ link from the single whatsappNumber constant.
 */
export function buildCallUrl(): string {
  const raw = BUSINESS_CONFIG.whatsappNumber.trim();
  const digitsOnly = raw.replace(/[^\d]/g, '');
  const target = digitsOnly.length >= 10 ? digitsOnly : raw;
  return `tel:+${target}`;
}

/**
 * Builds a Google Maps embed URL targeting the configured business address in Faisalabad.
 */
export function buildMapEmbedUrl(): string {
  const query =
    BUSINESS_CONFIG.address === '[ADD EXACT ADDRESS]'
      ? 'Faisalabad, Punjab, Pakistan'
      : `${BUSINESS_CONFIG.address}, ${BUSINESS_CONFIG.city}`;
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
}

export interface GalleryAsset {
  id: string;
  url: string;
  alt: string;
  altUrdu: string;
  category: 'Walima' | 'Mehndi' | 'Barat' | 'Lighting' | 'Nikah' | 'Before';
}

/**
 * CENTRALIZED IMAGE GALLERY ARRAY
 * Swap any URL below with your own high-resolution event photography.
 */
export const IMAGE_GALLERY: GalleryAsset[] = [
  {
    id: 'royal-walima',
    url: '/src/assets/images/hero_royal_walima_1796646217548.jpg',
    alt: 'Grand Pakistani Walima reception stage with Mughal gold arches, ivory florals, and candlelit aisle',
    altUrdu: 'شاہی ولیمہ اسٹیج، مغل سنہری محرابیں، سفید پھول اور شمعوں کا راستہ',
    category: 'Walima',
  },
  {
    id: 'mehndi-dholki',
    url: '/src/assets/images/mehndi_dholki_decor_1796646217896.jpg',
    alt: 'Traditional Pakistani Mehndi and Dholki courtyard with marigold canopies, velvet seating, and brass lanterns',
    altUrdu: 'روایتی مہندی اور ڈھولکی کی سجاوٹ، گیندے کے پھول، جھولا اور پیتل کے فانوس',
    category: 'Mehndi',
  },
  {
    id: 'barat-floral',
    url: '/src/assets/images/barat_floral_stage_1796646216891.jpg',
    alt: 'Regal Pakistani Barat stage featuring carved brass jali arches, deep burgundy roses, and champagne drapes',
    altUrdu: 'بارات کا شاندار اسٹیج، پیتل کی جالی، سرخ گلاب اور شیمپین پردے',
    category: 'Barat',
  },
  {
    id: 'entrance-lighting',
    url: '/src/assets/images/entrance_lighting_tablescape_1796646218620.jpg',
    alt: 'Warm golden fairy-light wedding entrance tunnel leading to crystal-set luxury dining tables',
    altUrdu: 'سنہری فیری لائٹس کی سرنگ اور کرسٹل سے سجی ضیافت کی میزیں',
    category: 'Lighting',
  },
  {
    id: 'minimal-nikah',
    url: '/src/assets/images/minimal_nikah_arch_1796646218413.jpg',
    alt: 'Modern minimal Nikah floral arch in ivory roses, baby breath clouds, and pleated champagne silk',
    altUrdu: 'جدید اور نفیس نکاح محراب، سفید گلاب اور ریشمی پردے',
    category: 'Nikah',
  },
  {
    id: 'venue-before',
    url: '/src/assets/images/venue_before_empty_1796646219306.jpg',
    alt: 'Empty luxury marquee hall before Events By Giftoria architectural stage and floral transformation',
    altUrdu: 'سجاوٹ سے پہلے خالی مارکی ہال کا منظر',
    category: 'Before',
  },
];

export function getImageById(id: GalleryAsset['id']): GalleryAsset {
  return IMAGE_GALLERY.find((item) => item.id === id) ?? IMAGE_GALLERY[0];
}

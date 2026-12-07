export type Locale = 'en' | 'ur';

export const TRANSLATIONS = {
  en: {
    nav: {
      services: 'Services',
      themes: 'Themes',
      portfolio: 'Portfolio',
      packages: 'Packages',
      contact: 'Contact',
      bookCta: 'Book on WhatsApp',
      langSwitch: 'اردو',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'Faisalabad · Punjab · Pakistan',
      headlineLead: 'Where Every Celebration',
      headlineAccent: 'Becomes a Gift',
      urduLine: 'جہاں ہر تقریب ایک تحفہ بن جائے',
      subcopy:
        'Bespoke wedding architecture, botanical stagecraft, and candlelit hospitality crafted with Pakistani poise.',
      primaryCta: 'Book on WhatsApp',
      secondaryCta: 'View Our Work',
      scrollCue: 'Scroll to explore',
      whatsappMessage:
        'Assalam-o-Alaikum Events By Giftoria! I would like to discuss planning and decor for our upcoming celebration in Faisalabad.',
    },
    marquee: [
      'Mehndi',
      'Barat',
      'Walima',
      'Nikah',
      'Engagement',
      'Birthday',
      'Corporate',
    ],
    statement: {
      sectionNumber: '01 / Philosophy',
      heading: 'Crafted like an heirloom, unwrapped in light.',
      paragraph:
        'A Pakistani celebration is never just a hall—it is a family’s honour, warmth, and memory gathered under one roof. At Events By Giftoria, we compose brass jali silhouettes, fresh seasonal blooms, and layered twilight lighting so every guest steps inside an unforgettable gift.',
      caption: 'Sculpted Nikah & Reception Drapery · Faisalabad',
    },
    services: {
      sectionNumber: '02 / Services',
      heading: 'Architectural decor &',
      headingItalic: 'curated hospitality',
      subtitle:
        'From intimate home dholkis to grand Faisalabad marquee receptions, every element is tailored on-site by our styling team.',
      ctaLabel: 'Book on WhatsApp',
      items: [
        {
          id: 'wedding-planning',
          title: 'Wedding & Walima Planning',
          kicker: 'Full-Scale Direction',
          description:
            'End-to-end timelines, floorplans, stage choreography, and seamless vendor coordination across multi-day festivities.',
          imageId: 'royal-walima',
          span: 'lg:col-span-7',
          whatsappContext: 'Wedding & Walima Planning',
        },
        {
          id: 'mehndi-dholki',
          title: 'Mehndi & Dholki',
          kicker: 'Vibrant Heritage',
          description:
            'Suspended marigold and jasmine canopies, hand-upholstered jhoolas, brass lanterns, and richly layered floor seating.',
          imageId: 'mehndi-dholki',
          span: 'lg:col-span-5',
          whatsappContext: 'Mehndi & Dholki Decor',
        },
        {
          id: 'barat-walima',
          title: 'Barat & Walima',
          kicker: 'Regal Grandeur',
          description:
            'Majestic velvet and carved Mughal archways paired with champagne chandeliers and dramatic royal bridal walkways.',
          imageId: 'barat-floral',
          span: 'lg:col-span-5',
          whatsappContext: 'Barat & Walima Decor',
        },
        {
          id: 'stage-floral',
          title: 'Stage & Floral Decor',
          kicker: 'Botanical Sculpture',
          description:
            'Bespoke floral walls, cascading orchids, rose-draped pergolas, and sculpted sweetheart seating composed fresh.',
          imageId: 'minimal-nikah',
          span: 'lg:col-span-7',
          whatsappContext: 'Stage & Floral Decor',
        },
        {
          id: 'lighting-entrances',
          title: 'Lighting & Entrances',
          kicker: 'Luminous Arrival',
          description:
            'Starry fairy-light tunnels, warm amber wash beams, crystal walkways, and atmospheric table candle arrangements.',
          imageId: 'entrance-lighting',
          span: 'lg:col-span-6',
          whatsappContext: 'Entrance & Lighting Design',
        },
        {
          id: 'birthdays-corporate',
          title: 'Birthdays & Corporate',
          kicker: 'Private & Executive',
          description:
            'Refined milestone dinners, engagement evenings, brand galas, and executive stage setups with cohesive table styling.',
          imageId: 'royal-walima',
          span: 'lg:col-span-6',
          whatsappContext: 'Birthday, Engagement or Corporate Event',
        },
      ],
    },
    themes: {
      sectionNumber: '03 / Signature Themes',
      heading: 'Four curatorial',
      headingItalic: 'design worlds',
      subtitle:
        'Select a signature moodboard to preview textures, palette notes, and architectural proportions.',
      ctaLabel: 'Inquire About This Theme',
      items: [
        {
          id: 'royal-mughal',
          name: 'Royal Mughal',
          urdu: 'شاہی مغل انداز',
          palette: 'Deep Burgundy · Burnished Gold · Carved Brass',
          description:
            'Cusped Mughal arches, velvet drapery, traditional jali screens, and warm chandelier glow inspired by royal courtyard banquets.',
          highlights: [
            'Hand-finished gold & brass arch frames',
            'Deep burgundy velvet backdrop layers',
            'Candlelit mirror-finish bridal walkway',
          ],
          imageId: 'royal-walima',
        },
        {
          id: 'modern-minimal',
          name: 'Modern Minimal',
          urdu: 'جدید اور نفیس',
          palette: 'Blush Ivory · Champagne Silk · Soft Taupe',
          description:
            'Clean architectural lines, pleated silk backdrops, monochromatic white and blush florals, and serene ambient lighting.',
          highlights: [
            'Sculptural asymmetrical floral arches',
            'Pleated champagne ivory fabric framing',
            'Restrained monochrome tablescapes',
          ],
          imageId: 'minimal-nikah',
        },
        {
          id: 'floral-garden',
          name: 'Floral Garden',
          urdu: 'باغِ بہار',
          palette: 'Crimson Rose · Peony Blush · Botanical Ivory',
          description:
            'Abundant fresh floral canopies, suspended botanical chandeliers, and lush garden aisle borders overflowing with seasonal blooms.',
          highlights: [
            'Floor-to-ceiling layered floral pillars',
            'Suspended blossom chandeliers overhead',
            'Lush aisle clusters with hurricane candles',
          ],
          imageId: 'barat-floral',
        },
        {
          id: 'fairy-light-night',
          name: 'Fairy-Light Night',
          urdu: 'ستاروں بھری رات',
          palette: 'Warm Amber · Noir Velvet · Starlight Gold',
          description:
            'Thousands of warm micro-bulbs woven overhead into glowing tunnels, paired with crystal glassware and golden dinnerware.',
          highlights: [
            'Full-length illuminated entrance tunnel',
            'Overhead canopy of warm golden micro-lights',
            'Crystal chargers & gold flatware styling',
          ],
          imageId: 'entrance-lighting',
        },
      ],
    },
    portfolio: {
      sectionNumber: '04 / Portfolio',
      heading: 'Curated celebrations',
      headingItalic: 'in motion',
      subtitle:
        'Filter by occasion or click any showcase to inspect lighting, floral density, and stage geometry.',
      allFilter: 'All',
      filters: ['All', 'Mehndi', 'Barat', 'Walima', 'Birthdays', 'Corporate'],
      viewLabel: 'View',
      closeLightbox: 'Close gallery preview',
      items: [
        {
          id: 'p1',
          title: 'Champagne Mughal Walima Stage',
          category: 'Walima',
          venue: 'Faisalabad Grand Marquee [Sample Showcase]',
          imageId: 'royal-walima',
          note: 'Layered ivory florals, triple cusped arches, and candlelit aisle.',
        },
        {
          id: 'p2',
          title: 'Marigold & Jasmine Courtyard Mehndi',
          category: 'Mehndi',
          venue: 'Faisalabad Heritage Lawn [Sample Showcase]',
          imageId: 'mehndi-dholki',
          note: 'Suspended floral strands, velvet diwans, and brass lantern clusters.',
        },
        {
          id: 'p3',
          title: 'Crimson Rose & Brass Jali Barat',
          category: 'Barat',
          venue: 'Faisalabad Banquet Hall [Sample Showcase]',
          imageId: 'barat-floral',
          note: 'Deep burgundy rose installations framing carved brass latticework.',
        },
        {
          id: 'p4',
          title: 'Starlit Entrance & Gala Tablescape',
          category: 'Corporate',
          venue: 'Faisalabad Executive Pavilion [Sample Showcase]',
          imageId: 'entrance-lighting',
          note: 'Architectural fairy-light corridor and crystal banquet seating.',
        },
        {
          id: 'p5',
          title: 'Ivory Pleated Silk Nikah & Milestone',
          category: 'Birthdays',
          venue: 'Private Residence & Hall [Sample Showcase]',
          imageId: 'minimal-nikah',
          note: 'Bespoke floral arch suited for intimate engagements and milestone gatherings.',
        },
      ],
    },
    beforeAfter: {
      sectionNumber: '05 / Transformation',
      heading: 'From empty hall',
      headingItalic: 'to royal evening',
      subtitle:
        'Drag the champagne ribbon handle to compare an unstyled marquee against a complete Giftoria installation.',
      beforeLabel: 'Before · Empty Venue',
      afterLabel: 'After · Giftoria Decor',
      dragHint: 'Drag to reveal',
    },
    packages: {
      sectionNumber: '06 / Event Packages',
      heading: 'Tailored tiers',
      headingItalic: 'for every scale',
      subtitle:
        'Every celebration is quoted transparently according to venue size, floral volume, and lighting rig.',
      pricePlaceholder: 'Custom quote on WhatsApp',
      ctaLabel: 'Get Quote on WhatsApp',
      mostChosen: 'Signature Choice',
      tiers: [
        {
          id: 'essential',
          name: 'Essential',
          subtitle: 'Intimate Dholki, Nikah & Home Gatherings',
          featured: false,
          bullets: [
            '[Editable] Custom focal backdrop or floral arch',
            '[Editable] Coordinated seating & accent cushions',
            '[Editable] Warm ambient fairy & spotlight setup',
            '[Editable] On-site setup and post-event strike',
          ],
        },
        {
          id: 'signature',
          name: 'Signature',
          subtitle: 'Complete Barat, Walima & Mehndi Styling',
          featured: true,
          bullets: [
            '[Editable] Architectural main stage with custom florals',
            '[Editable] Illuminated entrance tunnel & bridal walkway',
            '[Editable] Coordinated VIP table runners & centerpieces',
            '[Editable] Dedicated venue lighting & sound-sync wash',
            '[Editable] Full planning timeline & on-site team',
          ],
        },
        {
          id: 'royal',
          name: 'Royal',
          subtitle: 'Bespoke Multi-Day Luxury Production',
          featured: false,
          bullets: [
            '[Editable] Custom 3D concept & moodboard curation',
            '[Editable] Multi-event design across Mehndi, Barat & Walima',
            '[Editable] High-volume imported & seasonal floral sculpture',
            '[Editable] Crystal chandeliers & full ceiling drapery',
            '[Editable] Senior creative director on-site throughout',
          ],
        },
      ],
    },
    process: {
      sectionNumber: '07 / How It Works',
      heading: 'Four steps from',
      headingItalic: 'first message to applause',
      steps: [
        {
          num: '01',
          title: 'Message Us',
          description:
            'Share your event date, venue in Faisalabad, and vision directly on WhatsApp for an immediate consultation.',
        },
        {
          num: '02',
          title: 'Concept & Moodboard',
          description:
            'We craft a tailored palette, floral direction, stage proportion plan, and transparent quote.',
        },
        {
          num: '03',
          title: 'Setup & Decor',
          description:
            'Our crew builds the arches, drapes, florals, and lighting early so everything is checked before guests arrive.',
        },
        {
          num: '04',
          title: 'Enjoy Your Event',
          description:
            'Welcome your family into an effortless, luminous space while we manage the visual details behind the scenes.',
        },
      ],
    },
    testimonials: {
      sectionNumber: '08 / Client Words',
      heading: 'Memories shared',
      headingItalic: 'with Giftoria',
      prevLabel: 'Previous testimonial',
      nextLabel: 'Next testimonial',
      items: [
        {
          quote:
            '[Add real review — e.g., replace this slot with a verified family testimonial from your Walima or Barat event in Faisalabad.]',
          author: '[Add client or family name]',
          occasion: '[Event type · Venue in Faisalabad]',
        },
        {
          quote:
            '[Add real review — e.g., share how Events By Giftoria transformed a Mehndi courtyard or marquee hall for your celebration.]',
          author: '[Add client or family name]',
          occasion: '[Event type · Venue in Faisalabad]',
        },
        {
          quote:
            '[Add real review — e.g., highlight punctuality, floral freshness, lighting elegance, and calm on-site coordination.]',
          author: '[Add client or family name]',
          occasion: '[Event type · Corporate / Engagement]',
        },
      ],
    },
    faq: {
      sectionNumber: '09 / Questions',
      heading: 'Frequently asked',
      headingItalic: 'details',
      items: [
        {
          q: 'How far in advance should we book Events By Giftoria?',
          a: '[Editable] We recommend reaching out as soon as your venue and dates are confirmed—especially for peak winter wedding months in Faisalabad—so we can reserve our fabrication and floral team for your dates.',
        },
        {
          q: 'Do you work at outside marquees, farmhouses, and private residences?',
          a: '[Editable] Yes. We design and install across Faisalabad marquees, banquet halls, private lawns, and home courtyards after an on-site measurement walkthrough.',
        },
        {
          q: 'Can we customize a theme, color palette, or stage layout?',
          a: '[Editable] Every stage, entrance, and table layout is customized to your outfits, venue ceiling height, and preferred palette—whether Royal Mughal, Modern Minimal, or an original moodboard.',
        },
        {
          q: 'Do you travel outside Faisalabad for destination or family events?',
          a: '[Editable] Yes, our production team can travel to surrounding cities in Punjab upon prior arrangement. Share your city and venue details on WhatsApp for logistics.',
        },
        {
          q: 'How do quotations and payment schedules work?',
          a: '[Editable] Because every venue and floral requirement is bespoke, we share a custom quote on WhatsApp after reviewing your date, guest count, and theme, followed by a clear milestone payment plan.',
        },
      ],
    },
    booking: {
      sectionNumber: '10 / Reserve Your Date',
      heading: 'Begin your',
      headingItalic: 'celebration brief',
      subtitle:
        'Complete the details below and your inquiry opens directly in WhatsApp with a structured summary ready to send.',
      fields: {
        name: 'Your Name',
        namePlaceholder: 'e.g. Hamza & Ayesha Family',
        eventType: 'Event Type',
        eventOptions: [
          'Wedding & Walima',
          'Mehndi & Dholki',
          'Barat',
          'Nikah Ceremony',
          'Engagement / Birthday',
          'Corporate Event',
        ],
        date: 'Preferred Event Date',
        guestCount: 'Estimated Guest Count',
        guestPlaceholder: 'e.g. 350 guests',
        area: 'Area / Venue in Faisalabad',
        areaPlaceholder: 'e.g. Canal Road, Madina Town, Civil Lines',
        notes: 'Theme & Decor Notes',
        notesPlaceholder:
          'Tell us your preferred colors, stage ideas, entrance lighting, or special requests...',
      },
      submitBtn: 'Send Brief on WhatsApp',
      validationError: 'Please enter your name and select an event type.',
    },
    contact: {
      sectionNumber: '11 / Visit & Connect',
      heading: 'Faisalabad studio',
      headingItalic: '& consultations',
      addressLabel: 'Studio Address',
      hoursLabel: 'Consultation Hours',
      phoneLabel: 'Call Directly',
      whatsappLabel: 'WhatsApp Desk',
      callCta: 'Call Now',
      whatsappCta: 'Chat on WhatsApp',
      mapTitle: 'Events By Giftoria Faisalabad Location Map',
    },
    footer: {
      tagline:
        'Luxury wedding architecture, floral stages, and luminous celebration design in Faisalabad, Punjab.',
      quickLinksTitle: 'Explore',
      contactTitle: 'Faisalabad Desk',
      blessing: 'آپ کی خوشیاں ہماری پہچان ہیں',
      blessingTranslation: 'May every gathering be blessed with warmth and beauty.',
      copyright: 'Events By Giftoria. Faisalabad, Punjab, Pakistan.',
    },
    floatingWhatsapp: {
      bubble: 'Assalam-o-Alaikum! Planning an event? Chat with us 👋',
      dismiss: 'Dismiss chat prompt',
      ariaLabel: 'Chat with Events By Giftoria on WhatsApp',
      prefill:
        'Assalam-o-Alaikum! I am planning an upcoming event in Faisalabad and would love to speak with Events By Giftoria.',
    },
  },
  ur: {
    nav: {
      services: 'خدمات',
      themes: 'تھیمز',
      portfolio: 'پورٹ فولیو',
      packages: 'پیکجز',
      contact: 'رابطہ',
      bookCta: 'واٹس ایپ پر بکنگ',
      langSwitch: 'EN',
      openMenu: 'مینو کھولیں',
      closeMenu: 'مینو بند کریں',
    },
    hero: {
      kicker: 'فیصل آباد · پنجاب · پاکستان',
      headlineLead: 'جہاں ہر تقریب',
      headlineAccent: 'ایک تحفہ بن جائے',
      urduLine: 'Where Every Celebration Becomes a Gift',
      subcopy:
        'شاہی شادیوں کی منصوبہ بندی، دلکش اسٹیج اور پھولوں کی آرائش، اور روشنیوں کا یادگار امتزاج۔',
      primaryCta: 'واٹس ایپ پر بکنگ کریں',
      secondaryCta: 'ہمارا کام دیکھیں',
      scrollCue: 'نیچے اسکرول کریں',
      whatsappMessage:
        'السلام علیکم ایونٹس بائے گفٹوریا! میں فیصل آباد میں اپنی آنے والی تقریب کی سجاوٹ اور منصوبہ بندی کے بارے میں بات کرنا چاہتا ہوں۔',
    },
    marquee: ['مہندی', 'بارات', 'ولیمہ', 'نکاح', 'منگنی', 'سالگرہ', 'کارپوریٹ'],
    statement: {
      sectionNumber: '01 / ہمارا فلسفہ',
      heading: 'محبت اور نفاست سے تراشا گیا ہر لمحہ۔',
      paragraph:
        'پاکستانی تقریب صرف ایک ہال کی سجاوٹ نہیں ہوتی، بلکہ یہ خاندان کی محبت، وقار اور خوشیوں کا حسین اجتماع ہوتی ہے۔ ایونٹس بائے گفٹوریا میں ہم مغل طرز کی محرابیں، تازہ پھولوں کی مہک اور نرم سنہری روشنیوں کو اس انداز سے سجاتے ہیں کہ ہر مہمان خود کو ایک شاہی تحفے کا حصہ محسوس کرے۔',
      caption: 'نکاح اور ولیمہ کی نفیس سجاوٹ · فیصل آباد',
    },
    services: {
      sectionNumber: '02 / ہماری خدمات',
      heading: 'تخلیقی سجاوٹ اور',
      headingItalic: 'مکمل انتظام',
      subtitle:
        'گھریلو ڈھولکی سے لے کر فیصل آباد کے شاندار مارکی ہالز تک، ہر تقریب کو خاص ذوق کے ساتھ سجایا جاتا ہے۔',
      ctaLabel: 'واٹس ایپ پر بک کریں',
      items: [
        {
          id: 'wedding-planning',
          title: 'شادی اور ولیمہ کی مکمل منصوبہ بندی',
          kicker: 'مکمل انتظام',
          description:
            'تقریبات کا مکمل شیڈول، فلور پلان، اسٹیج کی ترتیب اور مہمانوں کے استقبال کا بے مثال انتظام۔',
          imageId: 'royal-walima',
          span: 'lg:col-span-7',
          whatsappContext: 'شادی اور ولیمہ کی منصوبہ بندی',
        },
        {
          id: 'mehndi-dholki',
          title: 'مہندی اور ڈھولکی کی سجاوٹ',
          kicker: 'روایتی رنگ',
          description:
            'گیندے اور موتیا کے جھومر، شاہی جھولا، پیتل کے فانوس اور روایتی مخملی نشستیں۔',
          imageId: 'mehndi-dholki',
          span: 'lg:col-span-5',
          whatsappContext: 'مہندی اور ڈھولکی کی سجاوٹ',
        },
        {
          id: 'barat-walima',
          title: 'بارات اور ولیمہ تھیمز',
          kicker: 'شاہی وقار',
          description:
            'مغل طرز کی سنہری محرابیں، مخملی پردے، فانوس اور دلہا دلہن کے لیے شاندار گزرگاہ۔',
          imageId: 'barat-floral',
          span: 'lg:col-span-5',
          whatsappContext: 'بارات اور ولیمہ کی سجاوٹ',
        },
        {
          id: 'stage-floral',
          title: 'اسٹیج اور تازہ پھولوں کی آرائش',
          kicker: 'قدرتی نفاست',
          description:
            'تازہ گلاب، آرکڈز اور سفید پھولوں سے مزین اسٹیج اور منفرد نشستوں کی تیاری۔',
          imageId: 'minimal-nikah',
          span: 'lg:col-span-7',
          whatsappContext: 'اسٹیج اور پھولوں کی آرائش',
        },
        {
          id: 'lighting-entrances',
          title: 'داخلی راستہ اور روشنیوں کا ڈیزائن',
          kicker: 'دلکش استقبال',
          description:
            'ستاروں جیسی فیری لائٹس کی سرنگ، کرسٹل واک وے اور میزوں پر شمعوں کی نرم روشنی۔',
          imageId: 'entrance-lighting',
          span: 'lg:col-span-6',
          whatsappContext: 'داخلی راستہ اور لائٹنگ ڈیزائن',
        },
        {
          id: 'birthdays-corporate',
          title: 'سالگرہ، منگنی اور کارپوریٹ ایونٹس',
          kicker: 'نجی و کاروباری تقریبات',
          description:
            'منگنی کی شام، سالگرہ اور کارپوریٹ گالا کے لیے باوقار اسٹیج اور میزوں کی خاص سجاوٹ۔',
          imageId: 'royal-walima',
          span: 'lg:col-span-6',
          whatsappContext: 'سالگرہ، منگنی یا کارپوریٹ ایونٹ',
        },
      ],
    },
    themes: {
      sectionNumber: '03 / خاص تھیمز',
      heading: 'چار منفرد',
      headingItalic: 'تخلیقی انداز',
      subtitle:
        'اپنی تقریب کے مزاج کے مطابق رنگ، روشنی اور طرزِ آرائش کا انتخاب کریں۔',
      ctaLabel: 'اس تھیم کے بارے میں پوچھیں',
      items: [
        {
          id: 'royal-mughal',
          name: 'شاہی مغل',
          urdu: 'Royal Mughal',
          palette: 'گہرا عنابی · سنہری · پیتل کی جالی',
          description:
            'مغل محرابیں، مخملی پردے، روایتی جالی ورک اور کرسٹل فانوس کی سنہری چمک۔',
          highlights: [
            'سنہری اور پیتل کے نقش و نگار والی محرابیں',
            'گہرے عنابی مخمل کے شاہی پردے',
            'شمعوں سے روشن دلہا دلہن کا راستہ',
          ],
          imageId: 'royal-walima',
        },
        {
          id: 'modern-minimal',
          name: 'جدید اور نفیس',
          urdu: 'Modern Minimal',
          palette: 'آئیوری · شیمپین ریشم · نرم گلابی',
          description:
            'سادہ مگر باوقار جدید خطوط، ریشمی پردے، سفید و گلابی پھول اور سکون بخش روشنی۔',
          highlights: [
            'منفرد اور جدید پھولوں کی محراب',
            'ریشمی شیمپین کپڑے کی نفیس ترتیب',
            'یک رنگ اور باوقار ضیافتی میزیں',
          ],
          imageId: 'minimal-nikah',
        },
        {
          id: 'floral-garden',
          name: 'باغِ بہار',
          urdu: 'Floral Garden',
          palette: 'سرخ گلاب · پیونی · قدرتی سفید',
          description:
            'تازہ پھولوں کے گھنے ستون، چھت سے لٹکتے پھولوں کے جھومر اور مہکتا ہوا ماحول۔',
          highlights: [
            'فرش سے چھت تک تازہ پھولوں کی آرائش',
            'فضا میں معلق پھولوں کے جھومر',
            'گزرگاہ کے دونوں طرف پھول اور شمعیں',
          ],
          imageId: 'barat-floral',
        },
        {
          id: 'fairy-light-night',
          name: 'ستاروں بھری رات',
          urdu: 'Fairy-Light Night',
          palette: 'سنہری روشنی · سیاہ مخمل · کرسٹل',
          description:
            'ہزاروں گرم سنہری لائٹس کی چمکتی سرنگ اور کرسٹل سے سجی ہوئی میزیں۔',
          highlights: [
            'روشنیوں سے بھرا شاہانہ داخلی راستہ',
            'آسمانِ شب کی مانند سنہری لائٹس کی چھت',
            'کرسٹل گلاس ویئر اور سنہری برتن',
          ],
          imageId: 'entrance-lighting',
        },
      ],
    },
    portfolio: {
      sectionNumber: '04 / پورٹ فولیو',
      heading: 'یادگار لمحات',
      headingItalic: 'اور سجاوٹ',
      subtitle:
        'تقریب کی قسم منتخب کریں یا تفصیل دیکھنے کے لیے تصویر پر کلک کریں۔',
      allFilter: 'تمام',
      filters: ['تمام', 'Mehndi', 'Barat', 'Walima', 'Birthdays', 'Corporate'],
      viewLabel: 'دیکھیں',
      closeLightbox: 'تصویر بند کریں',
      items: [
        {
          id: 'p1',
          title: 'شیمپین مغل ولیمہ اسٹیج',
          category: 'Walima',
          venue: 'فیصل آباد گرینڈ مارکی [نمونہ]',
          imageId: 'royal-walima',
          note: 'تہہ دار سفید پھول، مغل محرابیں اور شمعوں سے سجا راستہ۔',
        },
        {
          id: 'p2',
          title: 'گیندے اور موتیا کی مہندی',
          category: 'Mehndi',
          venue: 'فیصل آباد لان [نمونہ]',
          imageId: 'mehndi-dholki',
          note: 'پھولوں کی لڑیاں، مخملی دیوان اور پیتل کے فانوس۔',
        },
        {
          id: 'p3',
          title: 'سرخ گلاب اور پیتل جالی بارات',
          category: 'Barat',
          venue: 'فیصل آباد بینکوئٹ ہال [نمونہ]',
          imageId: 'barat-floral',
          note: 'گہرے سرخ گلاب اور پیتل کی نفیس جالی کا حسین امتزاج۔',
        },
        {
          id: 'p4',
          title: 'روشن سرنگ اور ضیافتی میزیں',
          category: 'Corporate',
          venue: 'فیصل آباد ایگزیکٹو ہال [نمونہ]',
          imageId: 'entrance-lighting',
          note: 'فیری لائٹس کا شاندار داخلی راستہ اور کرسٹل سیٹنگ۔',
        },
        {
          id: 'p5',
          title: 'سفید ریشم اور نکاح محراب',
          category: 'Birthdays',
          venue: 'نجی تقریب و ہال [نمونہ]',
          imageId: 'minimal-nikah',
          note: 'نکاح، منگنی اور خاص عائلی تقریبات کے لیے نفیس آرائش۔',
        },
      ],
    },
    beforeAfter: {
      sectionNumber: '05 / تبدیلی کا سفر',
      heading: 'خالی ہال سے',
      headingItalic: 'شاہی منظر تک',
      subtitle:
        'سجاوٹ سے پہلے اور گفٹوریا کی آرائش کے بعد کا فرق دیکھنے کے لیے سلائیڈر کو دائیں بائیں کھینچیں۔',
      beforeLabel: 'پہلے · خالی ہال',
      afterLabel: 'بعد · گفٹوریا سجاوٹ',
      dragHint: 'کھینچ کر دیکھیں',
    },
    packages: {
      sectionNumber: '06 / پیکجز',
      heading: 'ہر تقریب کے لیے',
      headingItalic: 'موزوں انتخاب',
      subtitle:
        'ہال کے رقبے، پھولوں کی مقدار اور روشنیوں کے مطابق شفاف نرخ واٹس ایپ پر فراہم کیے جاتے ہیں۔',
      pricePlaceholder: 'واٹس ایپ پر حسبِ منشا کوٹیشن',
      ctaLabel: 'واٹس ایپ پر قیمت پوچھیں',
      mostChosen: 'مقبول ترین انتخاب',
      tiers: [
        {
          id: 'essential',
          name: 'ایسینشل',
          subtitle: 'گھریلو ڈھولکی، نکاح اور نجی تقریبات',
          featured: false,
          bullets: [
            '[قابلِ ترمیم] منفرد بیک ڈراپ یا پھولوں کی محراب',
            '[قابلِ ترمیم] ہم آہنگ نشستیں اور مخملی کشن',
            '[قابلِ ترمیم] گرم اسپاٹ لائٹس اور فیری لائٹس',
            '[قابلِ ترمیم] مکمل تنصیب اور تقریب کے بعد سمیٹنے کی ذمہ داری',
          ],
        },
        {
          id: 'signature',
          name: 'سگنیچر',
          subtitle: 'مکمل بارات، ولیمہ اور مہندی کی سجاوٹ',
          featured: true,
          bullets: [
            '[قابلِ ترمیم] تازہ پھولوں سے مزین شاہی مرکزی اسٹیج',
            '[قابلِ ترمیم] روشن داخلی سرنگ اور واک وے',
            '[قابلِ ترمیم] وی آئی پی میزوں کی سجاوٹ اور سینٹر پیسز',
            '[قابلِ ترمیم] ہال کی خصوصی تھیم لائٹنگ',
            '[قابلِ ترمیم] تقریب کے دوران مکمل نگراں ٹیم',
          ],
        },
        {
          id: 'royal',
          name: 'رائل',
          subtitle: 'کئی دنوں پر محیط شاہانہ پروڈکشن',
          featured: false,
          bullets: [
            '[قابلِ ترمیم] تھری ڈی تصور اور خصوصی موڈ بورڈ',
            '[قابلِ ترمیم] مہندی، بارات اور ولیمہ کی مکمل ہم آہنگ سجاوٹ',
            '[قابلِ ترمیم] غیر ملکی و موسمی پھولوں کی بھرپور آرائش',
            '[قابلِ ترمیم] کرسٹل فانوس اور مکمل چھت کی ڈریپنگ',
            '[قابلِ ترمیم] سینئر کریئیٹو ڈائریکٹر کی براہِ راست نگرانی',
          ],
        },
      ],
    },
    process: {
      sectionNumber: '07 / طریقہ کار',
      heading: 'پہلے پیغام سے',
      headingItalic: 'یادگار شام تک چار مراحل',
      steps: [
        {
          num: '01',
          title: 'ہمیں پیغام بھیجیں',
          description:
            'واٹس ایپ پر اپنی تاریخ، فیصل آباد میں مقام اور تقریب کی تفصیلات شیئر کریں۔',
        },
        {
          num: '02',
          title: 'تصور اور موڈ بورڈ',
          description:
            'ہم آپ کے ذوق کے مطابق رنگ، پھولوں کا انداز، اسٹیج کا خاکہ اور کوٹیشن تیار کرتے ہیں۔',
        },
        {
          num: '03',
          title: 'تیاری اور سجاوٹ',
          description:
            'ہماری ٹیم مہمانوں کی آمد سے قبل اسٹیج، روشنیوں اور پھولوں کی ہر جزئیات مکمل کرتی ہے۔',
        },
        {
          num: '04',
          title: 'تقریب کا لطف اٹھائیں',
          description:
            'اپنے عزیزوں کے ساتھ بے فکر ہو کر خوشیاں منائیں، پسِ پردہ ہر انتظام ہماری ذمہ داری ہے۔',
        },
      ],
    },
    testimonials: {
      sectionNumber: '08 / تاثرات',
      heading: 'خوشیاں جو',
      headingItalic: 'گفٹوریا کے ساتھ سجیں',
      prevLabel: 'پچھلا تاثر',
      nextLabel: 'اگلا تاثر',
      items: [
        {
          quote:
            '[یہاں حقیقی کلائنٹ کا تبصرہ درج کریں — مثلاً فیصل آباد میں ولیمہ یا بارات کی سجاوٹ کا تجربہ۔]',
          author: '[خاندان یا کلائنٹ کا نام درج کریں]',
          occasion: '[تقریب کی قسم · فیصل آباد کا مقام]',
        },
        {
          quote:
            '[یہاں حقیقی کلائنٹ کا تبصرہ درج کریں — مثلاً مہندی لان یا مارکی ہال کی تبدیلی کے بارے میں رائے۔]',
          author: '[خاندان یا کلائنٹ کا نام درج کریں]',
          occasion: '[تقریب کی قسم · فیصل آباد کا مقام]',
        },
        {
          quote:
            '[یہاں حقیقی کلائنٹ کا تبصرہ درج کریں — مثلاً وقت کی پابندی، پھولوں کی تازگی اور روشنیوں کا معیار۔]',
          author: '[خاندان یا کلائنٹ کا نام درج کریں]',
          occasion: '[تقریب کی قسم · کارپوریٹ / منگنی]',
        },
      ],
    },
    faq: {
      sectionNumber: '09 / سوالات و جوابات',
      heading: 'اکثر پوچھے گئے',
      headingItalic: 'سوالات',
      items: [
        {
          q: 'تقریب سے کتنا عرصہ پہلے بکنگ کروانی چاہیے؟',
          a: '[قابلِ ترمیم] جونہی آپ کی تاریخ اور ہال طے ہو جائے، فوراً رابطہ کریں—خاص طور پر فیصل آباد میں سردیوں کے شادی سیزن کے لیے قبل از وقت بکنگ بہتر رہتی ہے۔',
        },
        {
          q: 'کیا آپ بیرونی مارکیز، فارم ہاؤسز اور گھروں میں سجاوٹ کرتے ہیں؟',
          a: '[قابلِ ترمیم] جی ہاں، ہم فیصل آباد کے تمام مارکی ہالز، فارم ہاؤسز اور گھریلو لانز میں موقع کا معائنہ کر کے مکمل سجاوٹ کرتے ہیں۔',
        },
        {
          q: 'کیا ہم اپنی مرضی کا تھیم اور رنگ منتخب کر سکتے ہیں؟',
          a: '[قابلِ ترمیم] بالکل۔ ہر اسٹیج، داخلی راستہ اور میزوں کی ترتیب آپ کے لباس، ہال کی اونچائی اور پسندیدہ رنگوں کے مطابق تیار کی جاتی ہے۔',
        },
        {
          q: 'کیا آپ فیصل آباد سے باہر دیگر شہروں میں بھی خدمات فراہم کرتے ہیں؟',
          a: '[قابلِ ترمیم] جی ہاں، پیشگی انتظامات کے ساتھ ہماری ٹیم پنجاب کے دیگر شہروں میں بھی خدمات انجام دے سکتی ہے۔ واٹس ایپ پر تفصیلات شیئر کریں۔',
        },
        {
          q: 'قیمت اور ادائیگی کا طریقہ کار کیا ہے؟',
          a: '[قابلِ ترمیم] ہر تقریب کا بجٹ ہال اور پھولوں کی تفصیل پر منحصر ہوتا ہے۔ ہم واٹس ایپ پر حسبِ منشا کوٹیشن اور آسان اقساط کا شیڈول فراہم کرتے ہیں۔',
        },
      ],
    },
    booking: {
      sectionNumber: '10 / تاریخ محفوظ کریں',
      heading: 'اپنی تقریب کی',
      headingItalic: 'تفصیل بھیجیں',
      subtitle:
        'نیچے دی گئی معلومات پُر کریں، جمع کرنے پر تمام تفصیلات خودکار طریقے سے واٹس ایپ پیغام میں کھل جائیں گی۔',
      fields: {
        name: 'آپ کا نام',
        namePlaceholder: 'مثلاً حمزہ اور عائشہ فیملی',
        eventType: 'تقریب کی قسم',
        eventOptions: [
          'شادی اور ولیمہ',
          'مہندی اور ڈھولکی',
          'بارات',
          'نکاح کی تقریب',
          'منگنی / سالگرہ',
          'کارپوریٹ ایونٹ',
        ],
        date: 'ممکنہ تاریخ',
        guestCount: 'مہمانوں کی متوقع تعداد',
        guestPlaceholder: 'مثلاً 350 مہمان',
        area: 'فیصل آباد میں علاقہ یا ہال',
        areaPlaceholder: 'مثلاً کینال روڈ، مدینہ ٹاؤن، سول لائنز',
        notes: 'تھیم اور سجاوٹ کی تفصیلات',
        notesPlaceholder:
          'اپنے پسندیدہ رنگ، اسٹیج کے خیالات یا روشنیوں کے بارے میں تحریر کریں...',
      },
      submitBtn: 'واٹس ایپ پر تفصیل بھیجیں',
      validationError: 'براہ کرم اپنا نام درج کریں اور تقریب کی قسم منتخب کریں۔',
    },
    contact: {
      sectionNumber: '11 / رابطہ اور مقام',
      heading: 'فیصل آباد اسٹوڈیو',
      headingItalic: 'اور مشاورت',
      addressLabel: 'اسٹوڈیو کا پتہ',
      hoursLabel: 'ملاقات کے اوقات',
      phoneLabel: 'براہِ راست کال',
      whatsappLabel: 'واٹس ایپ ڈیسک',
      callCta: 'ابھی کال کریں',
      whatsappCta: 'واٹس ایپ پر بات کریں',
      mapTitle: 'ایونٹس بائے گفٹوریا فیصل آباد کا نقشہ',
    },
    footer: {
      tagline:
        'فیصل آباد، پنجاب میں شاہی شادیوں کی منصوبہ بندی، پھولوں کے اسٹیج اور روشنیوں کا دلکش ڈیزائن۔',
      quickLinksTitle: 'روابط',
      contactTitle: 'فیصل آباد رابطہ',
      blessing: 'آپ کی خوشیاں ہماری پہچان ہیں',
      blessingTranslation: 'اللہ تعالیٰ آپ کی ہر تقریب کو خیر و برکت اور خوبصورتی سے نوازے۔',
      copyright: 'ایونٹس بائے گفٹوریا۔ فیصل آباد، پنجاب، پاکستان۔',
    },
    floatingWhatsapp: {
      bubble: 'السلام علیکم! کیا آپ کسی تقریب کی منصوبہ بندی کر رہے ہیں؟ ہم سے بات کریں 👋',
      dismiss: 'پیغام بند کریں',
      ariaLabel: 'واٹس ایپ پر ایونٹس بائے گفٹوریا سے رابطہ کریں',
      prefill:
        'السلام علیکم! میں فیصل آباد میں اپنی تقریب کے لیے ایونٹس بائے گفٹوریا سے بات کرنا چاہتا ہوں۔',
    },
  },
} as const;

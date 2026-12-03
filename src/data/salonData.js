// Centralized editable data for TONI&GUY Essensuals Hairdressing - Kompally
// All Google Maps facts, verbatim customer reviews, real salon photos, and sample image flags live here.

const todayIso = new Date().toISOString().split('T')[0];

export const salonData = {
  name: 'TONI&GUY Essensuals Hairdressing - Kompally',
  shortName: 'TONI&GUY Essensuals',
  area: 'Kompally, Hyderabad',
  category: 'Unisex Hairdressing & Bridal Studio',

  hero: {
    subtitle:
      'Precision unisex haircuts, fashion hair colour, keratin & Botox repair, private bridal suites, skin facials, nail extensions, and men’s grooming at Buchammas Plaza, Kompally.',
    primaryImage: {
      src: '/images/toni-guy-essensuals-styling-floor.jpg',
      alt: 'Main styling floor at TONI&GUY Essensuals Kompally with hexagonal backlit mirrors and matte black styling chairs',
      sampleImage: false,
    },
    insetImage: {
      src: '/images/toni-guy-essensuals-exterior-dusk.jpg',
      alt: 'Evening storefront of TONI&GUY Essensuals Hairdressing and Bridal Studio in Kompally',
      sampleImage: false,
    },
  },

  about: {
    description:
      'Rooted in London hairdressing discipline since 1963 and tailored for North Hyderabad, our Kompally salon pairs a crisp architectural styling floor with warm teak wash lounges and enclosed marble suites for facials, waxing, and bridal dressing.',
  },

  studioSpaces: [
    {
      id: 'styling-floor',
      tag: 'Unisex Styling Floor',
      title: 'Hexagonal Mirror Stations & Wash Lounge',
      caption:
        'Double-sided black metal mirror stations, hydraulic leatherette chairs, and a raised teak hair-wash platform backed by our global typography mural.',
      image: '/images/toni-guy-essensuals-styling-floor.jpg',
      imageAlt: 'Interior styling floor of TONI&GUY Essensuals Kompally with backlit hexagonal mirrors',
    },
    {
      id: 'bridal-skin',
      tag: 'Private Suites',
      title: 'Bridal Studio & Marble Facial Rooms',
      caption:
        'Dedicated private rooms featuring decorative dark jaali panels, marble-veined spa walls, facial steamers, and quiet lighting for bridal makeup and skin care.',
      image: '/images/toni-guy-essensuals-bridal-room.jpg',
      imageAlt: 'Private bridal and facial suite with decorative jaali panels and round vanity mirror',
    },
    {
      id: 'nail-spa',
      tag: 'Nails & Retail',
      title: 'Pedicure Spa & Professional Care Bar',
      caption:
        'Massaging pedicure chairs with brass manicure bowls, rose-petal foot-soak tubs, NuGel colour bar, and curated Wella SP, L’Oréal & [comfort zone] home care.',
      image: '/images/toni-guy-essensuals-pedicure-zone.jpg',
      imageAlt: 'Pedicure spa zone with black massage chairs, brass manicure bowls, and foot soak tubs',
    },
  ],

  rating: {
    score: 4.8,
    count: 1165,
    breakdown: { 5: 1055, 4: 44, 3: 13, 2: 8, 1: 45 },
  },

  address: {
    full: 'Sri Sai Srinivas Elegance, Survey No 2 & 3, Hitention Road, beside Narayana College, opp. Vani Book World, Petbasheerabad, Kompally, Hyderabad, Telangana 500067',
    building: 'Buchammas Plaza',
    plusCode: 'GF8J+5W Hyderabad, Telangana',
  },

  contact: {
    phoneDisplay: '096421 23841',
    phoneHref: '+919642123841',
    whatsappUrl: 'https://wa.me/919642123841?text=Hello%20TONI%26GUY%20Essensuals%20Kompally%2C%20I%20would%20like%20to%20enquire%20about%20an%20appointment.',
    // Placeholder email — not listed on Google Maps; replace with salon email
    emailPlaceholder: 'kompally@essensuals-placeholder.example',
  },

  social: {
    // Social links were not listed on Google Maps — replace placeholders with live salon handles
    instagram: {
      handle: '@toniguyessensuals_kompally',
      url: 'https://www.instagram.com/',
      note: 'Placeholder link — update with official Kompally Instagram URL in src/data/salonData.js',
    },
    facebook: {
      url: 'https://www.facebook.com/',
      note: 'Placeholder link — update with official Kompally Facebook URL in src/data/salonData.js',
    },
  },

  location: {
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=TONI%26GUY%20Essensuals%20Hairdressing%20-%20Kompally&query_place_id=ChIJc4fNArWbyzsR8LWfsuKz7Dw',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=TONI%26GUY+Essensuals+Hairdressing+-+Kompally,+Petbasheerabad,+Hyderabad+500067&destination_place_id=ChIJc4fNArWbyzsR8LWfsuKz7Dw',
    embedMapUrl:
      'https://maps.google.com/maps?q=TONI%26GUY%20Essensuals%20Hairdressing%20Kompally%20Hyderabad&t=&z=16&ie=UTF8&iwloc=&output=embed',
    exteriorPhotos: [
      {
        src: '/images/toni-guy-essensuals-exterior-day.jpg',
        alt: 'Daytime exterior of TONI&GUY Essensuals Hairdressing in Kompally showing ground-floor entrance',
      },
      {
        src: '/images/toni-guy-essensuals-exterior-dusk.jpg',
        alt: 'Evening exterior of TONI&GUY Essensuals Kompally showing illuminated Bridal Studio signage',
      },
    ],
  },

  hours: [
    { day: 'Monday', hours: '8:00 AM – 9:00 PM' },
    { day: 'Tuesday', hours: '8:00 AM – 9:00 PM' },
    { day: 'Wednesday', hours: '8:00 AM – 9:00 PM' },
    { day: 'Thursday', hours: '8:00 AM – 9:00 PM' },
    { day: 'Friday', hours: '8:00 AM – 9:00 PM' },
    { day: 'Saturday', hours: '8:00 AM – 9:00 PM' },
    { day: 'Sunday', hours: '8:00 AM – 9:00 PM' },
  ],

  amenities: {
    planning: 'Appointments recommended',
    payments: ['Credit cards', 'Debit cards', 'NFC / UPI (PhonePe)'],
    children: 'Good for kids',
  },

  categories: [
    { id: 'haircuts', label: 'Haircuts & Styling' },
    { id: 'color-treatments', label: 'Color, Keratin & Botox' },
    { id: 'bridal-makeup', label: 'Bridal & Makeup' },
    { id: 'skin-threading', label: 'Skin, Facials & Threading' },
    { id: 'nails', label: 'Nails & Pedicure' },
    { id: 'mens-grooming', label: "Men's Grooming" },
  ],

  // All service prices not confirmed on Google Maps are transparently set as consultation placeholders.
  // Prices observed on Google Maps review tags/text are noted explicitly and exclude 18% GST.
  services: [
    {
      id: 'svc-haircut',
      category: 'haircuts',
      categoryLabel: 'Haircuts & Styling',
      name: 'Precision Haircut & Consultation',
      description:
        'Tailored women’s or unisex haircut starting with a reference & face-shape consultation, wash, and finish blow-dry.',
      duration: '45 mins',
      price: 1000,
      priceDisplay: 'From ₹1,000',
      priceNote: 'Maps range ₹1,000–₹1,545 · Excl. 18% GST',
      featured: true,
      image: '/images/toni-guy-essensuals-styling-floor.jpg',
      imageAlt: 'Styling stations at TONI&GUY Essensuals Kompally',
      sampleImage: false,
    },
    {
      id: 'svc-wash-blowout',
      category: 'haircuts',
      categoryLabel: 'Haircuts & Styling',
      name: 'Hair Wash, Blowout & Styling',
      description:
        'Reclining lounge wash with conditioning cleanse followed by bouncy brush styling or sleek finish.',
      duration: '45 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Edit price in salonData.js · Excl. 18% GST',
      featured: false,
      image: '/images/toni-guy-essensuals-wash-station.jpg',
      imageAlt: 'Shampoo lounge at TONI&GUY Essensuals Kompally',
      sampleImage: false,
    },
    {
      id: 'svc-braided-updo',
      category: 'haircuts',
      categoryLabel: 'Haircuts & Styling',
      name: 'Braided Updo & Event Hairstyling',
      description:
        'Structured multi-row braiding, waves, or occasion pinning crafted for weddings, parties, and shoots.',
      duration: '60 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Edit price in salonData.js · Excl. 18% GST',
      featured: true,
      image: '/images/toni-guy-essensuals-braided-updo.jpg',
      imageAlt: 'Multi-row braided updo hairstyling result from Google Maps listing',
      sampleImage: false,
    },
    {
      id: 'svc-head-massage',
      category: 'haircuts',
      categoryLabel: 'Haircuts & Styling',
      name: 'Relaxing Head Massage',
      description:
        'De-stressing scalp and shoulder oil massage to relieve tension and nourish hair roots.',
      duration: '30 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Edit price in salonData.js · Excl. 18% GST',
      featured: false,
      image: '/images/toni-guy-essensuals-wash-station.jpg',
      imageAlt: 'Hair wash and scalp massage area at Kompally salon',
      sampleImage: false,
    },
    {
      id: 'svc-fashion-color',
      category: 'color-treatments',
      categoryLabel: 'Color, Keratin & Botox',
      name: 'Global Hair Colour & Fashion Shades',
      description:
        'Rich dimensional colour—from glossy burgundy-mahogany tones to natural root touch-ups—finished with protective care.',
      duration: '120 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Depends on hair length · Excl. 18% GST',
      featured: true,
      image: '/images/toni-guy-essensuals-hair-color-burgundy.jpg',
      imageAlt: 'Burgundy auburn curls hair color result from Google Maps salon photos',
      sampleImage: false,
    },
    {
      id: 'svc-keratin',
      category: 'color-treatments',
      categoryLabel: 'Color, Keratin & Botox',
      name: 'Keratin Smoothing Treatment',
      description:
        'Frizz-taming keratin infusion for smooth, manageable, mirror-shine strands that hold sleekness for months.',
      duration: '150 mins',
      price: 12000,
      priceDisplay: 'From ₹12,000',
      priceNote: 'Maps review quote ₹12,000+ · Excl. 18% GST',
      featured: true,
      image: '/images/toni-guy-essensuals-keratin-result.jpg',
      imageAlt: 'Smooth straight keratin treatment result in Kompally salon chair',
      sampleImage: false,
    },
    {
      id: 'svc-hair-botox',
      category: 'color-treatments',
      categoryLabel: 'Color, Keratin & Botox',
      name: 'Hair Botox Repair Ritual',
      description:
        'Deep restorative conditioning ritual targeting dry, chemically treated, or frizzy hair for renewed softness and bounce.',
      duration: '120 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Edit price in salonData.js · Excl. 18% GST',
      featured: false,
      image: '/images/toni-guy-essensuals-hair-botox-sample.jpg',
      imageAlt: 'Sample image of glossy conditioned brown hair after repair treatment',
      sampleImage: true,
    },
    {
      id: 'svc-hair-spa',
      category: 'color-treatments',
      categoryLabel: 'Color, Keratin & Botox',
      name: 'Intensive Hair Spa',
      description:
        'Steam-assisted scalp & strand nourishment using Wella SP and L’Oréal Professionnel rituals.',
      duration: '60 mins',
      price: 5000,
      priceDisplay: 'From ₹5,000',
      priceNote: 'Maps review quote ~₹5,000 · Excl. 18% GST',
      featured: false,
      image: '/images/toni-guy-essensuals-retail-display.jpg',
      imageAlt: 'Professional Wella SP and L’Oréal Professionnel care display in Kompally salon',
      sampleImage: false,
    },
    {
      id: 'svc-bridal-makeup',
      category: 'bridal-makeup',
      categoryLabel: 'Bridal & Makeup',
      name: 'Bridal Makeup & Bridal Studio Session',
      description:
        'Complete bridal makeup, hairstyling, and pre-ceremony dressing inside our private Bridal Studio suite.',
      duration: '180 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Custom bridal quote · Excl. 18% GST',
      featured: true,
      image: '/images/toni-guy-essensuals-bridal-makeup-sample.jpg',
      imageAlt: 'Sample image of traditional Indian bridal makeup look',
      sampleImage: true,
    },
    {
      id: 'svc-occasion-makeup',
      category: 'bridal-makeup',
      categoryLabel: 'Bridal & Makeup',
      name: 'Party & Baby Shower Makeup',
      description:
        'Natural, luminous, camera-ready makeup tailored to your skin tone and outfit for baby showers, engagements, and events.',
      duration: '90 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Edit price in salonData.js · Excl. 18% GST',
      featured: false,
      image: '/images/toni-guy-essensuals-bridal-room.jpg',
      imageAlt: 'Private bridal makeup room with jaali panels at Kompally salon',
      sampleImage: false,
    },
    {
      id: 'svc-saree-draping',
      category: 'bridal-makeup',
      categoryLabel: 'Bridal & Makeup',
      name: 'Saree Draping & Hair Extensions',
      description:
        'Crisp pleating and secure saree draping paired with seamless hair extension blending for festive occasions.',
      duration: '45 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Edit price in salonData.js · Excl. 18% GST',
      featured: false,
      image: '/images/toni-guy-essensuals-bridal-room.jpg',
      imageAlt: 'Bridal dressing room at TONI&GUY Essensuals Kompally',
      sampleImage: false,
    },
    {
      id: 'svc-facial',
      category: 'skin-threading',
      categoryLabel: 'Skin, Facials & Threading',
      name: 'Customised Skin Facial',
      description:
        'Consultation-based facial treatment in our marble spa suite with steam, gentle extraction, and hydrating mask.',
      duration: '60 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Edit price in salonData.js · Excl. 18% GST',
      featured: false,
      image: '/images/toni-guy-essensuals-facial-room-marble.jpg',
      imageAlt: 'Marble and LED facial treatment suite at Kompally salon',
      sampleImage: false,
    },
    {
      id: 'svc-eyebrow-threading',
      category: 'skin-threading',
      categoryLabel: 'Skin, Facials & Threading',
      name: 'Eyebrow Threading & Shaping',
      description:
        'Clean, symmetrical brow shaping and facial threading performed with gentle precision.',
      duration: '15 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Edit price in salonData.js · Excl. 18% GST',
      featured: false,
      image: '/images/toni-guy-essensuals-eyebrow-threading-sample.jpg',
      imageAlt: 'Sample image of precision eyebrow threading technique',
      sampleImage: true,
    },
    {
      id: 'svc-waxing',
      category: 'skin-threading',
      categoryLabel: 'Skin, Facials & Threading',
      name: 'Hygienic Waxing Services',
      description:
        'Smooth full-arm, leg, or underarm waxing in dedicated private treatment rooms.',
      duration: '40 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Edit price in salonData.js · Excl. 18% GST',
      featured: false,
      image: '/images/toni-guy-essensuals-facial-room-waxing.jpg',
      imageAlt: 'Private waxing and skin treatment room at Kompally salon',
      sampleImage: false,
    },
    {
      id: 'svc-nail-extensions',
      category: 'nails',
      categoryLabel: 'Nails & Pedicure',
      name: 'Nail Extensions & Gel Polish',
      description:
        'Custom-shaped nail extensions and chip-resistant NuGel colour finishing at our botanical nail bar.',
      duration: '75 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Edit price in salonData.js · Excl. 18% GST',
      featured: true,
      image: '/images/toni-guy-essensuals-nail-extensions-sample.jpg',
      imageAlt: 'Sample image of manicured light pink gel nail extensions',
      sampleImage: true,
    },
    {
      id: 'svc-pedicure',
      category: 'nails',
      categoryLabel: 'Nails & Pedicure',
      name: 'Spa Pedicure & Rose-Petal Soak',
      description:
        'Relaxing massage-chair pedicure with warm rose-petal foot soak, exfoliation, cuticle care, and polish.',
      duration: '50 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Maps Cut + Pedicure tag ₹2.5k–3k · Excl. 18% GST',
      featured: false,
      image: '/images/toni-guy-essensuals-pedicure-zone.jpg',
      imageAlt: 'Massage pedicure chairs and foot soak tubs at Kompally salon',
      sampleImage: false,
    },
    {
      id: 'svc-manicure',
      category: 'nails',
      categoryLabel: 'Nails & Pedicure',
      name: 'Classic Manicure & Brass Bowl Soak',
      description:
        'Cuticle tidy, hand massage, and glossy NuGel shade selection from our nail colour bar.',
      duration: '35 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Edit price in salonData.js · Excl. 18% GST',
      featured: false,
      image: '/images/toni-guy-essensuals-nail-polish-bar.jpg',
      imageAlt: 'NuGel nail polish bottles on teak counter at Kompally salon',
      sampleImage: false,
    },
    {
      id: 'svc-mens-cut-beard',
      category: 'mens-grooming',
      categoryLabel: "Men's Grooming",
      name: "Men's Haircut & Beard Setting",
      description:
        'Sharp scissor or clipper haircut paired with detailed beard trimming, cheek-line shaping, and finish styling.',
      duration: '45 mins',
      price: 1000,
      priceDisplay: 'From ₹1,000',
      priceNote: 'Maps haircut hint ₹1,000–₹1,500 · Excl. 18% GST',
      featured: false,
      image: '/images/toni-guy-essensuals-mens-grooming-sample.jpg',
      imageAlt: 'Sample image of barber trimming a beard in a salon chair',
      sampleImage: true,
    },
    {
      id: 'svc-mens-facial',
      category: 'mens-grooming',
      categoryLabel: "Men's Grooming",
      name: "Men's Deep-Cleanse Facial",
      description:
        'De-tan and pore-refining facial paired with calming steam in a private treatment room.',
      duration: '50 mins',
      price: null,
      priceDisplay: 'Upon Consultation',
      priceNote: 'Edit price in salonData.js · Excl. 18% GST',
      featured: false,
      image: '/images/toni-guy-essensuals-facial-room-marble.jpg',
      imageAlt: 'Private facial room at TONI&GUY Essensuals Kompally',
      sampleImage: false,
    },
  ],

  // Grounded only in real signage ("BRIDAL STUDIO - HAIR | BEAUTY | MAKEUP | BRIDAL | EXTENSIONS -") and Maps reviews
  packages: [
    {
      id: 'pkg-bridal-studio',
      tag: 'Bridal Studio',
      title: 'Bridal Hair, Makeup & Draping Suite',
      description:
        'Private suite session covering bridal makeup, occasion hairstyling or extensions, and traditional saree draping.',
      duration: '240 mins',
      includes: [
        'Private Bridal Studio suite access',
        'Bridal makeup & precision hairstyling',
        'Saree draping & pinning',
        'Pre-event skin & brow prep consultation',
      ],
      priceDisplay: 'Custom Quote',
      priceNote: 'Consultation-based · Update in salonData.js',
    },
    {
      id: 'pkg-occasion-glow',
      tag: 'Celebration & Baby Shower',
      title: 'Occasion Makeup & Hair Finish',
      description:
        'Designed for baby showers, sangeet evenings, and family celebrations with natural, long-wear makeup and blowout or braid.',
      duration: '120 mins',
      includes: [
        'Event or baby shower makeup',
        'Blowout waves or braided updo',
        'Optional saree draping add-on',
      ],
      priceDisplay: 'Custom Quote',
      priceNote: 'Consultation-based · Update in salonData.js',
    },
    {
      id: 'pkg-grooming-refresh',
      tag: 'Unisex Refresh',
      title: 'Haircut, Beard / Brow & Spa Duo',
      description:
        'Combine a precision haircut with eyebrow threading or beard setting plus a manicure/pedicure or skin facial.',
      duration: '90 mins',
      includes: [
        'Consultation-first haircut',
        'Beard setting or eyebrow threading',
        'Choice of pedicure or facial add-on',
      ],
      priceDisplay: 'From ₹2,500',
      priceNote: 'Maps Cut + Pedicure tag ₹2,500–3,000 · Excl. 18% GST',
    },
  ],

  // 100% authentic Google Maps photos of salon spaces and real client results
  gallery: [
    {
      id: 'gal-1',
      category: 'Hair Colour & Waves',
      title: 'Burgundy-Auburn Dimensional Curls',
      image: '/images/toni-guy-essensuals-hair-color-burgundy.jpg',
      alt: 'Client hair color result showing glossy burgundy curls in the Kompally salon',
      sampleImage: false,
      colSpan: 6,
    },
    {
      id: 'gal-2',
      category: 'Keratin Smoothing',
      title: 'Sleek Keratin Treatment Finish',
      image: '/images/toni-guy-essensuals-keratin-result.jpg',
      alt: 'Keratin treatment smooth hair result photographed in the salon chair',
      sampleImage: false,
      colSpan: 6,
    },
    {
      id: 'gal-3',
      category: 'Occasion Styling',
      title: 'Multi-Row Braided Updo',
      image: '/images/toni-guy-essensuals-braided-updo.jpg',
      alt: 'Intricate braided updo hairstyling result from Google Maps',
      sampleImage: false,
      colSpan: 4,
    },
    {
      id: 'gal-4',
      category: 'Reception & Lounge',
      title: 'Teak LED Reception & Floor',
      image: '/images/toni-guy-essensuals-reception.jpg',
      alt: 'Reception counter with teak wood backdrop and diagonal LED lighting',
      sampleImage: false,
      colSpan: 4,
    },
    {
      id: 'gal-5',
      category: 'Nail Colour Bar',
      title: 'NuGel Shade Collection & Greenery',
      image: '/images/toni-guy-essensuals-nail-polish-bar.jpg',
      alt: 'Nail polish bottles lined on teak counter against botanical foliage wall',
      sampleImage: false,
      colSpan: 4,
    },
  ],

  // Real stylists & specialists named by verified customers in Google Maps reviews.
  // Neutral monograms used per guideline (no stock photos of people used as salon staff).
  teamNote:
    'Specialists named below are directly praised in Google Maps guest reviews. Neutral monograms are displayed until real staff portraits are added in src/data/salonData.js.',
  team: [
    {
      id: 'stylist-kamal',
      name: 'Kamal',
      initials: 'KM',
      role: 'Master Hairdresser',
      specialty: 'Haircuts, styling, men’s facial & beard setting',
      reviewHighlight: 'Praised across 5–6 year loyal client reviews',
    },
    {
      id: 'stylist-bhagya',
      name: 'Bhagya',
      initials: 'BH',
      role: 'Beauty & Bridal Artist',
      specialty: 'Facials, eyebrow threading, baby shower & bridal makeup',
      reviewHighlight: 'Appreciated for attentive skincare guidance',
    },
    {
      id: 'stylist-praveen',
      name: 'Praveen',
      initials: 'PR',
      role: 'Hair Treatment Specialist',
      specialty: 'Hair Botox, smoothing care & precision cuts',
      reviewHighlight: 'Praised for attentive Botox results',
    },
    {
      id: 'stylist-zuber',
      name: 'Zuber',
      initials: 'ZB',
      role: 'Hair Stylist & Advisor',
      specialty: 'Tailored haircuts, colour & haircare education',
      reviewHighlight: 'Noted for detailed maintenance advice',
    },
    {
      id: 'stylist-ishan',
      name: 'Ishan Sharma',
      initials: 'IS',
      role: 'Hair Stylist',
      specialty: 'Courteous, tailored precision haircuts',
      reviewHighlight: 'Mentioned for professional cut results',
    },
    {
      id: 'stylist-supriya',
      name: 'Supriya',
      initials: 'SP',
      role: 'Spa & Pedicure Specialist',
      specialty: 'Spa pedicure, manicure & relaxing care',
      reviewHighlight: 'Praised for soothing pedicure sessions',
    },
    {
      id: 'stylist-som',
      name: 'Som',
      initials: 'SM',
      role: 'Nail Technician',
      specialty: 'Nail extensions & gel finishing',
      reviewHighlight: 'Praised for first-time nail extensions',
    },
    {
      id: 'stylist-salim',
      name: 'Salim',
      initials: 'SL',
      role: 'Keratin Specialist',
      specialty: 'Keratin smoothing & hairstyling',
      reviewHighlight: 'Appreciated for patient keratin service',
    },
  ],

  timeSlots: [
    '08:30 AM',
    '10:00 AM',
    '11:00 AM',
    '12:30 PM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM',
    '06:30 PM',
    '07:45 PM',
  ],

  // 100% real Google Maps photos for the Instagram / Studio Feed strip
  instagramHighlights: [
    {
      id: 'ig-1',
      image: '/images/toni-guy-essensuals-hair-color-burgundy.jpg',
      alt: 'Burgundy curls colour finish at Kompally studio',
      caption: 'Dimensional burgundy curls',
    },
    {
      id: 'ig-2',
      image: '/images/toni-guy-essensuals-entrance-door.jpg',
      alt: 'Entrance glass doors at TONI&GUY Essensuals Kompally',
      caption: 'Step into Buchammas Plaza',
    },
    {
      id: 'ig-3',
      image: '/images/toni-guy-essensuals-keratin-result.jpg',
      alt: 'Keratin smooth hair in styling chair',
      caption: 'Mirror-smooth keratin finish',
    },
    {
      id: 'ig-4',
      image: '/images/toni-guy-essensuals-nail-mirror.jpg',
      alt: 'Pedicure and nail bar mirror wall',
      caption: 'Botanical nail & pedicure lounge',
    },
    {
      id: 'ig-5',
      image: '/images/toni-guy-essensuals-facial-room-marble.jpg',
      alt: 'Marble LED facial suite',
      caption: 'Private marble facial suite',
    },
  ],

  // Verbatim customer reviews collected directly from Google Maps listing
  reviews: [
    {
      id: 'rev-1',
      author: 'prasanna reddy',
      rating: 5,
      date: '2 months ago',
      serviceTag: 'Facials · Eyebrow Threading · Makeup',
      text: 'I’ve had such a wonderful experience at this salon, especially with Bhagya. She is absolutely amazing at what she does! I completely trust her recommendations when it comes to facials and eyebrow threading because she genuinely takes the time to understand her clients’ concerns and suggests what is best for them.',
    },
    {
      id: 'rev-2',
      author: 'Sneha deepthi',
      rating: 5,
      date: 'a month ago',
      serviceTag: 'Hair Styling · Kamal',
      text: 'I’ve been getting my hair styled by Kamal at Toni & Guy for the past 5–6 years, and he’s always been great. He understands exactly what I want and gets it right every time. Really happy with his service and would definitely recommend him!',
    },
    {
      id: 'rev-3',
      author: 'Harika Durgi',
      rating: 5,
      date: 'a month ago',
      serviceTag: 'Haircut · ₹1,000–1,500',
      text: 'Zuber has given an amazing hair cut, he has given the best tips and educated me in all the ways possible to keep my hair well maintained and in better condition and also suggested me good hair colour and shampoos as well.',
    },
    {
      id: 'rev-4',
      author: 'koti nath',
      rating: 5,
      date: 'a month ago',
      serviceTag: 'Facial & Beard Setting · Kamal',
      text: 'It was great experience having facial and beard setting in TONI&GUY. A big thanks to Mr.Kamal who treated me very well and gave me a proper respond, iam fully satisfied with his work (facial and beard setting).',
    },
    {
      id: 'rev-5',
      author: 'Keerthi Bandaru',
      rating: 5,
      date: '3 months ago',
      serviceTag: 'Baby Shower Makeup · Bhagya',
      text: 'Absolutely loved my baby shower makeup! It was elegant, natural and exactly what I wanted. Thank you for making me feel so beautiful Bhagya.',
    },
    {
      id: 'rev-6',
      author: 'Tania',
      rating: 5,
      date: '6 months ago',
      serviceTag: 'Nail Extensions · Hair · Salon Care',
      text: 'An amazing experience for the first time of doing nail extension..It was fabulous, I would say..All thanks to Som! Secondly, as always the master hairdresser, Mr.Kamal and a special thanks to Akshaya, who was highly efficient in providing the other services.',
    },
    {
      id: 'rev-7',
      author: 'Afsha',
      rating: 5,
      date: '3 months ago',
      serviceTag: 'Hair Botox · Praveen',
      text: 'Had an amazing Botox treatment at the salon! Praveen did an excellent job—very professional, friendly, and attentive throughout the service. I’m really happy with the results and the overall experience.',
    },
    {
      id: 'rev-8',
      author: 'Jwala Basani',
      rating: 5,
      date: 'a month ago',
      serviceTag: 'Haircut & Pedicure · ₹2,500–3,000',
      text: 'Thanks to Supriya for the pedicure and Ishan Sharma for the hair cut. The staff was very courteous and professional. The ambiance was good. I am very happy with the result.',
    },
  ],

  faqs: [
    {
      question: 'Are prices in the salon catalogue inclusive of GST?',
      answer:
        'Per customer notes on our Google Maps listing, catalogue service prices exclude 18% GST. We encourage confirming your final service quote—including GST and any length-based treatment pricing—with your stylist during consultation before starting.',
    },
    {
      question: 'Do you cater to both women and men, as well as kids?',
      answer:
        'Yes. TONI&GUY Essensuals Kompally is a unisex salon offering women’s and men’s haircuts, beard setting, facials, hair treatments, nails, and bridal studio services, and is listed as good for kids on Google Maps.',
    },
    {
      question: 'Are appointments required or can I walk in?',
      answer:
        'Appointments are recommended—especially on weekends or when requesting a specific stylist like Kamal, Bhagya, Praveen, Zuber, or Som—though walk-in guests are welcomed whenever chairs are free between 8:00 AM and 9:00 PM.',
    },
    {
      question: 'What payment methods are accepted at the Kompally studio?',
      answer:
        'The salon accepts credit cards, debit cards, and NFC/UPI mobile payments (including PhonePe). Note that the online payment step on this website is a static demo only and does not charge real money.',
    },
    {
      question: 'Do you have private rooms for bridal makeup, facials, and waxing?',
      answer:
        'Yes. Our studio includes dedicated enclosed suites for bridal dressing, makeup, facials, and waxing, separate from the main unisex styling floor.',
    },
  ],

  ownerPortal: {
    demoCredentials: {
      username: 'owner@kompally',
      password: 'demo-salon-2026',
    },
  },

  // Sample bookings for the Owner Dashboard demo
  sampleBookings: [
    {
      id: 'TGK-10421',
      customerName: 'Meghana Reddy',
      customerPhone: '+91 98490 11223',
      customerEmail: 'meghana.demo@example.com',
      date: todayIso,
      timeSlot: '11:00 AM',
      stylistId: 'stylist-kamal',
      stylistName: 'Kamal',
      services: [{ id: 'svc-haircut', name: 'Precision Haircut & Consultation', price: 1000, priceDisplay: 'From ₹1,000' }],
      subtotal: 1000,
      gstAmount: 180,
      totalEstimate: 1180,
      hasConsultationItems: false,
      paymentMethod: 'Demo Online Payment (UPI / Card)',
      paymentStatus: 'Paid Online (Demo Only)',
      status: 'Confirmed',
      notes: 'Long layers consultation',
    },
    {
      id: 'TGK-10422',
      customerName: 'Karthik Varma',
      customerPhone: '+91 98661 44556',
      customerEmail: '',
      date: todayIso,
      timeSlot: '02:00 PM',
      stylistId: 'stylist-zuber',
      stylistName: 'Zuber',
      services: [{ id: 'svc-mens-cut-beard', name: "Men's Haircut & Beard Setting", price: 1000, priceDisplay: 'From ₹1,000' }],
      subtotal: 1000,
      gstAmount: 180,
      totalEstimate: 1180,
      hasConsultationItems: false,
      paymentMethod: 'Pay at Salon',
      paymentStatus: 'Due at Salon (Demo)',
      status: 'Pending',
      notes: 'Taper fade + beard trim',
    },
    {
      id: 'TGK-10423',
      customerName: 'Divya Nair',
      customerPhone: '+91 99123 77889',
      customerEmail: 'divya.demo@example.com',
      date: todayIso,
      timeSlot: '05:00 PM',
      stylistId: 'stylist-salim',
      stylistName: 'Salim',
      services: [{ id: 'svc-keratin', name: 'Keratin Smoothing Treatment', price: 12000, priceDisplay: 'From ₹12,000' }],
      subtotal: 12000,
      gstAmount: 2160,
      totalEstimate: 14160,
      hasConsultationItems: false,
      paymentMethod: 'Demo Online Payment (UPI / Card)',
      paymentStatus: 'Paid Online (Demo Only)',
      status: 'Completed',
      notes: 'Shoulder-length smoothing',
    },
  ],
};

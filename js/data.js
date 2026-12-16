// Elight Jewellers — Data & Persistence Layer
// Ready for backend / Supabase migration by swapping loadState() and saveState()

export const STORAGE_PREFIX = 'el_v2_';

export const DEFAULT_CATEGORIES = [
  { id: 'Bridal Sets', label: 'Bridal Sets', image: 'images/prod-bridal-necklace.webp' },
  { id: 'Mangalsutra', label: 'Mangalsutra', image: 'images/prod-mangalsutra.webp' },
  { id: 'Kadas & Bangles', label: 'Kadas & Bangles', image: 'images/prod-kada.webp' },
  { id: 'Necklaces', label: 'Necklaces', image: 'images/banner-1.webp' },
  { id: 'Earrings', label: 'Earrings', image: 'images/prod-jhumka.webp' },
  { id: 'Anklets', label: 'Anklets', image: 'images/prod-anklet.webp' },
  { id: 'Gift Sets', label: 'Gift Sets', image: 'images/prod-giftset.webp' }
];

export const DEFAULT_BANNERS = [
  {
    id: 'b1',
    kicker: 'Bridal Heritage 2026',
    title: 'Royal Kundan & Pearl Sets',
    subtitle: 'Handcrafted bridal chokers, statement jhumkas, and ceremonial sets sculpted for unforgettable wedding moments.',
    ctaText: 'Explore Bridal',
    targetCategory: 'Bridal Sets',
    image: 'images/banner-1.webp',
    active: true
  },
  {
    id: 'b2',
    kicker: 'Sacred Everyday Elegance',
    title: 'Mangalsutras & Gold Kadas',
    subtitle: 'Featherlight daily-wear mangalsutras and filigree kadas finished with waterproof, anti-tarnish lustre.',
    ctaText: 'Shop Mangalsutra',
    targetCategory: 'Mangalsutra',
    image: 'images/banner-2.webp',
    active: true
  },
  {
    id: 'b3',
    kicker: 'Auspicious Gifting',
    title: 'Curated Festive Hampers',
    subtitle: 'Velvet keepsake boxes paired with heritage bangles, chandbalis, and timeless gift sets ready for celebrations.',
    ctaText: 'View Gift Sets',
    targetCategory: 'Gift Sets',
    image: 'images/banner-3.webp',
    active: true
  }
];

export const DEFAULT_PRODUCTS = [
  {
    id: 101,
    sku: 'EL-BR-001',
    name: 'Noor Kundan Bridal Choker',
    category: 'Bridal Sets',
    price: 2499,
    mrp: 3299,
    weight: 68,
    stock: 8,
    tag: 'Bridal Pick',
    image: 'images/prod-bridal-necklace.webp',
    description: 'Uncut Kundan stones hand-set in 22k gold-toned alloy with cascading freshwater pearl drops and matching maang tikka.'
  },
  {
    id: 102,
    sku: 'EL-MG-002',
    name: 'Aanya Daily Mangalsutra',
    category: 'Mangalsutra',
    price: 899,
    mrp: 1199,
    weight: 14,
    stock: 15,
    tag: 'Bestseller',
    image: 'images/prod-mangalsutra.webp',
    description: 'Delicate single-strand black beads paired with a diamond-cut floral gold pendant. Skin-safe and tarnish-resistant for daily wear.'
  },
  {
    id: 103,
    sku: 'EL-KD-003',
    name: 'Rajwadi Filigree Kada Pair',
    category: 'Kadas & Bangles',
    price: 1299,
    mrp: 1699,
    weight: 42,
    stock: 12,
    tag: 'Bestseller',
    image: 'images/prod-kada.webp',
    description: 'Pair of artisan-carved hinged kadas accented with fine pearl edging and antique heritage polish.'
  },
  {
    id: 104,
    sku: 'EL-ER-004',
    name: 'Meera Pearl Jhumka',
    category: 'Earrings',
    price: 749,
    mrp: 999,
    weight: 22,
    stock: 18,
    tag: 'Trending',
    image: 'images/prod-jhumka.webp',
    description: 'Classic dome-shaped antique gold jhumkas crowned with ruby-hued Kundan stones and micro pearl ghungroos.'
  },
  {
    id: 105,
    sku: 'EL-BG-005',
    name: 'Suhagan Bridal Bangle Stack',
    category: 'Kadas & Bangles',
    price: 1599,
    mrp: 2199,
    weight: 56,
    stock: 6,
    tag: 'Limited',
    image: 'images/prod-bangles.webp',
    description: 'Set of 6 coordinated gold-toned bridal bangles studded with mirror-cut Kundan crystals for weddings and pujas.'
  },
  {
    id: 106,
    sku: 'EL-AK-006',
    name: 'Payal Ghungroo Anklets',
    category: 'Anklets',
    price: 649,
    mrp: 899,
    weight: 28,
    stock: 14,
    tag: '',
    image: 'images/prod-anklet.webp',
    description: 'Flexible woven-chain gold-toned anklets finished with soft-chiming ghungroo bells and secure S-hook clasp.'
  },
  {
    id: 107,
    sku: 'EL-GS-007',
    name: 'Shagun Velvet Gift Hamper',
    category: 'Gift Sets',
    price: 1899,
    mrp: 2499,
    weight: 85,
    stock: 9,
    tag: 'Gift Ready',
    image: 'images/prod-giftset.webp',
    description: 'Signature espresso velvet keepsake box containing a coordinated festive necklace, jhumka earrings, and adjustable ring.'
  },
  {
    id: 108,
    sku: 'EL-ER-008',
    name: 'Zoya Heritage Chandbali',
    category: 'Earrings',
    price: 949,
    mrp: 1299,
    weight: 26,
    stock: 3,
    tag: 'Low Stock',
    image: 'images/banner-3.webp',
    description: 'Crescent-moon festive chandbalis detailed with antique goldwork and delicate pearl clusters.'
  },
  {
    id: 109,
    sku: 'EL-MG-009',
    name: 'Vaidika Vati Mangalsutra',
    category: 'Mangalsutra',
    price: 1099,
    mrp: 1450,
    weight: 18,
    stock: 11,
    tag: '',
    image: 'images/banner-2.webp',
    description: 'Traditional twin-vati inspired modern mangalsutra crafted for effortless elegance from office to evening celebrations.'
  },
  {
    id: 110,
    sku: 'EL-NK-010',
    name: 'Maharani Kundan Haar Set',
    category: 'Necklaces',
    price: 2999,
    mrp: 3999,
    weight: 78,
    stock: 4,
    tag: 'Bridal Pick',
    image: 'images/banner-1.webp',
    description: 'Statement ceremonial haar layered with hand-polished Kundan motifs and matched jhumkas for bridal trousseau.'
  }
];

export const DEFAULT_ORDERS = [
  {
    id: 1002,
    date: '2026-12-13 18:40',
    name: 'Ananya Sharma',
    phone: '9829011223',
    address: '42 Johari Bazaar Road, Jaipur, Rajasthan - 302003',
    pay: 'UPI',
    status: 'Packed',
    items: [
      { id: 101, name: 'Noor Kundan Bridal Choker', price: 2499, qty: 1 },
      { id: 104, name: 'Meera Pearl Jhumka', price: 749, qty: 1 }
    ],
    total: 3248
  },
  {
    id: 1001,
    date: '2026-12-12 11:15',
    name: 'Priya Deshmukh',
    phone: '9765432109',
    address: '14 Kothrud Hill View, Pune, Maharashtra - 411038',
    pay: 'Card or net banking',
    status: 'Pending',
    items: [
      { id: 102, name: 'Aanya Daily Mangalsutra', price: 899, qty: 2 },
      { id: 103, name: 'Rajwadi Filigree Kada Pair', price: 1299, qty: 1 }
    ],
    total: 3097
  }
];

export const DEFAULT_SETTINGS = {
  brandName: 'Elight Jewellers',
  announcement: 'Festive Bridal Offer: Flat 25% off on Bridal & Gift Sets • Free Pan-India Delivery in 4–5 Days',
  heroTransitionMs: 500,
  heroIntervalMs: 3500,
  heroAutoplay: true,
  aboutTitle: 'Crafted for Timeless Indian Grace',
  aboutLead: 'From sacred daily mangalsutras to heirloom-inspired bridal Kundan sets, Elight Jewellers brings heritage artistry with modern anti-tarnish durability.',
  aboutStory: 'Every piece is thoughtfully hand-finished to stay radiant through monsoon humidity, haldi-mehendi celebrations, and everyday rituals — without irritation or fading.',
  phone: '9351471259',
  email: 'malinaresh6266@gmail.com',
  hours: 'Monday to Saturday, 10:00 AM – 8:00 PM IST',
  whatsappNumber: '919351471259',
  adminPin: '1234'
};

export const REVIEWS = [
  {
    name: 'Ritika Agrawal, Jaipur',
    badge: 'Verified Bridal Buyer',
    image: 'images/prod-bridal-necklace.webp',
    quote: 'Wore the Noor Kundan Choker for my sangeet and everyone thought it was real 22k gold. Super comfortable and lightweight.'
  },
  {
    name: 'Sneha Kulkarni, Pune',
    badge: 'Verified Buyer',
    image: 'images/prod-mangalsutra.webp',
    quote: 'I have worn the Aanya Mangalsutra every single day for four months, including showers, and the gold finish looks brand new.'
  },
  {
    name: 'Kavita Mehta, Ahmedabad',
    badge: 'Verified Gift Buyer',
    image: 'images/prod-giftset.webp',
    quote: 'Ordered two Shagun Gift Hampers for my sister’s wedding favours. The velvet box packaging felt truly luxurious.'
  }
];

export const FAQS = [
  {
    q: 'How long does delivery take across India?',
    a: 'All orders are dispatched within 24 hours from our studio and arrive in 4–5 business days with insured tracking.'
  },
  {
    q: 'Are your bridal & daily pieces anti-tarnish and skin-safe?',
    a: 'Yes. Our pieces use hypoallergenic, nickel-free base metals with multi-layer micro-gold plating protected by an anti-tarnish seal.'
  },
  {
    q: 'What does the 6-month warranty cover?',
    a: 'We cover colour fading and clasp/stone manufacturing defects for 6 months from your delivery date.'
  },
  {
    q: 'What payment methods and return policies apply?',
    a: 'We accept UPI, Credit/Debit Cards, Net Banking, and Bank Transfer. Due to hygiene and bridal purity standards, returns are accepted only for transit damage reported within 24 hours with an unboxing video.'
  }
];

export function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    if (raw === null) return structuredClone(fallback);
    return JSON.parse(raw);
  } catch {
    return structuredClone(fallback);
  }
}

export function saveState(key, value) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

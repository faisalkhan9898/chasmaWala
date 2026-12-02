const products = [
  // 1. Sunglasses - Luxury Aviator
  {
    title: 'The Riviera Aviator Gold Edition',
    brand: 'ChashmaWala Signature',
    sku: 'CW-RA-001',
    description: 'A timeless silhouette elevated with aerospace-grade Japanese titanium and hand-polished 18k gold galvanic plating. Designed for effortless grandeur with Zeiss ultra-clear polarized lenses that cut 99.9% of reflected glare while preserving true color fidelity.',
    shortDescription: 'Aerospace Japanese titanium frame with 18k gold electroplating & polarized Zeiss lenses.',
    category: 'sunglasses',
    gender: 'unisex',
    frameShape: 'aviator',
    frameMaterial: 'titanium',
    frameType: 'full_rim',
    frameDimensions: { lensWidth: 58, bridgeWidth: 14, templeLength: 145, frameWidth: 142, lensHeight: 50 },
    weight: '18 grams',
    colors: [
      {
        name: 'Monaco Gold & Bottle Green',
        hex: '#D4AF37',
        images: [
          'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      },
      {
        name: 'Midnight Black & Slate Gray',
        hex: '#1A1A1A',
        images: [
          'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=800&auto=format&fit=crop&q=80'
    ],
    basePrice: 4499,
    originalPrice: 7999,
    discountPercent: 44,
    stock: 35,
    badge: 'Bestseller',
    features: ['100% UV400 Protection', 'Japanese Titanium Frame', 'Anti-Reflective Back Coating', 'Hydrophobic & Oleophobic'],
    ratings: { average: 4.9, count: 68 },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: true
  },

  // 2. Eyeglasses - Havana Acetate Wayfarer
  {
    title: 'Milano Artisan Acetate Optical',
    brand: 'ChashmaWala Atelier',
    sku: 'CW-MAO-002',
    description: 'Chiseled from cured 8mm Mazzucchelli Italian bio-acetate, the Milano frame captures mid-century intellectual sophistication with custom wire-core temples engraved with delicate filigree. Handcrafted in 38 meticulous steps over 6 weeks.',
    shortDescription: 'Cured Italian bio-acetate with custom filigree wire core and keyhole bridge.',
    category: 'eyeglasses',
    gender: 'men',
    frameShape: 'wayfarer',
    frameMaterial: 'italian_acetate',
    frameType: 'full_rim',
    frameDimensions: { lensWidth: 50, bridgeWidth: 20, templeLength: 145, frameWidth: 139, lensHeight: 42 },
    weight: '24 grams',
    colors: [
      {
        name: 'Vintage Havana Tortoise',
        hex: '#5C381E',
        images: [
          'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      },
      {
        name: 'Onyx Noir Polished',
        hex: '#111111',
        images: [
          'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&auto=format&fit=crop&q=80'
    ],
    basePrice: 3299,
    originalPrice: 5499,
    discountPercent: 40,
    stock: 42,
    badge: 'Trending',
    features: ['Mazzucchelli 1849 Acetate', '5-Barrel German Rivet Hinges', 'Hypoallergenic Nose Pads', 'Prescription Ready'],
    ratings: { average: 4.8, count: 54 },
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    isTrending: true
  },

  // 3. Sunglasses - Audrey Cat-Eye Glamour
  {
    title: 'The Soraya Cat-Eye Silhouette',
    brand: 'Vogue Eyewear',
    sku: 'CW-SCS-003',
    description: 'Sculptural drama meets feminine allure. Inspired by high Riviera fashion, the Soraya features elevated upswept brow architecture with bevel-cut edges that catch light naturally from every viewpoint.',
    shortDescription: 'Elevated upswept brow architecture with beveled high-luster edge finishing.',
    category: 'sunglasses',
    gender: 'women',
    frameShape: 'cat_eye',
    frameMaterial: 'italian_acetate',
    frameType: 'full_rim',
    frameDimensions: { lensWidth: 53, bridgeWidth: 17, templeLength: 140, frameWidth: 136, lensHeight: 43 },
    weight: '26 grams',
    colors: [
      {
        name: 'Espresso Leopard Print',
        hex: '#3E2723',
        images: [
          'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      },
      {
        name: 'Blush Crystal Champagne',
        hex: '#E8D3C3',
        images: [
          'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=800&auto=format&fit=crop&q=80'
    ],
    basePrice: 3899,
    originalPrice: 6299,
    discountPercent: 38,
    stock: 28,
    badge: 'New Arrival',
    features: ['Gradient UV400 CR-39 Lenses', 'Flattering High Brow Line', 'Sculpted Temple Tips', 'Scratch-Resistant Shield'],
    ratings: { average: 4.9, count: 41 },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: true,
    isTrending: false
  },

  // 4. Computer Glasses - Blue Block Minimalist Round
  {
    title: 'Kobenhavn Ultralight BlueBlocker',
    brand: 'ChashmaWala Studio',
    sku: 'CW-KUB-004',
    description: 'Engineered specifically for developers, designers, and screen-bound visionaries. Filters 45% of high-energy 415-455nm blue light and 100% UV, preventing digital eye strain, retinal fatigue, and sleep disruption.',
    shortDescription: 'Zero-power German BluShield optical lenses in an featherweight 12g frame.',
    category: 'computer_glasses',
    gender: 'unisex',
    frameShape: 'round',
    frameMaterial: 'stainless_steel',
    frameType: 'full_rim',
    frameDimensions: { lensWidth: 49, bridgeWidth: 19, templeLength: 142, frameWidth: 132, lensHeight: 46 },
    weight: '12 grams',
    colors: [
      {
        name: 'Matte Rose Gold',
        hex: '#B76E79',
        images: [
          'https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      },
      {
        name: 'Brushed Gunmetal',
        hex: '#4A4A4A',
        images: [
          'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&auto=format&fit=crop&q=80'
    ],
    basePrice: 1999,
    originalPrice: 3499,
    discountPercent: 43,
    stock: 80,
    badge: 'Blue Cut',
    features: ['Certified Blue Light Filter', 'Ultra-Lightweight 12g', 'Anti-Glare Multi-Coating', 'Zero Distortion Lens'],
    ratings: { average: 4.9, count: 112 },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: true
  },

  // 5. Eyeglasses - Architectural Browline
  {
    title: 'The Oxford Clubmaster Browline',
    brand: 'Ray-Ban',
    sku: 'CW-OCB-005',
    description: 'The defining choice of intellectuals and cultural icons since 1954. High-grade polished acetate browline coupled with precision stainless steel rim wire and custom silicone air-cushion nose pads.',
    shortDescription: 'Classic intellectual browline with vintage acetate crest and micro-engraved gold wire.',
    category: 'eyeglasses',
    gender: 'men',
    frameShape: 'browline',
    frameMaterial: 'mixed_metal',
    frameType: 'half_rim',
    frameDimensions: { lensWidth: 51, bridgeWidth: 21, templeLength: 145, frameWidth: 140, lensHeight: 41 },
    weight: '23 grams',
    colors: [
      {
        name: 'Ebony & Polished Gold',
        hex: '#1C1C1C',
        images: [
          'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80'
    ],
    basePrice: 5199,
    originalPrice: 8990,
    discountPercent: 42,
    stock: 22,
    badge: 'Bestseller',
    features: ['Authentic Ray-Ban Etched Lens', 'Adjustable Air-Cushion Pads', 'Double Bridge Reinforcement'],
    ratings: { average: 4.8, count: 94 },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: false
  },

  // 6. Sunglasses - Hexagonal Geometric
  {
    title: 'Neo-Tokyo Hexagonal Titanium',
    brand: 'ChashmaWala Signature',
    sku: 'CW-NTH-006',
    description: 'Subverting the traditional round frame with sharp geometric hexagonal contouring. Crafted for the avant-garde individual who views eyewear as a signature piece of wearable sculpture.',
    shortDescription: 'Angular hexagonal contouring in ion-plated satin titanium with gradient amber lenses.',
    category: 'sunglasses',
    gender: 'unisex',
    frameShape: 'hexagonal',
    frameMaterial: 'titanium',
    frameType: 'full_rim',
    frameDimensions: { lensWidth: 51, bridgeWidth: 20, templeLength: 145, frameWidth: 135, lensHeight: 45 },
    weight: '16 grams',
    colors: [
      {
        name: 'Antique Gold & Amber Glass',
        hex: '#C5A880',
        images: [
          'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      },
      {
        name: 'Silver Mist & Smoke Mirror',
        hex: '#C0C0C0',
        images: [
          'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=800&auto=format&fit=crop&q=80'
    ],
    basePrice: 3699,
    originalPrice: 5999,
    discountPercent: 38,
    stock: 19,
    badge: 'Trending',
    features: ['Diamond-Cut Geometric Angles', 'Flash Mirror Coating', 'Ultra-Durable Flex Hinges'],
    ratings: { average: 4.7, count: 35 },
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    isTrending: true
  },

  // 7. Kids Eyewear - Flexible TR90 Unbreakable
  {
    title: 'Junior Explorer FlexShield',
    brand: 'ChashmaWala Kids',
    sku: 'CW-JEF-007',
    description: 'Engineered specifically for active children. Built with Swiss TR90 memory polymer that bends 180 degrees without snapping. Features soft medical-grade silicone ear hooks to prevent slipping during playtime.',
    shortDescription: 'Flexible Swiss TR90 bendable frame with zero-pinch silicone temple grips.',
    category: 'kids_eyewear',
    gender: 'kids',
    frameShape: 'rectangle',
    frameMaterial: 'tr90',
    frameType: 'full_rim',
    frameDimensions: { lensWidth: 44, bridgeWidth: 15, templeLength: 125, frameWidth: 120, lensHeight: 33 },
    weight: '11 grams',
    colors: [
      {
        name: 'Electric Cobalt & Cyan',
        hex: '#1E3A8A',
        images: [
          'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      },
      {
        name: 'Berry Purple & Coral',
        hex: '#7C3AED',
        images: [
          'https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&auto=format&fit=crop&q=80'
    ],
    basePrice: 1499,
    originalPrice: 2499,
    discountPercent: 40,
    stock: 50,
    badge: 'Bestseller',
    features: ['180-Degree Bendable TR90', 'BPA-Free Hypoallergenic Silicone', 'Impact-Resistant Polycarbonate Lens'],
    ratings: { average: 4.9, count: 87 },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: false
  },

  // 8. Eyeglasses - Minimalist Rimless Titanium
  {
    title: 'Aura Zero-Weight Rimless Optical',
    brand: 'ChashmaWala Studio',
    sku: 'CW-AZR-008',
    description: 'Virtually weightless at just 9 grams. Pure beta-titanium drill-mount temple architecture provides an uninterrupted field of vision for executives and purists who appreciate understated luxury.',
    shortDescription: 'Drill-mount 9g pure beta-titanium rimless frame with ergonomic bridge.',
    category: 'eyeglasses',
    gender: 'unisex',
    frameShape: 'rectangle',
    frameMaterial: 'titanium',
    frameType: 'rimless',
    frameDimensions: { lensWidth: 53, bridgeWidth: 18, templeLength: 140, frameWidth: 135, lensHeight: 35 },
    weight: '9 grams',
    colors: [
      {
        name: 'Platinum Silver',
        hex: '#E5E7EB',
        images: [
          'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      },
      {
        name: 'Imperial Gold',
        hex: '#D4AF37',
        images: [
          'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80'
    ],
    basePrice: 4999,
    originalPrice: 8499,
    discountPercent: 41,
    stock: 15,
    badge: 'Limited Edition',
    features: ['Ultra-Light 9 Grams', 'Japanese Beta-Titanium', 'Custom Lens Shapes', 'Zero-Stress Hingeless Temples'],
    ratings: { average: 4.8, count: 29 },
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    isTrending: false
  },

  // 9. Sunglasses - Oversized 70s Heritage
  {
    title: 'The Saint-Tropez Oversized Square',
    brand: 'Gucci Inspired',
    sku: 'CW-STOS-009',
    description: 'Channeling the sun-drenched glamour of the French Riviera in 1972. Bold bevel-edged acetate proportions with hand-inlaid golden monogram accents at the temples and warm gradient sepia lenses.',
    shortDescription: 'Bold 70s Riviera statement frame with gradient lenses and gold temple accents.',
    category: 'sunglasses',
    gender: 'women',
    frameShape: 'geometric',
    frameMaterial: 'italian_acetate',
    frameType: 'full_rim',
    frameDimensions: { lensWidth: 55, bridgeWidth: 19, templeLength: 142, frameWidth: 146, lensHeight: 52 },
    weight: '32 grams',
    colors: [
      {
        name: 'Dark Caramel & Sepia Lens',
        hex: '#8B4513',
        images: [
          'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=800&auto=format&fit=crop&q=80'
    ],
    basePrice: 3999,
    originalPrice: 6999,
    discountPercent: 43,
    stock: 25,
    badge: 'Trending',
    features: ['Oversized Statement Proportions', 'Hand-Polished High Gloss', 'Gradient UV400 Protection'],
    ratings: { average: 4.9, count: 52 },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: true
  },

  // 10. Computer Glasses - Modern Crystal Clear Square
  {
    title: 'Lucid Clear Block Square',
    brand: 'ChashmaWala Studio',
    sku: 'CW-LCBS-010',
    description: 'High-transparency optical grade crystal acetate that creates an almost invisible, modern aesthetic on any face tone. Fitted with our newest anti-reflective BlueGuard coating for crisp screen contrast.',
    shortDescription: 'Transparent crystal clear optical acetate with anti-reflective BlueGuard coating.',
    category: 'computer_glasses',
    gender: 'unisex',
    frameShape: 'rectangle',
    frameMaterial: 'italian_acetate',
    frameType: 'full_rim',
    frameDimensions: { lensWidth: 51, bridgeWidth: 18, templeLength: 145, frameWidth: 137, lensHeight: 40 },
    weight: '21 grams',
    colors: [
      {
        name: 'Crystal Clear Ice',
        hex: '#F3F4F6',
        images: [
          'https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      },
      {
        name: 'Smoky Champagne Transparent',
        hex: '#D7CCC8',
        images: [
          'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&auto=format&fit=crop&q=80'
    ],
    basePrice: 2299,
    originalPrice: 3999,
    discountPercent: 42,
    stock: 60,
    badge: 'Bestseller',
    features: ['Crystal Transparent Acetate', 'Anti-Fatigue Screen Optics', 'Zero-Tint Clear Lenses'],
    ratings: { average: 4.8, count: 76 },
    isFeatured: true,
    isBestSeller: true,
    isNewArrival: false,
    isTrending: false
  },

  // 11. Eyeglasses - Nordic Round Wood Finish
  {
    title: 'Nordic Heritage Woodcraft Round',
    brand: 'ChashmaWala Atelier',
    sku: 'CW-NHWR-011',
    description: 'Combining sustainable reclaimed walnut veneer bonded with structural titanium core. Warm, organic tactile sensation on the skin with an undeniable vintage scholarly presence.',
    shortDescription: 'Reclaimed walnut wood laminate bonded over ultra-lightweight titanium core.',
    category: 'eyeglasses',
    gender: 'men',
    frameShape: 'round',
    frameMaterial: 'wood_finish',
    frameType: 'full_rim',
    frameDimensions: { lensWidth: 48, bridgeWidth: 21, templeLength: 145, frameWidth: 134, lensHeight: 45 },
    weight: '19 grams',
    colors: [
      {
        name: 'Walnut & Matte Bronze',
        hex: '#5D4037',
        images: [
          'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80'
    ],
    basePrice: 4299,
    originalPrice: 7499,
    discountPercent: 43,
    stock: 14,
    badge: 'Limited Edition',
    features: ['Natural Wood Grain', 'Titanium Reinforced Core', 'Organic Beeswax Sealant', 'Collector Gift Box'],
    ratings: { average: 5.0, count: 24 },
    isFeatured: false,
    isBestSeller: false,
    isNewArrival: true,
    isTrending: false
  },

  // 12. Kids Eyewear - Round Gamer Blue Cut
  {
    title: 'Young Prodigy BlueCut Round',
    brand: 'ChashmaWala Kids',
    sku: 'CW-YPB-012',
    description: 'Specially engineered for online classes, studying, and gaming. Shatterproof polycarbonate lenses coated with blue-light filtering technology to protect growing retinas.',
    shortDescription: 'Flexible lightweight kids frames with anti-glare screen protection lenses.',
    category: 'kids_eyewear',
    gender: 'kids',
    frameShape: 'round',
    frameMaterial: 'tr90',
    frameType: 'full_rim',
    frameDimensions: { lensWidth: 45, bridgeWidth: 16, templeLength: 130, frameWidth: 122, lensHeight: 40 },
    weight: '12 grams',
    colors: [
      {
        name: 'Sky Blue & Lime',
        hex: '#38BDF8',
        images: [
          'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&auto=format&fit=crop&q=80'
        ],
        inStock: true
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&auto=format&fit=crop&q=80'
    ],
    basePrice: 1699,
    originalPrice: 2899,
    discountPercent: 41,
    stock: 45,
    badge: 'Blue Cut',
    features: ['Certified Blue Ray Shield', 'Shatterproof Lenses', 'Non-Slip Ear Tips'],
    ratings: { average: 4.8, count: 62 },
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    isTrending: false
  }
];

const coupons = [
  {
    code: 'CHASHMA20',
    description: '20% off on all orders above ₹1,999',
    discountPercent: 20,
    minOrderValue: 1999,
    maxDiscount: 2000,
    validUntil: new Date('2027-12-31')
  },
  {
    code: 'FIRSTBUY',
    description: 'Flat ₹500 discount for your first eyewear order',
    flatDiscount: 500,
    minOrderValue: 1499,
    validUntil: new Date('2027-12-31')
  },
  {
    code: 'LUXURY50',
    description: 'Special 15% VIP discount on Titanium & Acetate collections',
    discountPercent: 15,
    minOrderValue: 3999,
    maxDiscount: 3000,
    validUntil: new Date('2027-12-31')
  }
];

const banners = [
  {
    title: 'See the World in Style',
    subtitle: 'Discover handcrafted luxury eyewear that defines your personality. Designed with German optics and Italian artisan acetate.',
    badge: 'SPRING / SUMMER 2026 COLLECTION',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1600&auto=format&fit=crop&q=80',
    link: '/shop',
    ctaText: 'Shop New Arrivals',
    category: 'hero',
    position: 0
  },
  {
    title: 'Aerospace Japanese Titanium',
    subtitle: 'Weightless perfection. 18k electroplated gold and pure titanium frames that weigh less than 15 grams.',
    badge: 'SIGNATURE ATELIER',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1600&auto=format&fit=crop&q=80',
    link: '/shop?frameMaterial=titanium',
    ctaText: 'Explore Titanium',
    category: 'hero',
    position: 1
  },
  {
    title: 'Zero Fatigue Screen Optics',
    subtitle: 'Protect your focus with certified blue light blocking lenses designed for modern digital lifestyles.',
    badge: 'COMPUTER GLASSES',
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=1600&auto=format&fit=crop&q=80',
    link: '/shop?category=computer_glasses',
    ctaText: 'Protect Your Eyes',
    category: 'hero',
    position: 2
  }
];

module.exports = { products, coupons, banners };

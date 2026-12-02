export const formatPrice = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount || 0);
};

export const formatCategory = (cat) => {
  const map = {
    eyeglasses: 'Eyeglasses',
    sunglasses: 'Sunglasses',
    computer_glasses: 'Computer Glasses',
    kids_eyewear: 'Kids Eyewear',
    reading_glasses: 'Reading Glasses'
  };
  return map[cat] || cat;
};

export const formatShape = (shape) => {
  const map = {
    aviator: 'Aviator',
    wayfarer: 'Wayfarer',
    round: 'Round',
    rectangle: 'Rectangle',
    cat_eye: 'Cat-Eye',
    geometric: 'Geometric',
    browline: 'Browline',
    hexagonal: 'Hexagonal',
    oval: 'Oval'
  };
  return map[shape] || shape;
};

export const formatMaterial = (mat) => {
  const map = {
    italian_acetate: 'Italian Acetate',
    titanium: 'Japanese Titanium',
    stainless_steel: 'Stainless Steel',
    tr90: 'Swiss TR90 Ultralight',
    wood_finish: 'Wood Finish & Titanium',
    mixed_metal: 'Mixed Metal Alloy'
  };
  return map[mat] || mat;
};

export const LENS_OPTIONS = [
  {
    id: 'frame_only',
    name: 'Frame Only (Demo Lenses)',
    price: 0,
    badge: 'Standard',
    features: ['High-clarity demo lenses', 'Ready for your local optician', 'Free premium hard case & cloth'],
    idealFor: 'Wearing as a fashion accessory or getting custom lenses locally'
  },
  {
    id: 'zero_power_blue_cut',
    name: 'Zero-Power Blue Cut (BluShield™)',
    price: 799,
    badge: 'Popular',
    features: ['45% Blue Light Filtration', '100% UV400 Protection', 'Hydrophobic Oleophobic Coating', 'Anti-Reflective on both sides'],
    idealFor: 'Software engineers, designers, gamers & frequent screen users'
  },
  {
    id: 'single_vision_standard',
    name: 'Single Vision Anti-Glare Essential',
    price: 999,
    badge: 'Prescription',
    features: ['Precision 1.56 Index Lenses', 'Green multi-layer anti-reflective coating', 'Anti-Scratch Diamond Shield', 'Distance or Reading power'],
    idealFor: 'Daily prescription wear for clear everyday vision'
  },
  {
    id: 'single_vision_antiglare',
    name: 'Single Vision German Anti-Glare Pro',
    price: 1299,
    badge: 'Recommended',
    features: ['Ultra-Thin 1.61 Index Lenses', 'Dual-side Anti-Glare & Blue Block', 'Water & Smudge Repellent', 'Super High Abbe value for zero aberration'],
    idealFor: 'Higher prescriptions wanting slim, lightweight aesthetics'
  },
  {
    id: 'progressive_precision',
    name: 'Progressive No-Line Multi-Focal',
    price: 2499,
    badge: 'Premium Optics',
    features: ['Seamless Distance, Intermediate & Reading zones', 'Digital Free-Form Back-Surface Technology', 'Eliminates image jump', 'Wider reading corridor'],
    idealFor: 'People 40+ needing clear vision for driving, computers & reading'
  },
  {
    id: 'polarized_sun_lenses',
    name: 'Polarized Prescription Sun Lenses',
    price: 1599,
    badge: 'Outdoor',
    features: ['Cat-3 99.9% Glare Cancellation', 'Choice of Grey, Brown or G-15 Green', 'Mirror & Flash finishes available', 'Prescription tinted'],
    idealFor: 'Driving, beach, golf, skiing & bright tropical sun'
  },
  {
    id: 'photochromic_transitions',
    name: 'Light-Adaptive Photochromic Lenses',
    price: 1999,
    badge: 'Smart Optics',
    features: ['Clear indoors, dark sunglasses outdoors', 'Rapid activation in UV sunlight', 'Built-in Blue Light & UV400 shield'],
    idealFor: 'One pair for all conditions — day, night, indoor & outdoor'
  }
];

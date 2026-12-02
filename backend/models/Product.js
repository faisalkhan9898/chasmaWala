const mongoose = require('mongoose');

const colorVariantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  hex: { type: String, required: true },
  images: [{ type: String }],
  inStock: { type: Boolean, default: true }
}, { _id: false });

const productSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  brand: { type: String, required: true, trim: true },
  sku: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  shortDescription: { type: String, default: '' },
  
  category: { 
    type: String, 
    required: true, 
    enum: ['eyeglasses', 'sunglasses', 'computer_glasses', 'kids_eyewear', 'reading_glasses'] 
  },
  gender: { 
    type: String, 
    required: true, 
    enum: ['men', 'women', 'unisex', 'kids'] 
  },
  
  frameShape: { 
    type: String, 
    required: true,
    enum: ['aviator', 'wayfarer', 'round', 'rectangle', 'cat_eye', 'geometric', 'browline', 'hexagonal', 'oval'] 
  },
  frameMaterial: { 
    type: String, 
    required: true,
    enum: ['italian_acetate', 'titanium', 'stainless_steel', 'tr90', 'wood_finish', 'mixed_metal'] 
  },
  frameType: { 
    type: String, 
    default: 'full_rim', 
    enum: ['full_rim', 'half_rim', 'rimless'] 
  },
  
  frameDimensions: {
    lensWidth: { type: Number, default: 52 },
    bridgeWidth: { type: Number, default: 18 },
    templeLength: { type: Number, default: 145 },
    frameWidth: { type: Number, default: 138 },
    lensHeight: { type: Number, default: 44 }
  },

  weight: { type: String, default: '22 grams' },
  
  colors: [colorVariantSchema],
  images: [{ type: String, required: true }],
  
  basePrice: { type: Number, required: true },
  originalPrice: { type: Number, required: true },
  discountPercent: { type: Number, default: 0 },
  
  stock: { type: Number, default: 50 },
  inStock: { type: Boolean, default: true },
  
  badge: { 
    type: String, 
    default: '',
    enum: ['', 'Bestseller', 'New Arrival', 'Trending', 'Limited Edition', 'Polarized', 'Blue Cut', 'Sale'] 
  },
  
  lensOptionsAvailable: {
    singleVision: { type: Boolean, default: true },
    zeroPowerBlueCut: { type: Boolean, default: true },
    antiGlare: { type: Boolean, default: true },
    progressive: { type: Boolean, default: true },
    polarized: { type: Boolean, default: true },
    photochromic: { type: Boolean, default: true }
  },
  
  features: [{ type: String }],
  
  ratings: {
    average: { type: Number, default: 4.8 },
    count: { type: Number, default: 12 }
  },
  
  isFeatured: { type: Boolean, default: false },
  isBestSeller: { type: Boolean, default: false },
  isNewArrival: { type: Boolean, default: false },
  isTrending: { type: Boolean, default: false }
}, { timestamps: true });

// Auto calculate discount percent if not provided
productSchema.pre('save', function () {
  if (this.originalPrice && this.basePrice && this.originalPrice > this.basePrice) {
    this.discountPercent = Math.round(((this.originalPrice - this.basePrice) / this.originalPrice) * 100);
  }
});

module.exports = mongoose.model('Product', productSchema);

const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  badge: { type: String, default: 'EXCLUSIVELY AT CHASHMAWALA' },
  image: { type: String, required: true },
  link: { type: String, default: '/shop' },
  ctaText: { type: String, default: 'Explore Collection' },
  category: { type: String, default: 'hero' },
  isActive: { type: Boolean, default: true },
  position: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Banner', bannerSchema);

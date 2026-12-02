const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true, uppercase: true, trim: true },
  description: { type: String, default: '' },
  discountPercent: { type: Number, default: 0 },
  flatDiscount: { type: Number, default: 0 },
  minOrderValue: { type: Number, default: 999 },
  maxDiscount: { type: Number, default: 2000 },
  validUntil: { type: Date, default: () => new Date(+new Date() + 90 * 24 * 60 * 60 * 1000) },
  isActive: { type: Boolean, default: true },
  usageCount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Coupon', couponSchema);

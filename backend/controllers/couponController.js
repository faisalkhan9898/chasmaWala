const Coupon = require('../models/Coupon');

// @desc    Validate a promo code
// @route   POST /api/coupons/validate
exports.validateCoupon = async (req, res) => {
  try {
    const { code, cartTotal } = req.body;

    if (!code) {
      return res.status(400).json({ message: 'Coupon code is required' });
    }

    const coupon = await Coupon.findOne({
      code: code.toUpperCase().trim(),
      isActive: true,
      validUntil: { $gte: new Date() }
    });

    if (!coupon) {
      return res.status(404).json({ message: 'Invalid or expired coupon code' });
    }

    const subtotal = Number(cartTotal) || 0;
    if (subtotal < coupon.minOrderValue) {
      return res.status(400).json({
        message: `Coupon requires a minimum cart total of ₹${coupon.minOrderValue}`
      });
    }

    let discount = 0;
    if (coupon.discountPercent > 0) {
      discount = Math.min((subtotal * coupon.discountPercent) / 100, coupon.maxDiscount);
    } else if (coupon.flatDiscount > 0) {
      discount = coupon.flatDiscount;
    }

    res.json({
      valid: true,
      code: coupon.code,
      discount: Math.round(discount),
      description: coupon.description,
      minOrderValue: coupon.minOrderValue
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all coupons (Admin)
// @route   GET /api/coupons
exports.getCoupons = async (req, res) => {
  try {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    res.json(coupons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new coupon (Admin)
// @route   POST /api/coupons
exports.createCoupon = async (req, res) => {
  try {
    const { code, description, discountPercent, flatDiscount, minOrderValue, maxDiscount, validUntil } = req.body;

    const exists = await Coupon.findOne({ code: code.toUpperCase() });
    if (exists) {
      return res.status(400).json({ message: 'Coupon code already exists' });
    }

    const coupon = await Coupon.create({
      code: code.toUpperCase(),
      description,
      discountPercent: Number(discountPercent) || 0,
      flatDiscount: Number(flatDiscount) || 0,
      minOrderValue: Number(minOrderValue) || 999,
      maxDiscount: Number(maxDiscount) || 2000,
      validUntil: validUntil || new Date(+new Date() + 90 * 24 * 60 * 60 * 1000)
    });

    res.status(201).json(coupon);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete coupon (Admin)
// @route   DELETE /api/coupons/:id
exports.deleteCoupon = async (req, res) => {
  try {
    const coupon = await Coupon.findById(req.params.id);
    if (!coupon) {
      return res.status(404).json({ message: 'Coupon not found' });
    }
    await Coupon.deleteOne({ _id: coupon._id });
    res.json({ message: 'Coupon deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

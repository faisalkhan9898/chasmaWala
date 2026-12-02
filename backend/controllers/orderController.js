const Order = require('../models/Order');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');

// Generate distinct luxury order number
const generateOrderNumber = () => {
  const date = new Date();
  const year = date.getFullYear();
  const random = Math.floor(100000 + Math.random() * 900000);
  return `CW-${year}-${random}`;
};

// @desc    Create new order
// @route   POST /api/orders
exports.createOrder = async (req, res) => {
  try {
    const {
      orderItems,
      shippingAddress,
      customerInfo,
      paymentMethod,
      couponCode,
    } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items specified' });
    }

    if (!shippingAddress || !shippingAddress.street || !shippingAddress.city || !shippingAddress.pincode) {
      return res.status(400).json({ message: 'Valid shipping address is required' });
    }

    // Calculate prices on server
    let itemsPrice = 0;
    let lensPriceTotal = 0;

    for (const item of orderItems) {
      const itemBasePrice = Number(item.price) || 0;
      const itemQty = Number(item.quantity) || 1;
      const lensAddon = Number(item.lensOption?.price) || 0;

      itemsPrice += itemBasePrice * itemQty;
      lensPriceTotal += lensAddon * itemQty;
    }

    let discountPrice = 0;
    let appliedCoupon = { code: '', discountAmount: 0 };

    if (couponCode) {
      const coupon = await Coupon.findOne({ 
        code: couponCode.toUpperCase().trim(),
        isActive: true,
        validUntil: { $gte: new Date() }
      });

      if (coupon && (itemsPrice + lensPriceTotal) >= coupon.minOrderValue) {
        if (coupon.discountPercent > 0) {
          discountPrice = Math.min(
            ((itemsPrice + lensPriceTotal) * coupon.discountPercent) / 100,
            coupon.maxDiscount || 2000
          );
        } else if (coupon.flatDiscount > 0) {
          discountPrice = coupon.flatDiscount;
        }
        appliedCoupon = { code: coupon.code, discountAmount: discountPrice };
        coupon.usageCount += 1;
        await coupon.save();
      }
    }

    // Free shipping above 999
    const subtotal = itemsPrice + lensPriceTotal - discountPrice;
    const shippingPrice = subtotal >= 999 ? 0 : 99;
    const taxPrice = Math.round(subtotal * 0.12); // 12% GST standard on spectacles
    const totalPrice = Math.round(subtotal + shippingPrice);

    const orderNumber = generateOrderNumber();

    const order = new Order({
      orderNumber,
      user: req.user ? req.user._id : undefined,
      customerInfo: customerInfo || {
        fullName: shippingAddress.fullName || (req.user ? req.user.name : 'Valued Customer'),
        email: shippingAddress.email || (req.user ? req.user.email : 'guest@chashmawala.com'),
        phone: shippingAddress.phone || '9876543210'
      },
      shippingAddress,
      orderItems,
      paymentMethod: paymentMethod || 'upi',
      pricing: {
        itemsPrice,
        lensPriceTotal,
        discountPrice,
        shippingPrice,
        taxPrice,
        totalPrice
      },
      couponApplied: appliedCoupon,
      isPaid: paymentMethod === 'cod' ? false : true, // Online orders simulated paid
      paidAt: paymentMethod === 'cod' ? null : new Date(),
      orderStatus: 'Confirmed',
      trackingNumber: `BD-${Math.floor(10000000 + Math.random() * 90000000)}IN`,
      courierPartner: 'BlueDart Luxury Express',
      statusTimeline: [
        {
          status: 'Confirmed',
          note: 'Order confirmed and registered in ChashmaWala Optical Labs',
          timestamp: new Date()
        }
      ]
    });

    const createdOrder = await order.save();

    // Decrement stock for items
    for (const item of orderItems) {
      if (item.product) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: -(Number(item.quantity) || 1) }
        });
      }
    }

    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get order by ID or order number
// @route   GET /api/orders/:idOrNumber
exports.getOrderById = async (req, res) => {
  try {
    const { idOrNumber } = req.params;
    let order;

    if (idOrNumber.match(/^[0-9a-fA-F]{24}$/)) {
      order = await Order.findById(idOrNumber).populate('user', 'name email');
    }
    
    if (!order) {
      order = await Order.findOne({ orderNumber: idOrNumber }).populate('user', 'name email');
    }

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all orders (Admin)
// @route   GET /api/orders
exports.getAllOrders = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status && status !== 'all') {
      query.orderStatus = status;
    }

    if (search) {
      query.$or = [
        { orderNumber: new RegExp(search, 'i') },
        { 'customerInfo.fullName': new RegExp(search, 'i') },
        { 'customerInfo.email': new RegExp(search, 'i') },
        { 'customerInfo.phone': new RegExp(search, 'i') }
      ];
    }

    const total = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({
      orders,
      page: Number(page),
      pages: Math.ceil(total / limit) || 1,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status & tracking (Admin)
// @route   PUT /api/orders/:id/status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus, note, trackingNumber, courierPartner } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.orderStatus = orderStatus || order.orderStatus;
    if (trackingNumber) order.trackingNumber = trackingNumber;
    if (courierPartner) order.courierPartner = courierPartner;

    if (orderStatus === 'Delivered') {
      order.isPaid = true;
    }

    order.statusTimeline.push({
      status: orderStatus,
      note: note || `Order updated to ${orderStatus}`,
      timestamp: new Date()
    });

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
exports.payOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    order.isPaid = true;
    order.paidAt = new Date();
    order.paymentResult = {
      id: req.body.id || `PAY_${Date.now()}`,
      status: 'SUCCESS',
      updateTime: new Date().toISOString(),
      emailAddress: req.body.email || order.customerInfo.email
    };

    order.statusTimeline.push({
      status: 'Payment Received',
      note: `Payment of ₹${order.pricing.totalPrice} completed via ${order.paymentMethod.toUpperCase()}`,
      timestamp: new Date()
    });

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

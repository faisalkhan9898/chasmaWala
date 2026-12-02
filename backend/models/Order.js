const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  title: { type: String, required: true },
  brand: { type: String, required: true },
  image: { type: String, required: true },
  color: {
    name: { type: String, default: 'Default' },
    hex: { type: String, default: '#000000' }
  },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, default: 1 },
  lensOption: {
    id: { type: String, default: 'frame_only' },
    name: { type: String, default: 'Frame Only' },
    price: { type: Number, default: 0 },
    description: { type: String, default: 'Standard demo lenses' }
  },
  prescription: {
    type: { type: String, enum: ['none', 'manual', 'file', 'send_later'], default: 'none' },
    prescriptionImageUrl: { type: String, default: '' },
    od_sph: { type: String, default: '' },
    od_cyl: { type: String, default: '' },
    od_axis: { type: String, default: '' },
    od_add: { type: String, default: '' },
    os_sph: { type: String, default: '' },
    os_cyl: { type: String, default: '' },
    os_axis: { type: String, default: '' },
    os_add: { type: String, default: '' },
    pd: { type: String, default: '' },
    notes: { type: String, default: '' }
  }
}, { _id: true });

const orderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  customerInfo: {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true }
  },
  shippingAddress: {
    street: { type: String, required: true },
    apartment: { type: String, default: '' },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
    country: { type: String, default: 'India' }
  },
  orderItems: [orderItemSchema],
  paymentMethod: {
    type: String,
    enum: ['card', 'upi', 'netbanking', 'cod', 'razorpay'],
    default: 'upi'
  },
  paymentResult: {
    id: { type: String },
    status: { type: String },
    updateTime: { type: String },
    emailAddress: { type: String }
  },
  pricing: {
    itemsPrice: { type: Number, required: true },
    lensPriceTotal: { type: Number, default: 0 },
    discountPrice: { type: Number, default: 0 },
    shippingPrice: { type: Number, default: 0 },
    taxPrice: { type: Number, default: 0 },
    totalPrice: { type: Number, required: true }
  },
  couponApplied: {
    code: { type: String, default: '' },
    discountAmount: { type: Number, default: 0 }
  },
  isPaid: { type: Boolean, default: false },
  paidAt: { type: Date },
  orderStatus: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Lab - Lens Fitting', 'Quality Check', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled'],
    default: 'Confirmed'
  },
  trackingNumber: { type: String, default: '' },
  courierPartner: { type: String, default: 'BlueDart Luxury Express' },
  statusTimeline: [
    {
      status: { type: String, required: true },
      note: { type: String, default: '' },
      timestamp: { type: Date, default: Date.now }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);

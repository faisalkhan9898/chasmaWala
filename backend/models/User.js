const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const prescriptionSchema = new mongoose.Schema({
  title: { type: String, default: 'My Prescription' },
  date: { type: Date, default: Date.now },
  od_sph: { type: String, default: '0.00' },
  od_cyl: { type: String, default: '0.00' },
  od_axis: { type: String, default: '0' },
  od_add: { type: String, default: '0.00' },
  os_sph: { type: String, default: '0.00' },
  os_cyl: { type: String, default: '0.00' },
  os_axis: { type: String, default: '0' },
  os_add: { type: String, default: '0.00' },
  pd: { type: String, default: '63' },
  notes: { type: String, default: '' }
}, { _id: true });

const addressSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  phone: { type: String, required: true },
  street: { type: String, required: true },
  apartment: { type: String, default: '' },
  city: { type: String, required: true },
  state: { type: String, required: true },
  pincode: { type: String, required: true },
  isDefault: { type: Boolean, default: false },
  landmark: { type: String, default: '' }
}, { _id: true });

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  phone: { type: String, default: '' },
  role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
  avatar: { type: String, default: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80' },
  addresses: [addressSchema],
  savedPrescriptions: [prescriptionSchema],
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }]
}, { timestamps: true });

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  CreditCard,
  QrCode,
  Truck,
  Check,
  Lock,
  ArrowRight,
  ChevronRight,
  ShoppingBag,
  Building
} from 'lucide-react';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatPrice } from '../utils/helpers';
import Swal from 'sweetalert2';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, finalTotal, grossSubtotal, discountAmount, shippingFee, taxAmount, coupon, clearCart } = useCart();
  const { user } = useAuth();

  const [customerInfo, setCustomerInfo] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });

  const [shippingAddress, setShippingAddress] = useState({
    fullName: user?.name || '',
    phone: user?.phone || '',
    street: user?.addresses?.[0]?.street || '',
    apartment: user?.addresses?.[0]?.apartment || '',
    city: user?.addresses?.[0]?.city || '',
    state: user?.addresses?.[0]?.state || '',
    pincode: user?.addresses?.[0]?.pincode || '',
    country: 'India'
  });

  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi', 'card', 'netbanking', 'cod'
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '4532 •••• •••• 8892',
    nameOnCard: 'Aditya Oberoi',
    expiry: '08/29',
    cvv: '842'
  });

  const [upiId, setUpiId] = useState('aditya@okhdfcbank');
  const [processing, setProcessing] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [createdOrderRef, setCreatedOrderRef] = useState(null);

  if (cart.length === 0) {
    return (
      <div className="bg-[#FAF9F6] min-h-[60vh] flex items-center justify-center p-4">
        <div className="text-center bg-white p-8 rounded-3xl border border-stone-200 shadow-sm max-w-md">
          <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto mb-3" />
          <h2 className="font-serif text-xl font-bold text-stone-800">Your bag is empty</h2>
          <p className="text-xs text-stone-500 mt-1 mb-4">Please add eyewear before proceeding to checkout.</p>
          <Link to="/shop" className="px-6 py-2.5 bg-black text-white text-xs uppercase font-bold rounded-xl">
            Go to Shop
          </Link>
        </div>
      </div>
    );
  }

  // Auto-fill city/state if pincode is 6 digits
  const handlePincodeChange = (e) => {
    const pin = e.target.value.slice(0, 6);
    setShippingAddress((prev) => ({ ...prev, pincode: pin }));

    if (pin.length === 6) {
      if (pin.startsWith('400')) setShippingAddress((prev) => ({ ...prev, city: 'Mumbai', state: 'Maharashtra' }));
      else if (pin.startsWith('560')) setShippingAddress((prev) => ({ ...prev, city: 'Bengaluru', state: 'Karnataka' }));
      else if (pin.startsWith('110')) setShippingAddress((prev) => ({ ...prev, city: 'New Delhi', state: 'Delhi' }));
      else if (pin.startsWith('500')) setShippingAddress((prev) => ({ ...prev, city: 'Hyderabad', state: 'Telangana' }));
      else if (pin.startsWith('600')) setShippingAddress((prev) => ({ ...prev, city: 'Chennai', state: 'Tamil Nadu' }));
      else if (pin.startsWith('700')) setShippingAddress((prev) => ({ ...prev, city: 'Kolkata', state: 'West Bengal' }));
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!customerInfo.fullName || !customerInfo.email || !customerInfo.phone) {
      Swal.fire({ icon: 'warning', title: 'Missing Information', text: 'Please complete your contact details.' });
      return;
    }

    if (!shippingAddress.street || !shippingAddress.city || !shippingAddress.pincode) {
      Swal.fire({ icon: 'warning', title: 'Missing Address', text: 'Please enter your complete delivery address.' });
      return;
    }

    setProcessing(true);

    try {
      const orderPayload = {
        orderItems: cart,
        shippingAddress: {
          ...shippingAddress,
          fullName: customerInfo.fullName,
          phone: customerInfo.phone
        },
        customerInfo,
        paymentMethod,
        couponCode: coupon?.code || ''
      };

      const res = await api.post('/orders', orderPayload);
      setCreatedOrderRef(res.data);
      setPaymentModalOpen(true);
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Order Error',
        text: err.response?.data?.message || 'Could not place order'
      });
      setProcessing(false);
    }
  };

  const handleConfirmMockPayment = async () => {
    setProcessing(true);
    setTimeout(async () => {
      try {
        if (createdOrderRef?._id) {
          await api.put(`/orders/${createdOrderRef._id}/pay`, {
            id: `PAY_CW_${Date.now()}`,
            email: customerInfo.email
          });
        }
        clearCart();
        setPaymentModalOpen(false);
        navigate(`/order/${createdOrderRef.orderNumber}`);
      } catch (err) {
        clearCart();
        navigate(`/order/${createdOrderRef.orderNumber}`);
      }
    }, 1200);
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <div className="text-xs text-stone-500 mb-6 flex items-center space-x-1">
          <Link to="/cart" className="hover:text-black">Shopping Bag</Link>
          <span>/</span>
          <span className="font-semibold text-stone-900">Secure Express Checkout</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Checkout Form (Left 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Customer Details */}
            <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs">
              <div className="flex items-center space-x-2 pb-4 mb-4 border-b border-stone-100">
                <div className="w-7 h-7 rounded-full bg-stone-900 text-[#C5A880] flex items-center justify-center text-xs font-bold font-serif">
                  1
                </div>
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  Customer & Contact Information
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={customerInfo.fullName}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, fullName: e.target.value })}
                    placeholder="Aditya Oberoi"
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">Mobile Number (For Delivery Updates) *</label>
                  <input
                    type="tel"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-stone-700 font-bold mb-1">Email Address (For Invoice & Tracking) *</label>
                  <input
                    type="email"
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                    placeholder="aditya@example.com"
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Delivery Address */}
            <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs">
              <div className="flex items-center space-x-2 pb-4 mb-4 border-b border-stone-100">
                <div className="w-7 h-7 rounded-full bg-stone-900 text-[#C5A880] flex items-center justify-center text-xs font-bold font-serif">
                  2
                </div>
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  Shipping & Delivery Address
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="sm:col-span-2">
                  <label className="block text-stone-700 font-bold mb-1">Street Address / House / Flat *</label>
                  <input
                    type="text"
                    value={shippingAddress.street}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                    placeholder="Flat 402, Signature Towers, MG Road"
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-stone-700 font-bold mb-1">Apartment, Suite, Landmark (Optional)</label>
                  <input
                    type="text"
                    value={shippingAddress.apartment}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, apartment: e.target.value })}
                    placeholder="Near Grand Hyatt Hotel"
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">Pincode *</label>
                  <input
                    type="text"
                    value={shippingAddress.pincode}
                    onChange={handlePincodeChange}
                    placeholder="400066"
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-bold"
                    maxLength={6}
                    required
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">City *</label>
                  <input
                    type="text"
                    value={shippingAddress.city}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                    placeholder="Mumbai"
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">State *</label>
                  <input
                    type="text"
                    value={shippingAddress.state}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                    placeholder="Maharashtra"
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">Country</label>
                  <input
                    type="text"
                    value="India"
                    disabled
                    className="w-full px-3.5 py-2.5 border border-stone-200 bg-stone-100 rounded-xl font-medium text-stone-500"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Payment Method */}
            <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs">
              <div className="flex items-center space-x-2 pb-4 mb-4 border-b border-stone-100">
                <div className="w-7 h-7 rounded-full bg-stone-900 text-[#C5A880] flex items-center justify-center text-xs font-bold font-serif">
                  3
                </div>
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  Select Payment Gateway
                </h3>
              </div>

              <div className="space-y-3">
                {/* UPI */}
                <label
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-4 rounded-2xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                    paymentMethod === 'upi' ? 'border-stone-900 bg-stone-50' : 'border-stone-200 bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-5 h-5 rounded-full border border-stone-300 flex items-center justify-center">
                      {paymentMethod === 'upi' && <div className="w-2.5 h-2.5 rounded-full bg-stone-900" />}
                    </div>
                    <div>
                      <span className="font-bold text-xs text-stone-900 block">UPI Instant Payment</span>
                      <span className="text-[11px] text-stone-500">Google Pay, PhonePe, Paytm, BHIM, Cred</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    Fastest
                  </span>
                </label>

                {/* Credit / Debit Card */}
                <label
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-2xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                    paymentMethod === 'card' ? 'border-stone-900 bg-stone-50' : 'border-stone-200 bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-5 h-5 rounded-full border border-stone-300 flex items-center justify-center">
                      {paymentMethod === 'card' && <div className="w-2.5 h-2.5 rounded-full bg-stone-900" />}
                    </div>
                    <div>
                      <span className="font-bold text-xs text-stone-900 block">Credit / Debit Card</span>
                      <span className="text-[11px] text-stone-500">Visa, MasterCard, RuPay, American Express</span>
                    </div>
                  </div>
                  <CreditCard className="w-5 h-5 text-stone-400" />
                </label>

                {/* NetBanking */}
                <label
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`p-4 rounded-2xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                    paymentMethod === 'netbanking' ? 'border-stone-900 bg-stone-50' : 'border-stone-200 bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-5 h-5 rounded-full border border-stone-300 flex items-center justify-center">
                      {paymentMethod === 'netbanking' && <div className="w-2.5 h-2.5 rounded-full bg-stone-900" />}
                    </div>
                    <div>
                      <span className="font-bold text-xs text-stone-900 block">Net Banking</span>
                      <span className="text-[11px] text-stone-500">HDFC, ICICI, SBI, Axis, Kotak & 50+ Banks</span>
                    </div>
                  </div>
                  <Building className="w-5 h-5 text-stone-400" />
                </label>

                {/* Cash on Delivery */}
                <label
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-2xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                    paymentMethod === 'cod' ? 'border-stone-900 bg-stone-50' : 'border-stone-200 bg-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-5 h-5 rounded-full border border-stone-300 flex items-center justify-center">
                      {paymentMethod === 'cod' && <div className="w-2.5 h-2.5 rounded-full bg-stone-900" />}
                    </div>
                    <div>
                      <span className="font-bold text-xs text-stone-900 block">Cash on Delivery (COD)</span>
                      <span className="text-[11px] text-stone-500">Pay cash or UPI upon delivery at doorstep</span>
                    </div>
                  </div>
                  <Truck className="w-5 h-5 text-stone-400" />
                </label>
              </div>
            </div>

          </div>

          {/* Right Column: Order Summary & Place Order (Right 5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-6 sticky top-28">
              <h3 className="font-serif text-lg font-bold text-stone-900 pb-3 border-b border-stone-100 flex items-center justify-between">
                <span>Items in Order ({cart.length})</span>
                <Link to="/cart" className="text-xs font-semibold text-[#A87938] hover:underline">
                  Edit Bag
                </Link>
              </h3>

              {/* Items Summary Strip */}
              <div className="max-h-56 overflow-y-auto space-y-3 pr-1">
                {cart.map((item) => (
                  <div key={item.cartItemId} className="flex space-x-3 text-xs">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-14 h-14 object-cover rounded-lg bg-stone-50 border border-stone-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] uppercase font-bold text-[#A87938]">
                        {item.brand}
                      </span>
                      <h5 className="font-semibold text-stone-900 truncate">
                        {item.title}
                      </h5>
                      <p className="text-[11px] text-stone-500">
                        Qty: {item.quantity} • {item.color.name}
                      </p>
                      {item.lensOption && item.lensOption.id !== 'frame_only' && (
                        <p className="text-[10px] text-amber-800 font-medium">
                          + {item.lensOption.name}
                        </p>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <span className="font-bold text-stone-900">
                        {formatPrice((item.price + (item.lensOption?.price || 0)) * item.quantity)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Price Calculation */}
              <div className="space-y-2 text-xs text-stone-600 pt-3 border-t border-stone-100">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-stone-900">{formatPrice(grossSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Discount ({coupon?.code})</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium text-stone-900">
                    {shippingFee === 0 ? <strong className="text-emerald-700">COMPLIMENTARY</strong> : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>GST Included (12%)</span>
                  <span className="font-medium text-stone-900">{formatPrice(taxAmount)}</span>
                </div>
                <div className="border-t border-stone-100 pt-3 flex justify-between text-base font-bold text-stone-950">
                  <span>Total Payable</span>
                  <span className="text-xl font-extrabold">{formatPrice(finalTotal)}</span>
                </div>
              </div>

              {/* Complete Order Button */}
              <button
                type="button"
                onClick={handlePlaceOrder}
                disabled={processing}
                className="w-full py-4 bg-stone-900 hover:bg-black text-[#F5E6D3] text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2"
              >
                <Lock className="w-4 h-4 text-[#C5A880]" />
                <span>{processing ? 'Securing Order...' : `Pay & Place Order • ${formatPrice(finalTotal)}`}</span>
              </button>

              <div className="pt-2 text-center text-[11px] text-stone-400">
                <ShieldCheck className="w-4 h-4 text-emerald-600 inline mr-1" />
                Guaranteed safe & secure checkout with instant tracking number.
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Mock Payment Gateway Modal */}
      {paymentModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" />
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-stone-200 text-center">
              
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-200">
                <ShieldCheck className="w-7 h-7" />
              </div>

              <span className="text-xs uppercase font-extrabold tracking-widest text-[#B38E5A]">
                ChashmaWala Secure Pay
              </span>

              <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1 mb-2">
                Simulated Gateway
              </h3>

              <p className="text-xs text-stone-500 mb-6">
                Authorizing payment of <strong>{formatPrice(finalTotal)}</strong> via {paymentMethod.toUpperCase()} for order #{createdOrderRef?.orderNumber}.
              </p>

              {paymentMethod === 'upi' && (
                <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 mb-6">
                  <QrCode className="w-24 h-24 text-stone-900 mx-auto mb-2" />
                  <p className="text-xs font-mono font-bold text-stone-800">Scan & Pay via any UPI App</p>
                  <p className="text-[10px] text-stone-400">UPI ID: chashmawala.pay@icici</p>
                </div>
              )}

              <button
                onClick={handleConfirmMockPayment}
                disabled={processing}
                className="w-full py-3.5 bg-stone-900 hover:bg-black text-[#F5E6D3] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center space-x-2"
              >
                <span>{processing ? 'Verifying Transaction...' : 'Simulate Successful Payment'}</span>
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Checkout;

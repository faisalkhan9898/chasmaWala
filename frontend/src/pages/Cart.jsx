import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Tag, Check, Glasses } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    itemsSubtotal,
    lensSubtotal,
    grossSubtotal,
    discountAmount,
    shippingFee,
    taxAmount,
    finalTotal,
    coupon,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [applying, setApplying] = useState(false);
  const navigate = useNavigate();

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setApplying(true);
    await applyCoupon(couponInput.trim());
    setApplying(false);
    setCouponInput('');
  };

  if (cart.length === 0) {
    return (
      <div className="bg-[#FAF9F6] min-h-[70vh] flex items-center justify-center py-16 px-4">
        <div className="text-center max-w-md bg-white p-10 rounded-3xl border border-stone-200 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-4 text-stone-400">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-stone-900">Your Shopping Bag is Empty</h2>
          <p className="text-xs text-stone-500 mt-2 mb-6 leading-relaxed">
            Discover handcrafted eyewear, polarized sunglasses, and digital screen optics designed for modern lifestyles.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center space-x-2 px-8 py-3.5 bg-stone-900 hover:bg-black text-[#F5E6D3] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
            Your Shopping Bag
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            {cart.length} unique eyewear design{cart.length > 1 ? 's' : ''} ready for precision optical calibration
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Items List (Left 8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            {cart.map((item) => (
              <div
                key={item.cartItemId}
                className="bg-white rounded-2xl border border-stone-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-xs"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded-xl bg-stone-50 border border-stone-200 shrink-0"
                  />
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#A87938]">
                      {item.brand}
                    </span>
                    <h3 className="font-serif text-base font-bold text-stone-900">
                      {item.title}
                    </h3>
                    
                    {/* Variant & Lens Pill */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      <span className="text-[10px] px-2 py-0.5 rounded bg-stone-100 text-stone-700 flex items-center">
                        <span
                          className="w-2 h-2 rounded-full mr-1 border border-black/20"
                          style={{ backgroundColor: item.color.hex }}
                        />
                        {item.color.name}
                      </span>
                      {item.lensOption && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 font-medium">
                          {item.lensOption.name} {item.lensOption.price > 0 && `(+${formatPrice(item.lensOption.price)})`}
                        </span>
                      )}
                      {item.prescription && item.prescription.type !== 'none' && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium">
                          ⚡ Prescription Included
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quantity and Price */}
                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-3 sm:pt-0 border-stone-100">
                  <div className="text-right">
                    <p className="text-base font-bold text-stone-950">
                      {formatPrice((item.price + (item.lensOption?.price || 0)) * item.quantity)}
                    </p>
                    <p className="text-[10px] text-stone-400">
                      {formatPrice(item.price + (item.lensOption?.price || 0))} each
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 mt-2">
                    <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50">
                      <button
                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                        className="p-1 text-stone-500 hover:text-black"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        className="p-1 text-stone-500 hover:text-black"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.cartItemId)}
                      className="text-stone-400 hover:text-red-600 p-1 transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center pt-2">
              <Link
                to="/shop"
                className="text-xs font-bold text-stone-700 hover:text-black hover:underline"
              >
                ← Continue Shopping
              </Link>
              <button
                onClick={clearCart}
                className="text-xs font-semibold text-stone-400 hover:text-red-600"
              >
                Clear Entire Bag
              </button>
            </div>
          </div>

          {/* Order Summary Box (Right 4 cols) */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-5 sticky top-28">
              <h3 className="font-serif text-lg font-bold text-stone-900 pb-3 border-b border-stone-100">
                Order Summary
              </h3>

              {/* Coupon Form */}
              {coupon ? (
                <div className="flex items-center justify-between p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs">
                  <div className="flex items-center space-x-2 text-emerald-800">
                    <Tag className="w-4 h-4 text-emerald-600" />
                    <span>Coupon <strong>{coupon.code}</strong> applied (-{formatPrice(coupon.discount)})</span>
                  </div>
                  <button onClick={removeCoupon} className="text-stone-400 hover:text-red-500">
                    ✕
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Coupon Code"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    className="flex-1 px-3 py-2 text-xs border border-stone-300 rounded-xl outline-none focus:border-stone-900 uppercase font-medium"
                  />
                  <button
                    type="submit"
                    disabled={applying}
                    className="px-4 py-2 bg-stone-900 text-white text-xs font-bold uppercase rounded-xl hover:bg-black transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}

              {/* Breakdown */}
              <div className="space-y-2 text-xs text-stone-600 pt-2 border-t border-stone-100">
                <div className="flex justify-between">
                  <span>Frames Subtotal</span>
                  <span className="font-medium text-stone-900">{formatPrice(itemsSubtotal)}</span>
                </div>
                {lensSubtotal > 0 && (
                  <div className="flex justify-between">
                    <span>Optical Lenses Addon</span>
                    <span className="font-medium text-stone-900">+{formatPrice(lensSubtotal)}</span>
                  </div>
                )}
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Promo Discount</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Express Delivery</span>
                  <span className="font-medium text-stone-900">
                    {shippingFee === 0 ? <strong className="text-emerald-700">FREE</strong> : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated GST (12%)</span>
                  <span className="font-medium text-stone-900">{formatPrice(taxAmount)}</span>
                </div>
                <div className="border-t border-stone-100 pt-3 flex justify-between text-base font-bold text-stone-950">
                  <span>Final Payable</span>
                  <span className="text-xl">{formatPrice(finalTotal)}</span>
                </div>
              </div>

              {/* Proceed to Checkout CTA */}
              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-4 bg-stone-900 hover:bg-black text-[#F5E6D3] text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 group"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="pt-2 text-center text-[11px] text-stone-400 space-y-1">
                <p className="flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 mr-1" />
                  100% Encrypted & Safe Checkout
                </p>
                <p>1-Year Frame Warranty & 14-Day Free Exchange Guarantee</p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Cart;

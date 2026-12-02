import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Tag, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';

const CartDrawer = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    itemsSubtotal,
    lensSubtotal,
    grossSubtotal,
    discountAmount,
    shippingFee,
    finalTotal,
    coupon,
    applyCoupon,
    removeCoupon
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [applying, setApplying] = useState(false);
  const navigate = useNavigate();

  const freeShippingThreshold = 999;
  const progressPercent = Math.min(100, Math.round((grossSubtotal / freeShippingThreshold) * 100));
  const amountNeeded = Math.max(0, freeShippingThreshold - grossSubtotal);

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setApplying(true);
    await applyCoupon(couponInput.trim());
    setApplying(false);
    setCouponInput('');
  };

  const handleProceedCheckout = () => {
    setIsCartOpen(false);
    navigate('/checkout');
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-full sm:max-w-md bg-white shadow-2xl flex flex-col h-full border-l border-stone-200">
          
          {/* Header */}
          <div className="p-5 border-b border-stone-100 flex items-center justify-between bg-stone-50/50">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-stone-900" />
              <h3 className="font-serif text-lg font-bold text-stone-900">
                Shopping Bag ({cart.length})
              </h3>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="px-5 py-3 bg-[#FAF8F5] border-b border-[#ECE7E0] text-xs">
            {amountNeeded > 0 ? (
              <p className="text-stone-700 font-medium mb-1.5">
                Add <span className="font-bold text-stone-900">{formatPrice(amountNeeded)}</span> more for <span className="font-bold text-[#A87938]">Free Express Delivery</span>
              </p>
            ) : (
              <p className="text-emerald-700 font-bold mb-1.5 flex items-center">
                <Check className="w-4 h-4 mr-1 text-emerald-600" />
                You unlocked Complimentary Express Delivery!
              </p>
            )}
            <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#C5A880] transition-all duration-500 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center mx-auto mb-4 text-stone-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-lg font-bold text-stone-800">Your bag is empty</h4>
                <p className="text-xs text-stone-500 mt-1 max-w-xs mx-auto">
                  Explore our luxury eyeglasses, sunglasses, and precision computer optics.
                </p>
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/shop');
                  }}
                  className="mt-6 px-6 py-2.5 bg-black text-white text-xs uppercase font-bold tracking-widest rounded-lg hover:bg-stone-800 transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.cartItemId}
                  className="flex space-x-4 p-3 rounded-xl border border-stone-100 bg-[#FCFBF9] hover:border-stone-200 transition-all"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-lg bg-white shrink-0 border border-stone-200"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider font-bold text-[#B38E5A]">
                          {item.brand}
                        </span>
                        <h4 className="text-sm font-semibold text-stone-900 truncate">
                          {item.title}
                        </h4>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="text-stone-400 hover:text-red-600 p-1 transition-colors"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Color & Lens Option Pills */}
                    <div className="mt-1 flex flex-wrap gap-1">
                      <span className="inline-flex items-center text-[10px] px-2 py-0.5 rounded bg-white border border-stone-200 text-stone-700">
                        <span
                          className="w-2 h-2 rounded-full mr-1 inline-block border border-black/20"
                          style={{ backgroundColor: item.color.hex }}
                        />
                        {item.color.name}
                      </span>
                      {item.lensOption && item.lensOption.id !== 'frame_only' && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200/60 font-medium">
                          {item.lensOption.name} (+{formatPrice(item.lensOption.price)})
                        </span>
                      )}
                    </div>

                    {/* Price and Quantity Stepper */}
                    <div className="flex items-center justify-between mt-3 pt-2 border-t border-stone-100">
                      <div className="flex items-center border border-stone-200 rounded-md bg-white">
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="p-1 text-stone-500 hover:text-black hover:bg-stone-50 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-stone-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="p-1 text-stone-500 hover:text-black hover:bg-stone-50 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-xs font-bold text-stone-900">
                          {formatPrice((item.price + (item.lensOption?.price || 0)) * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Area */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-stone-200 bg-white space-y-4">
              
              {/* Coupon Form */}
              {coupon ? (
                <div className="flex items-center justify-between p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs">
                  <div className="flex items-center space-x-2 text-emerald-800">
                    <Tag className="w-4 h-4 text-emerald-600" />
                    <span>Coupon <strong>{coupon.code}</strong> applied (-{formatPrice(coupon.discount)})</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-stone-400 hover:text-red-500 font-bold"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 absolute left-3 top-3 text-stone-400" />
                    <input
                      type="text"
                      placeholder="Coupon Code (e.g. CHASHMA20)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="w-full pl-8 pr-3 py-2 text-xs border border-stone-300 rounded-lg focus:outline-none focus:border-stone-800 uppercase font-medium"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={applying}
                    className="px-4 py-2 bg-stone-900 hover:bg-black text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}

              {/* Price Calculation Summary */}
              <div className="space-y-1.5 text-xs text-stone-600">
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
                  <span>Estimated Delivery</span>
                  <span className="font-medium text-stone-900">
                    {shippingFee === 0 ? <strong className="text-emerald-700">FREE</strong> : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="border-t border-stone-100 pt-2 flex justify-between text-sm font-bold text-stone-950">
                  <span>Total Amount</span>
                  <span className="text-base text-stone-950">{formatPrice(finalTotal)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <button
                onClick={handleProceedCheckout}
                className="w-full py-3.5 bg-black hover:bg-stone-900 text-[#F5E6D3] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 group"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <p className="text-[11px] text-center text-stone-400 flex items-center justify-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Secure Checkout & German Precision Quality Guarantee</span>
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default CartDrawer;

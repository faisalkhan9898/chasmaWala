import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import Swal from 'sweetalert2';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cw_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [coupon, setCoupon] = useState(() => {
    const saved = localStorage.getItem('cw_coupon');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('cw_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (coupon) {
      localStorage.setItem('cw_coupon', JSON.stringify(coupon));
    } else {
      localStorage.removeItem('cw_coupon');
    }
  }, [coupon]);

  const addToCart = (product, colorVariant, lensOption, prescription, quantity = 1) => {
    const itemColor = colorVariant || product.colors?.[0] || { name: 'Standard', hex: '#111111' };
    const itemLens = lensOption || {
      id: 'frame_only',
      name: 'Frame Only (Demo Lenses)',
      price: 0,
      description: 'Standard factory demo lenses'
    };

    const cartItemId = `${product._id}-${itemColor.name}-${itemLens.id}-${Date.now()}`;

    const newItem = {
      cartItemId,
      product: product._id,
      productId: product._id,
      slug: product.slug,
      title: product.title,
      brand: product.brand,
      image: itemColor.images?.[0] || product.images?.[0] || '',
      color: itemColor,
      price: product.basePrice,
      originalPrice: product.originalPrice,
      quantity,
      lensOption: itemLens,
      prescription: prescription || { type: 'none' }
    };

    setCart((prev) => [...prev, newItem]);
    setIsCartOpen(true);

    Swal.fire({
      icon: 'success',
      title: 'Added to Bag',
      text: `${product.title} has been added.`,
      timer: 1800,
      showConfirmButton: false,
      toast: true,
      position: 'bottom-end'
    });
  };

  const removeFromCart = (cartItemId) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const updateQuantity = (cartItemId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: newQty } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
    setCoupon(null);
  };

  // Calculations
  const itemsSubtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const lensSubtotal = cart.reduce((sum, item) => sum + ((item.lensOption?.price || 0) * item.quantity), 0);
  const grossSubtotal = itemsSubtotal + lensSubtotal;

  const discountAmount = coupon ? coupon.discount : 0;
  const netSubtotal = Math.max(0, grossSubtotal - discountAmount);

  // Free shipping over ₹999
  const shippingFee = cart.length === 0 ? 0 : (netSubtotal >= 999 ? 0 : 99);
  const taxAmount = Math.round(netSubtotal * 0.12);
  const finalTotal = netSubtotal + shippingFee;
  const totalCartCount = cart.reduce((count, item) => count + item.quantity, 0);

  const applyCoupon = async (code) => {
    if (!code || code.trim() === '') return { success: false, message: 'Please enter a coupon code' };
    try {
      const res = await api.post('/coupons/validate', {
        code: code.trim(),
        cartTotal: grossSubtotal
      });
      setCoupon(res.data);
      Swal.fire({
        icon: 'success',
        title: 'Coupon Applied!',
        text: `You saved ₹${res.data.discount} with code ${res.data.code}`,
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid coupon code';
      Swal.fire({
        icon: 'error',
        title: 'Invalid Coupon',
        text: msg
      });
      return { success: false, message: msg };
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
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
        totalCartCount,
        coupon,
        applyCoupon,
        removeCoupon
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';
import Swal from 'sweetalert2';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('cw_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cw_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Sync with user's backend wishlist if logged in
  useEffect(() => {
    if (user?.token) {
      api.get('/auth/wishlist')
        .then((res) => {
          if (Array.isArray(res.data) && res.data.length > 0) {
            setWishlist(res.data);
          }
        })
        .catch(() => {});
    }
  }, [user]);

  const toggleWishlist = async (product) => {
    const exists = wishlist.some((item) => (item._id || item) === product._id);

    if (exists) {
      setWishlist((prev) => prev.filter((item) => (item._id || item) !== product._id));
      Swal.fire({
        icon: 'info',
        title: 'Removed from Wishlist',
        text: `${product.title} removed.`,
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'bottom-end'
      });
    } else {
      setWishlist((prev) => [...prev, product]);
      Swal.fire({
        icon: 'success',
        title: 'Saved to Wishlist',
        text: `${product.title} has been added to your favorites.`,
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'bottom-end'
      });
    }

    if (user?.token) {
      try {
        await api.post(`/auth/wishlist/${product._id}`);
      } catch (e) {
        // Silent fail
      }
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some((item) => (item._id || item) === productId);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isInWishlist,
        wishlistCount: wishlist.length
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => useContext(WishlistContext);

import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight, Trash2, ShoppingBag } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';

const Wishlist = () => {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="bg-[#FAF9F6] min-h-[70vh] flex items-center justify-center py-16 px-4">
        <div className="text-center max-w-md bg-white p-10 rounded-3xl border border-stone-200 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4 border border-red-100">
            <Heart className="w-8 h-8 fill-red-500" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-stone-900">Your Wishlist is Empty</h2>
          <p className="text-xs text-stone-500 mt-2 mb-6 leading-relaxed">
            Tap the heart icon on any optical frame or sunglasses to save your favorite silhouettes here.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center space-x-2 px-8 py-3.5 bg-stone-900 hover:bg-black text-[#F5E6D3] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md"
          >
            <span>Explore Eyewear</span>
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
            My Curated Favorites
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            {wishlist.length} saved eyewear design{wishlist.length > 1 ? 's' : ''}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs p-5 flex flex-col justify-between group hover:shadow-lg transition-all"
            >
              <div className="relative aspect-4/3 w-full bg-stone-50 rounded-2xl overflow-hidden mb-4">
                <img
                  src={item.images?.[0]}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  onClick={() => toggleWishlist(item)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-red-500 hover:bg-white shadow-xs"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <span className="text-[10px] uppercase font-bold text-[#A87938]">
                  {item.brand}
                </span>
                <Link to={`/product/${item.slug}`}>
                  <h3 className="font-serif text-base font-bold text-stone-900 group-hover:text-[#A87938] transition-colors truncate">
                    {item.title}
                  </h3>
                </Link>
                <p className="text-sm font-bold text-stone-900 mt-1">
                  {formatPrice(item.basePrice)}
                  {item.originalPrice > item.basePrice && (
                    <span className="text-xs text-stone-400 line-through ml-2 font-normal">
                      {formatPrice(item.originalPrice)}
                    </span>
                  )}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100 flex space-x-2">
                <button
                  onClick={() => addToCart(item)}
                  className="flex-1 py-2.5 bg-stone-900 hover:bg-black text-[#F5E6D3] text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center space-x-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Move to Bag</span>
                </button>
                <Link
                  to={`/product/${item.slug}`}
                  className="p-2.5 border border-stone-200 hover:border-stone-400 rounded-xl text-stone-700"
                  title="View Details"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Wishlist;

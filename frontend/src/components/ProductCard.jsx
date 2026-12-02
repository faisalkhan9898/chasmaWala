import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, Sparkles, Camera } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { formatPrice } from '../utils/helpers';
import RatingStars from './RatingStars';

const ProductCard = ({ product, onQuickView, onVirtualTryOn }) => {
  const { isInWishlist, toggleWishlist } = useWishlist();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const colors = product.colors || [];
  const activeColor = colors[selectedColorIdx] || { images: product.images };
  const currentImages = activeColor.images?.length > 0 ? activeColor.images : product.images;

  const primaryImage = currentImages[0] || 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80';
  const secondaryImage = currentImages[1] || product.images[1] || primaryImage;

  const isFavorited = isInWishlist(product._id);

  // Badge styling
  const badgeColors = {
    'Bestseller': 'bg-stone-900 text-amber-200 border-amber-300/30',
    'New Arrival': 'bg-stone-900 text-white border-stone-700',
    'Trending': 'bg-rose-950 text-rose-200 border-rose-800/40',
    'Blue Cut': 'bg-blue-950 text-blue-200 border-blue-800/40',
    'Limited Edition': 'bg-amber-900 text-amber-100 border-amber-600/40',
    'Sale': 'bg-red-800 text-white border-red-700'
  };

  return (
    <div
      className="group relative flex flex-col bg-white rounded-2xl border border-stone-200/80 overflow-hidden hover:shadow-xl hover:border-stone-300 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Area */}
      <div className="relative aspect-4/3 w-full bg-[#FBF9F6] overflow-hidden">
        
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
          {product.badge && (
            <span
              className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full shadow-xs border ${
                badgeColors[product.badge] || 'bg-stone-900 text-white'
              }`}
            >
              {product.badge}
            </span>
          )}
          {product.discountPercent > 0 && (
            <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-red-600 text-white w-fit shadow-xs">
              {product.discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all duration-200 ${
            isFavorited
              ? 'bg-red-50 text-red-500 shadow-sm'
              : 'bg-white/80 text-stone-500 hover:text-black hover:bg-white shadow-xs'
          }`}
          aria-label="Save to Wishlist"
        >
          <Heart
            className={`w-4 h-4 transition-transform duration-200 ${
              isFavorited ? 'fill-red-500 scale-110' : 'hover:scale-110'
            }`}
          />
        </button>

        {/* Clickable Image to PDP */}
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={isHovered && secondaryImage ? secondaryImage : primaryImage}
            alt={product.title}
            className="w-full h-full object-cover object-center transition-all duration-500 transform group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Hover Quick Actions Bar (always accessible on touch/mobile, hover-revealed on desktop) */}
        <div className="absolute bottom-2.5 sm:bottom-3 inset-x-2.5 sm:inset-x-3 z-10 flex items-center justify-center space-x-1.5 sm:space-x-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
          {onQuickView && (
            <button
              onClick={() => onQuickView(product)}
              className="flex-1 py-2 px-2.5 sm:px-3 bg-white/95 hover:bg-black hover:text-white text-stone-900 text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-lg shadow-md backdrop-blur-md transition-colors flex items-center justify-center space-x-1.5"
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">Quick View</span>
            </button>
          )}

          {onVirtualTryOn && (
            <button
              onClick={() => onVirtualTryOn(product)}
              className="p-2 bg-[#1A1A1A] hover:bg-[#C5A880] text-white hover:text-black rounded-lg shadow-md transition-colors shrink-0"
              title="Virtual 3D Mirror Try-On"
            >
              <Camera className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Ratings */}
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] uppercase tracking-widest font-bold text-[#A87938]">
              {product.brand}
            </span>
            <RatingStars rating={product.ratings?.average || 4.8} count={product.ratings?.count} size="xs" />
          </div>

          {/* Title */}
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-serif text-base font-bold text-stone-900 group-hover:text-[#A87938] transition-colors line-clamp-1">
              {product.title}
            </h3>
          </Link>

          {/* Short description or Shape pill */}
          <p className="text-xs text-stone-500 mt-1 line-clamp-1">
            {product.shortDescription || `${product.frameShape} • ${product.frameMaterial}`}
          </p>
        </div>

        {/* Color swatches & Price */}
        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
          {/* Color options */}
          <div className="flex items-center space-x-1.5">
            {colors.slice(0, 4).map((col, idx) => (
              <button
                key={col.name + idx}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedColorIdx(idx);
                }}
                className={`w-3.5 h-3.5 rounded-full border transition-all ${
                  selectedColorIdx === idx
                    ? 'ring-2 ring-stone-900 ring-offset-1 scale-110'
                    : 'border-stone-300 hover:scale-105'
                }`}
                style={{ backgroundColor: col.hex }}
                title={col.name}
              />
            ))}
            {colors.length > 4 && (
              <span className="text-[10px] text-stone-400 font-medium">
                +{colors.length - 4}
              </span>
            )}
          </div>

          {/* Pricing */}
          <div className="text-right">
            <span className="text-sm sm:text-base font-bold text-stone-950">
              {formatPrice(product.basePrice)}
            </span>
            {product.originalPrice > product.basePrice && (
              <span className="text-xs text-stone-400 line-through ml-1.5 font-normal">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

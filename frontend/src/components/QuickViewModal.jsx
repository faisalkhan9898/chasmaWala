import React, { useState } from 'react';
import { X, Check, ArrowRight, ShieldCheck, ShoppingBag, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice, formatShape, formatMaterial } from '../utils/helpers';
import RatingStars from './RatingStars';

const QuickViewModal = ({ product, isOpen, onClose, onOpenPrescription }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!isOpen || !product) return null;

  const colors = product.colors || [];
  const activeColor = colors[selectedColorIdx] || { images: product.images };
  const images = activeColor.images?.length > 0 ? activeColor.images : product.images;
  const currentImage = images[activeImageIdx] || images[0];

  const handleColorChange = (idx) => {
    setSelectedColorIdx(idx);
    setActiveImageIdx(0);
  };

  const handleQuickAdd = () => {
    addToCart(product, activeColor, null, null, quantity);
    onClose();
  };

  const handleCustomizeLenses = () => {
    onClose();
    if (onOpenPrescription) {
      onOpenPrescription(product, activeColor);
    } else {
      navigate(`/product/${product.slug}`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-stone-200">
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 text-stone-500 hover:text-black hover:bg-stone-100 transition-colors shadow-sm"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Gallery Left Column */}
            <div className="p-6 sm:p-8 bg-[#FAF8F5] flex flex-col justify-between border-b md:border-b-0 md:border-r border-stone-200">
              <div className="aspect-4/3 w-full rounded-2xl overflow-hidden bg-white border border-stone-200/80 shadow-xs mb-4 flex items-center justify-center">
                <img
                  src={currentImage}
                  alt={product.title}
                  className="w-full h-full object-cover transition-all duration-300"
                />
              </div>

              {/* Thumbnails */}
              {images.length > 1 && (
                <div className="flex space-x-2 overflow-x-auto pb-1">
                  {images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIdx(idx)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                        activeImageIdx === idx
                          ? 'border-[#C5A880] ring-2 ring-[#C5A880]/30'
                          : 'border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      <img src={img} alt="thumb" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Dimensions pill */}
              <div className="mt-4 pt-3 border-t border-stone-200 text-xs text-stone-500 flex items-center justify-between">
                <span>Dimensions: <strong>{product.frameDimensions?.lensWidth}-{product.frameDimensions?.bridgeWidth}-{product.frameDimensions?.templeLength} mm</strong></span>
                <span>Weight: <strong>{product.weight || '20g'}</strong></span>
              </div>
            </div>

            {/* Product Meta & Actions Right Column */}
            <div className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-widest font-extrabold text-[#B38E5A]">
                    {product.brand}
                  </span>
                  <RatingStars rating={product.ratings?.average || 4.8} count={product.ratings?.count} />
                </div>

                <h2 className="font-serif text-2xl font-bold text-stone-900 mb-2">
                  {product.title}
                </h2>

                {/* Price Display */}
                <div className="flex items-baseline space-x-3 mb-4">
                  <span className="text-2xl font-bold text-stone-950">
                    {formatPrice(product.basePrice)}
                  </span>
                  {product.originalPrice > product.basePrice && (
                    <>
                      <span className="text-sm text-stone-400 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                      <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                        {product.discountPercent}% OFF
                      </span>
                    </>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mb-6">
                  {product.description}
                </p>

                {/* Frame Specifications */}
                <div className="grid grid-cols-2 gap-2 text-xs py-3 border-y border-stone-100 mb-6 bg-stone-50/60 p-3 rounded-xl">
                  <div>
                    <span className="text-stone-400 block text-[10px] uppercase font-bold">Frame Shape</span>
                    <span className="font-semibold text-stone-800">{formatShape(product.frameShape)}</span>
                  </div>
                  <div>
                    <span className="text-stone-400 block text-[10px] uppercase font-bold">Material</span>
                    <span className="font-semibold text-stone-800">{formatMaterial(product.frameMaterial)}</span>
                  </div>
                </div>

                {/* Color Swatches */}
                <div className="mb-6">
                  <label className="text-xs font-bold uppercase tracking-wider text-stone-700 block mb-2">
                    Select Color: <span className="font-medium text-stone-500">{activeColor.name}</span>
                  </label>
                  <div className="flex items-center space-x-3">
                    {colors.map((col, idx) => (
                      <button
                        key={col.name + idx}
                        onClick={() => handleColorChange(idx)}
                        className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border text-xs transition-all ${
                          selectedColorIdx === idx
                            ? 'border-stone-900 bg-stone-900 text-white font-semibold shadow-xs'
                            : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/40"
                          style={{ backgroundColor: col.hex }}
                        />
                        <span>{col.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-3 pt-4 border-t border-stone-200">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={handleCustomizeLenses}
                    className="w-full py-3 px-4 bg-[#141414] hover:bg-black text-[#F5E6D3] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center space-x-2"
                  >
                    <span>Add Lenses / Power</span>
                  </button>

                  <button
                    onClick={handleQuickAdd}
                    className="w-full py-3 px-4 bg-white hover:bg-stone-50 text-stone-900 border border-stone-300 text-xs font-bold uppercase tracking-widest rounded-xl transition-colors flex items-center justify-center space-x-2"
                  >
                    <ShoppingBag className="w-4 h-4 text-stone-700" />
                    <span>Frame Only</span>
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs text-stone-500 pt-1">
                  <span className="flex items-center">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 mr-1" />
                    1-Year Warranty & Free Returns
                  </span>
                  <button
                    onClick={() => {
                      onClose();
                      navigate(`/product/${product.slug}`);
                    }}
                    className="font-bold text-[#A87938] hover:underline flex items-center"
                  >
                    View Full Details <ArrowRight className="w-3 h-3 ml-1" />
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;

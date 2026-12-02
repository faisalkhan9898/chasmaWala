import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight, Glasses } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { formatPrice } from '../utils/helpers';

const popularTags = [
  'Titanium',
  'Aviator',
  'Blue Cut',
  'Italian Acetate',
  'Ray-Ban',
  'Cat-Eye',
  'Round',
  'Wayfarer'
];

const SearchModal = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setSearchTerm('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await api.get(`/products?search=${encodeURIComponent(searchTerm.trim())}&limit=6`);
        setResults(res.data.products || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleSelectProduct = (slug) => {
    onClose();
    navigate(`/product/${slug}`);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onClose();
      navigate(`/shop?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div 
        className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <form onSubmit={handleSearchSubmit} className="relative flex items-center border-b border-stone-200 px-6 py-4">
          <Search className="w-6 h-6 text-stone-400 mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search eyewear by style, brand, material, shape (e.g. Titanium Aviator)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-base sm:text-lg text-stone-900 placeholder-stone-400 bg-transparent outline-none font-medium"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="p-1 text-stone-400 hover:text-stone-700 mr-2"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-stone-500 hover:text-black rounded-lg hover:bg-stone-100 transition-colors"
          >
            <span className="text-xs font-bold uppercase tracking-wider">ESC</span>
          </button>
        </form>

        {/* Popular Tags */}
        <div className="px-6 py-3 bg-stone-50 border-b border-stone-100 flex items-center space-x-2 overflow-x-auto text-xs">
          <span className="text-stone-500 font-semibold whitespace-nowrap">Popular:</span>
          {popularTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSearchTerm(tag)}
              className="px-3 py-1 bg-white border border-stone-200 hover:border-stone-400 text-stone-700 rounded-full transition-colors whitespace-nowrap text-xs font-medium"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results Area */}
        <div className="max-h-[60vh] overflow-y-auto p-6">
          {loading ? (
            <div className="flex items-center justify-center py-12 text-stone-400">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-stone-800 mr-3" />
              <span className="text-sm">Searching optical catalog...</span>
            </div>
          ) : results.length > 0 ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase tracking-wider font-bold text-stone-500">
                  Products ({results.length})
                </span>
                <button
                  onClick={handleSearchSubmit}
                  className="text-xs font-semibold text-[#B38E5A] hover:underline flex items-center"
                >
                  View all results <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {results.map((product) => (
                  <div
                    key={product._id}
                    onClick={() => handleSelectProduct(product.slug)}
                    className="flex items-center space-x-3 p-3 rounded-xl border border-stone-100 hover:border-[#C5A880] hover:bg-stone-50 transition-all cursor-pointer group"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.title}
                      className="w-16 h-16 object-cover rounded-lg bg-white shrink-0 border border-stone-200"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] uppercase tracking-wider font-bold text-[#B38E5A]">
                        {product.brand}
                      </p>
                      <h4 className="text-sm font-semibold text-stone-900 truncate group-hover:text-black">
                        {product.title}
                      </h4>
                      <p className="text-xs font-bold text-stone-800 mt-0.5">
                        {formatPrice(product.basePrice)}
                        <span className="ml-2 text-stone-400 line-through text-[11px] font-normal">
                          {formatPrice(product.originalPrice)}
                        </span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : searchTerm ? (
            <div className="text-center py-12">
              <Glasses className="w-12 h-12 text-stone-300 mx-auto mb-3" />
              <p className="text-base font-semibold text-stone-800">No matching frames found</p>
              <p className="text-xs text-stone-500 mt-1">
                Try searching for shapes like "Aviator", "Round", or categories like "Sunglasses".
              </p>
            </div>
          ) : (
            <div className="text-center py-10 text-stone-400">
              <p className="text-xs uppercase tracking-widest font-semibold text-stone-400 mb-2">
                Discover Precision Eyewear
              </p>
              <p className="text-sm text-stone-600">
                Type above to explore handcrafted frames, sunglasses, computer glasses & prescription lenses.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchModal;

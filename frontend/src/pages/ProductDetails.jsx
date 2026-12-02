import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Heart,
  Share2,
  Camera,
  ShieldCheck,
  Truck,
  RotateCcw,
  Glasses,
  Check,
  Star,
  ChevronRight,
  Info,
  Maximize2,
  Sparkles,
  Award,
  Plus,
  Minus,
  ShoppingBag,
  MessageCircle
} from 'lucide-react';
import api from '../services/api';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import RatingStars from '../components/RatingStars';
import ProductCard from '../components/ProductCard';
import VirtualTryOnModal from '../components/VirtualTryOnModal';
import PrescriptionModal from '../components/PrescriptionModal';
import { formatPrice, formatShape, formatMaterial, LENS_OPTIONS } from '../utils/helpers';
import Swal from 'sweetalert2';

const ProductDetails = () => {
  const { slugOrId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  // Gallery state
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  // Selected lens package
  const [selectedLens, setSelectedLens] = useState(LENS_OPTIONS[0]);
  const [quantity, setQuantity] = useState(1);

  // Modals
  const [tryOnOpen, setTryOnOpen] = useState(false);
  const [prescriptionOpen, setPrescriptionOpen] = useState(false);

  // Reviews state
  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  // Tabs
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'dimensions', 'lens_tech', 'reviews'

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/products/${slugOrId}`);
        setProduct(res.data.product);
        setRelated(res.data.related || []);
        setSelectedColorIdx(0);
        setActiveImageIdx(0);

        // Fetch reviews
        if (res.data.product?._id) {
          const revRes = await api.get(`/reviews/product/${res.data.product._id}`);
          setReviews(revRes.data || []);
        }
      } catch (err) {
        console.error('Error loading product details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [slugOrId]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-stone-900 mx-auto mb-4" />
        <p className="text-sm font-semibold text-stone-600">Loading master optical details...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <Glasses className="w-16 h-16 text-stone-300 mx-auto mb-4" />
        <h2 className="font-serif text-2xl font-bold text-stone-900">Product Not Found</h2>
        <p className="text-xs text-stone-500 mt-2">The requested frame could not be located in our catalog.</p>
        <Link to="/shop" className="mt-6 inline-block px-6 py-2.5 bg-black text-white text-xs font-bold uppercase rounded-xl">
          Return to Shop
        </Link>
      </div>
    );
  }

  const colors = product.colors || [];
  const activeColor = colors[selectedColorIdx] || { images: product.images, name: 'Default', hex: '#111' };
  const images = activeColor.images?.length > 0 ? activeColor.images : product.images;
  const currentImage = images[activeImageIdx] || images[0];

  const handleColorSelect = (idx) => {
    setSelectedColorIdx(idx);
    setActiveImageIdx(0);
  };

  const handleAddToCart = () => {
    if (selectedLens.id !== 'frame_only' && selectedLens.id !== 'zero_power_blue_cut') {
      // Prompt prescription modal
      setPrescriptionOpen(true);
    } else {
      addToCart(product, activeColor, selectedLens, { type: 'none' }, quantity);
    }
  };

  const handleBuyNow = () => {
    addToCart(product, activeColor, selectedLens, { type: 'none' }, quantity);
    navigate('/checkout');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.title,
        text: `Look at this luxury eyewear: ${product.title} on ChashmaWala`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      Swal.fire({
        icon: 'success',
        title: 'Link Copied',
        text: 'Product link copied to clipboard.',
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewForm.comment.trim()) return;
    setSubmittingReview(true);
    try {
      const res = await api.post(`/reviews/product/${product._id}`, {
        ...reviewForm,
        userName: user?.name || 'Verified Connoisseur'
      });
      setReviews([res.data, ...reviews]);
      setReviewForm({ rating: 5, title: '', comment: '' });
      Swal.fire({
        icon: 'success',
        title: 'Review Published',
        text: 'Thank you for sharing your optical experience!',
        timer: 2000,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Submission Error',
        text: err.response?.data?.message || 'Could not post review'
      });
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="text-xs text-stone-500 mb-6 flex flex-wrap items-center gap-1">
          <Link to="/" className="hover:text-black">Home</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-black capitalize">
            {product.category.replace('_', ' ')}
          </Link>
          <span>/</span>
          <span className="font-semibold text-stone-900 break-words">{product.title}</span>
        </div>

        {/* Top Product View: Gallery + Buy Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          
          {/* Gallery Area (Left 7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Main Stage Image */}
            <div className="relative aspect-4/3 w-full rounded-3xl overflow-hidden bg-white border border-stone-200 shadow-sm flex items-center justify-center group">
              <img
                src={currentImage}
                alt={product.title}
                className={`w-full h-full object-cover transition-transform duration-500 ${
                  isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                onClick={() => setIsZoomed(!isZoomed)}
              />

              {/* Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
                {product.badge && (
                  <span className="text-[11px] uppercase font-extrabold tracking-wider px-3 py-1 rounded-full bg-stone-900 text-amber-200 border border-amber-300/30 shadow-md">
                    {product.badge}
                  </span>
                )}
                {product.discountPercent > 0 && (
                  <span className="text-[11px] uppercase font-extrabold tracking-wider px-2.5 py-0.5 rounded-full bg-red-600 text-white shadow-md">
                    {product.discountPercent}% OFF
                  </span>
                )}
              </div>

              {/* Quick action buttons on stage */}
              <div className="absolute top-4 right-4 z-10 flex items-center space-x-2">
                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-full bg-white/90 hover:bg-white text-stone-700 hover:text-black shadow-md backdrop-blur-md transition-colors"
                  title="Share Eyewear"
                >
                  <Share2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-2.5 rounded-full backdrop-blur-md shadow-md transition-colors ${
                    isInWishlist(product._id)
                      ? 'bg-red-50 text-red-500'
                      : 'bg-white/90 hover:bg-white text-stone-700 hover:text-black'
                  }`}
                  title="Save to Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isInWishlist(product._id) ? 'fill-red-500' : ''}`} />
                </button>
              </div>

              {/* 3D Virtual Try-On Banner overlay button */}
              <div className="absolute bottom-4 inset-x-4 z-10 flex items-center justify-center">
                <button
                  onClick={() => setTryOnOpen(true)}
                  className="px-6 py-2.5 bg-black/85 hover:bg-black text-[#F5E6D3] text-xs font-bold uppercase tracking-widest rounded-full backdrop-blur-md border border-[#C5A880]/40 shadow-xl transition-all flex items-center space-x-2 group"
                >
                  <Camera className="w-4 h-4 text-[#C5A880] group-hover:scale-110 transition-transform" />
                  <span>Try In 3D Virtual Mirror</span>
                </button>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setActiveImageIdx(idx);
                      setIsZoomed(false);
                    }}
                    className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 bg-white shadow-xs ${
                      activeImageIdx === idx
                        ? 'border-[#C5A880] ring-2 ring-[#C5A880]/30 scale-105'
                        : 'border-stone-200 hover:border-stone-400 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Guarantees Box */}
            <div className="grid grid-cols-3 gap-3 p-4 bg-white rounded-2xl border border-stone-200 text-center text-xs text-stone-600">
              <div className="flex flex-col items-center space-y-1">
                <Award className="w-4 h-4 text-[#C5A880]" />
                <span className="font-semibold text-stone-900">German Optics</span>
                <span className="text-[10px] text-stone-400">Zeiss Surface Tech</span>
              </div>
              <div className="flex flex-col items-center space-y-1">
                <Truck className="w-4 h-4 text-[#C5A880]" />
                <span className="font-semibold text-stone-900">Free Express</span>
                <span className="text-[10px] text-stone-400">Delivery in 2-4 Days</span>
              </div>
              <div className="flex flex-col items-center space-y-1">
                <RotateCcw className="w-4 h-4 text-[#C5A880]" />
                <span className="font-semibold text-stone-900">14-Day Free</span>
                <span className="text-[10px] text-stone-400">Guaranteed Return</span>
              </div>
            </div>

          </div>

          {/* Buy Box & Customization Right Column (Right 5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Brand, Title & Rating */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs uppercase tracking-widest font-extrabold text-[#B38E5A]">
                    {product.brand}
                  </span>
                  <span className="text-xs text-stone-400">SKU: {product.sku}</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-950 leading-tight">
                  {product.title}
                </h1>

                <div className="flex items-center space-x-3 mt-3">
                  <RatingStars rating={product.ratings?.average || 4.8} count={product.ratings?.count} size="sm" />
                  <span className="text-xs text-stone-400">•</span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    ✓ In Stock & Ready to Calibrate
                  </span>
                </div>
              </div>

              {/* Price Calculation (Frame + Selected Lens) */}
              <div className="p-4 bg-white rounded-2xl border border-stone-200/90 shadow-xs">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-2xl sm:text-3xl font-extrabold text-stone-950">
                    {formatPrice(product.basePrice + (selectedLens.price || 0))}
                  </span>
                  {product.originalPrice > product.basePrice && (
                    <span className="text-sm sm:text-base text-stone-400 line-through font-normal">
                      {formatPrice(product.originalPrice + (selectedLens.price || 0))}
                    </span>
                  )}
                  {product.discountPercent > 0 && (
                    <span className="text-xs font-bold text-red-600 bg-red-50 px-2.5 py-0.5 rounded-full">
                      Save {formatPrice(product.originalPrice - product.basePrice)} ({product.discountPercent}% OFF)
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-stone-400 mt-1">
                  Inclusive of all taxes & luxury protective case with microfiber cloth.
                </p>
              </div>

              {/* Color Swatch Selector */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                  <span>Color Option:</span>
                  <span className="text-stone-500 font-medium">{activeColor.name}</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {colors.map((col, idx) => (
                    <button
                      key={col.name + idx}
                      onClick={() => handleColorSelect(idx)}
                      className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl border text-xs transition-all ${
                        selectedColorIdx === idx
                          ? 'border-stone-900 bg-stone-900 text-white font-semibold shadow-xs'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Frame Dimensions summary */}
              <div className="p-3.5 bg-stone-50 rounded-xl border border-stone-200 text-xs grid grid-cols-3 gap-2 text-center sm:text-left">
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase font-bold">Dimensions</span>
                  <span className="font-bold text-stone-900">
                    {product.frameDimensions?.lensWidth}-{product.frameDimensions?.bridgeWidth}-{product.frameDimensions?.templeLength} mm
                  </span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase font-bold">Shape</span>
                  <span className="font-bold text-stone-900">{formatShape(product.frameShape)}</span>
                </div>
                <div>
                  <span className="text-stone-400 block text-[10px] uppercase font-bold">Material</span>
                  <span className="font-bold text-stone-900">{formatMaterial(product.frameMaterial)}</span>
                </div>
              </div>

              {/* Lens Package Selection preview */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
                  <span>Selected Optical Lenses:</span>
                  <button
                    onClick={() => setPrescriptionOpen(true)}
                    className="text-[#A87938] hover:underline normal-case font-bold"
                  >
                    Change / Add Power
                  </button>
                </div>

                <div
                  onClick={() => setPrescriptionOpen(true)}
                  className="p-3.5 bg-white border border-[#C5A880] rounded-xl cursor-pointer hover:bg-stone-50 transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-stone-100 flex items-center justify-center text-stone-800">
                      <Glasses className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-stone-900">{selectedLens.name}</h4>
                      <p className="text-[11px] text-stone-500">{selectedLens.features?.[0]}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-stone-900">
                    {selectedLens.price === 0 ? 'Included' : `+${formatPrice(selectedLens.price)}`}
                  </span>
                </div>
              </div>

              {/* Quantity Stepper & Main CTAs */}
              <div className="space-y-3 pt-2">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="flex items-center justify-between sm:justify-start border border-stone-300 rounded-xl bg-white px-2 py-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-1.5 text-stone-500 hover:text-black"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 text-xs font-bold text-stone-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-1.5 text-stone-500 hover:text-black"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="flex-1 py-3.5 px-6 bg-stone-900 hover:bg-black text-[#F5E6D3] text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center space-x-2 group"
                  >
                    <ShoppingBag className="w-4 h-4 shrink-0" />
                    <span>Add to Bag • {formatPrice((product.basePrice + selectedLens.price) * quantity)}</span>
                  </button>
                </div>

                <button
                  onClick={handleBuyNow}
                  className="w-full py-3.5 px-6 bg-gradient-to-r from-[#DFBA73] to-[#C5A880] hover:from-[#C5A880] hover:to-[#9D7E4F] text-black text-xs font-extrabold uppercase tracking-widest rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Instant Buy Now</span>
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* Detailed Tabs: Overview, Dimensions & Fit, Lens Tech, Reviews */}
        <div className="bg-white rounded-3xl border border-stone-200/90 shadow-xs p-6 sm:p-10 mb-16">
          <div className="flex space-x-4 border-b border-stone-200 pb-4 overflow-x-auto">
            {[
              { id: 'overview', label: 'Overview & Craft' },
              { id: 'dimensions', label: 'Dimensions & Fit Guide' },
              { id: 'lens_tech', label: 'Lens Optics & Coatings' },
              { id: 'reviews', label: `Reviews (${reviews.length})` }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs font-bold uppercase tracking-wider pb-2 relative transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-black font-extrabold'
                    : 'text-stone-400 hover:text-stone-800'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C5A880] rounded-full" />
                )}
              </button>
            ))}
          </div>

          <div className="pt-6">
            {activeTab === 'overview' && (
              <div className="space-y-6 max-w-3xl text-stone-700 text-xs sm:text-sm leading-relaxed">
                <p>{product.description}</p>
                
                <h4 className="font-bold text-stone-900 text-sm uppercase tracking-wider pt-2">
                  Key Craft Highlights
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {product.features?.map((feat, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'dimensions' && (
              <div className="max-w-2xl space-y-6">
                <p className="text-xs text-stone-600">
                  Standard sizing designed to flatter medium to wide face profiles. Compare against your current comfortable frame.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200">
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Lens Width</span>
                    <span className="text-lg font-bold text-stone-900">{product.frameDimensions?.lensWidth || 52} mm</span>
                  </div>
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200">
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Bridge Width</span>
                    <span className="text-lg font-bold text-stone-900">{product.frameDimensions?.bridgeWidth || 18} mm</span>
                  </div>
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200">
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Temple Length</span>
                    <span className="text-lg font-bold text-stone-900">{product.frameDimensions?.templeLength || 145} mm</span>
                  </div>
                  <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200">
                    <span className="text-[10px] uppercase font-bold text-stone-400 block">Total Width</span>
                    <span className="text-lg font-bold text-stone-900">{product.frameDimensions?.frameWidth || 138} mm</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'lens_tech' && (
              <div className="space-y-4 max-w-3xl text-xs sm:text-sm text-stone-700 leading-relaxed">
                <p>
                  Every pair from ChashmaWala is customized with premium optical surfacing. Whether you choose single-vision, zero-power BluShield, or progressive multi-focals, our lenses include:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <h5 className="font-bold text-stone-900">Green Multi-Layer Anti-Glare (AR)</h5>
                    <p className="text-stone-500 mt-1">Cuts 99% of surface glare from car headlights, screens, and overhead lights.</p>
                  </div>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <h5 className="font-bold text-stone-900">Hydrophobic & Oleophobic Shield</h5>
                    <p className="text-stone-500 mt-1">Repels rainwater, oil, makeup smudges, and fingerprints with ease.</p>
                  </div>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <h5 className="font-bold text-stone-900">Certified UV400 Protection</h5>
                    <p className="text-stone-500 mt-1">Absorbs 100% of UVA and UVB wavelengths up to 400 nanometers.</p>
                  </div>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <h5 className="font-bold text-stone-900">Diamond Hard Scratch Armor</h5>
                    <p className="text-stone-500 mt-1">Thermally bonded dual-side lacquer prevents microscopic abrasive scratches.</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-8">
                {/* Write Review Form */}
                <form onSubmit={handleReviewSubmit} className="p-5 bg-stone-50 rounded-2xl border border-stone-200 max-w-xl space-y-3">
                  <h4 className="font-bold text-stone-900 text-xs uppercase tracking-wider">
                    Leave a Verified Review
                  </h4>

                  <div>
                    <label className="text-[11px] font-semibold text-stone-600 block mb-1">Your Rating:</label>
                    <div className="flex space-x-1 text-amber-400 cursor-pointer">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                          className={`w-5 h-5 ${star <= reviewForm.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Review Headline (e.g. Exceptional optics & fit)"
                      value={reviewForm.title}
                      onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg outline-none focus:border-stone-900 bg-white"
                      required
                    />
                  </div>

                  <div>
                    <textarea
                      placeholder="Share your experience wearing this frame and lenses..."
                      rows="3"
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                      className="w-full px-3 py-2 text-xs border border-stone-300 rounded-lg outline-none focus:border-stone-900 bg-white"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="px-5 py-2 bg-stone-900 text-white text-xs font-bold uppercase rounded-lg hover:bg-black transition-colors"
                  >
                    {submittingReview ? 'Posting...' : 'Submit Review'}
                  </button>
                </form>

                {/* Reviews List */}
                <div className="space-y-4">
                  {reviews.length === 0 ? (
                    <p className="text-xs text-stone-500">Be the first to review this handcrafted frame.</p>
                  ) : (
                    reviews.map((r, i) => (
                      <div key={i} className="p-4 border-b border-stone-100 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-stone-900">{r.userName}</span>
                          <RatingStars rating={r.rating} size="xs" showNumber={false} />
                        </div>
                        <h5 className="font-semibold text-xs text-stone-800">{r.title}</h5>
                        <p className="text-xs text-stone-600 leading-relaxed">{r.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products Carousel */}
        {related.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#B38E5A]">
                  Curated Pairings
                </span>
                <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">
                  You May Also Admire
                </h3>
              </div>
              <Link to={`/shop?category=${product.category}`} className="text-xs font-bold text-stone-900 hover:underline">
                View All Similar Frames
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((rel) => (
                <ProductCard key={rel._id} product={rel} />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Modals */}
      <VirtualTryOnModal
        product={product}
        isOpen={tryOnOpen}
        onClose={() => setTryOnOpen(false)}
      />

      <PrescriptionModal
        product={product}
        selectedColor={activeColor}
        isOpen={prescriptionOpen}
        onClose={() => setPrescriptionOpen(false)}
      />

    </div>
  );
};

export default ProductDetails;

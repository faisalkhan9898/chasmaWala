import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Camera,
  Sparkles,
  ShieldCheck,
  Eye,
  Truck,
  Crown,
  Monitor,
  Feather
} from 'lucide-react';

const categoryStripItems = [
  {
    id: 'eyeglasses',
    title: 'Eyeglasses',
    subtitle: 'Starting ₹1,499',
    tag: 'BOGO',
    image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=400&auto=format&fit=crop&q=80',
    link: '/shop?category=eyeglasses'
  },
  {
    id: 'sunglasses',
    title: 'Sunglasses',
    subtitle: 'UV400 Polarized',
    tag: 'TRENDING',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&auto=format&fit=crop&q=80',
    link: '/shop?category=sunglasses'
  },
  {
    id: 'computer_glasses',
    title: 'Screen Glasses',
    subtitle: 'Zero Power BluCut',
    tag: 'NEW',
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&auto=format&fit=crop&q=80',
    link: '/shop?category=computer_glasses'
  },
  {
    id: 'kids_eyewear',
    title: 'Kids Glasses',
    subtitle: 'Unbreakable TR90',
    tag: 'FLEX',
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&auto=format&fit=crop&q=80',
    link: '/shop?category=kids_eyewear'
  },
  {
    id: 'power_sun',
    title: 'Power Sunglasses',
    subtitle: 'Prescription Tints',
    tag: '',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&auto=format&fit=crop&q=80',
    link: '/shop?category=sunglasses&lensType=polarized'
  },
  {
    id: 'progressive',
    title: 'Progressive Lenses',
    subtitle: 'No-Line Multifocal',
    tag: 'PRO',
    image: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=400&auto=format&fit=crop&q=80',
    link: '/shop?lensType=progressive'
  }
];

const heroSlides = [
  {
    id: 'signature-campaign',
    eyebrow: 'SPRING / SUMMER 2026 CAMPAIGN',
    title: 'See the World in Style.',
    highlight: 'Discover eyewear that defines your personality.',
    description:
      'Hand-sculpted Mazzucchelli Italian bio-acetate & aerospace Japanese titanium paired with precision German anti-glare lenses.',
    offerBadge: 'BUY 1 GET 1 FREE • CODE: CHASHMA20',
    primaryCta: { label: 'Shop Now', link: '/shop' },
    secondaryCta: { label: 'Explore Collection', link: '/shop?category=sunglasses' },
    image:
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1800&auto=format&fit=crop&q=85',
    bgStyle: 'from-[#061529] via-[#0B2239]/90 to-[#0B2239]/25',
    accentColor: '#C5A880',
    badgeIcon: Sparkles
  },
  {
    id: 'gold-bogo',
    eyebrow: 'CHASHMAWALA GOLD MEMBERSHIP',
    title: 'Buy 1 Frame, Get 1 Free.',
    highlight: 'Valid on Eyeglasses, Sunglasses & BluShield™ Optics.',
    description:
      'Mix and match any two frames across 1,000+ international silhouettes. Includes complimentary 1.61 ultra-thin anti-glare upgrade.',
    offerBadge: 'FLAT 20% OFF + FREE LENSES • CHASHMA20',
    primaryCta: { label: 'Shop BOGO Collection', link: '/shop?badge=Bestseller' },
    secondaryCta: { label: 'Explore Eyeglasses', link: '/shop?category=eyeglasses' },
    image:
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1800&auto=format&fit=crop&q=85',
    bgStyle: 'from-[#120F0A] via-[#1C160D]/90 to-black/30',
    accentColor: '#E5C07B',
    badgeIcon: Crown
  },
  {
    id: 'air-titanium',
    eyebrow: 'CHASHMAWALA AIR • TITANIUM SERIES',
    title: 'Featherlight. Under 12 Grams.',
    highlight: 'Pure Japanese Beta-Titanium engineered for all-day comfort.',
    description:
      'Zero nose-bridge marks, hypoallergenic finish, and ultra-flexible drill-mount & full-rim architecture built to last a decade.',
    offerBadge: '1-YEAR UNCONDITIONAL WARRANTY',
    primaryCta: { label: 'Shop Titanium Air', link: '/shop?frameMaterial=titanium' },
    secondaryCta: { label: 'View New Arrivals', link: '/shop?sort=newest' },
    image:
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=1800&auto=format&fit=crop&q=85',
    bgStyle: 'from-[#14181F] via-[#1D2430]/90 to-[#14181F]/25',
    accentColor: '#D6B88D',
    badgeIcon: Feather
  },
  {
    id: 'blushield-screen',
    eyebrow: 'BLUSHIELD™ DIGITAL EYE PROTECTION',
    title: 'Block the Blue. Keep the Clarity.',
    highlight: 'Zero-Power & Prescription Computer Glasses from ₹1,999.',
    description:
      'Filters 45% of high-energy 415–455nm blue light with crystal-clear zero-yellow distortion lenses designed for long screen hours.',
    offerBadge: 'FREE ZERO-POWER BLU CUT LENSES',
    primaryCta: { label: 'Shop Screen Glasses', link: '/shop?category=computer_glasses' },
    secondaryCta: { label: 'Shop Kids BluCut', link: '/shop?category=kids_eyewear' },
    image:
      'https://images.unsplash.com/photo-1577803645773-f96470509666?w=1800&auto=format&fit=crop&q=85',
    bgStyle: 'from-[#041C24] via-[#082E3A]/90 to-[#041C24]/25',
    accentColor: '#5EEAD4',
    badgeIcon: Monitor
  }
];

const LenskartHeroBanner = ({ onLaunchTryOn }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const totalSlides = heroSlides.length;

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, totalSlides]);

  const goToNext = () => setCurrentSlide((prev) => (prev + 1) % totalSlides);
  const goToPrev = () => setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 50) goToNext();
    if (diff < -50) goToPrev();
  };

  return (
    <div className="w-full bg-white">
      {/* 1. LENSKART-STYLE TOP VISUAL CATEGORY STRIP */}
      <section className="bg-[#F4F5F7] border-b border-stone-200/80 py-3 sm:py-4">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex lg:grid lg:grid-cols-6 gap-2.5 sm:gap-3 overflow-x-auto pb-1 lg:pb-0 snap-x scrollbar-hide">
            {categoryStripItems.map((cat) => (
              <Link
                key={cat.id}
                to={cat.link}
                className="group min-w-[126px] sm:min-w-[160px] lg:min-w-0 snap-start bg-white rounded-xl p-2 sm:p-2.5 border border-stone-200/80 hover:border-[#C5A880] hover:shadow-md transition-all duration-300 flex flex-col items-center text-center relative"
              >
                {cat.tag && (
                  <span className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 z-10 text-[8px] sm:text-[9px] font-extrabold tracking-wider uppercase px-1.5 py-0.5 rounded bg-[#000042] text-[#F5D799] shadow-xs">
                    {cat.tag}
                  </span>
                )}
                <div className="w-full aspect-16/10 rounded-lg overflow-hidden bg-[#F8F7F4] mb-1.5 sm:mb-2">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500"
                    loading="eager"
                  />
                </div>
                <span className="text-[11px] sm:text-[13px] font-bold text-[#14142B] group-hover:text-[#9A743B] transition-colors leading-tight">
                  {cat.title}
                </span>
                <span className="text-[10px] text-stone-500 font-medium mt-0.5">
                  {cat.subtitle}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. LENSKART-STYLE FULL-WIDTH HERO CAROUSEL BANNER */}
      <section
        className="relative w-full overflow-hidden bg-[#0A0F1A] select-none group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Slides Track */}
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {heroSlides.map((slide) => {
            const BadgeIcon = slide.badgeIcon;
            return (
              <div
                key={slide.id}
                className="relative w-full shrink-0 min-h-[390px] sm:min-h-[480px] lg:min-h-[540px] flex items-center"
              >
                {/* Background Campaign Image */}
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />

                {/* Editorial Gradient Overlay (Left-weighted like Lenskart banners) */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${slide.bgStyle}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-black/20 sm:from-black/50 sm:via-transparent sm:to-black/15" />

                {/* Slide Content Container */}
                <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-14 lg:px-16 pt-10 pb-16 sm:py-16">
                  <div className="max-w-xl lg:max-w-2xl space-y-3 sm:space-y-5">
                    {/* Eyebrow Pill */}
                    <div className="inline-flex items-center space-x-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-white max-w-full">
                      <BadgeIcon
                        className="w-3.5 h-3.5 shrink-0"
                        style={{ color: slide.accentColor }}
                      />
                      <span className="truncate">{slide.eyebrow}</span>
                    </div>

                    {/* Main Campaign Heading */}
                    <h1 className="font-serif text-3xl sm:text-5xl lg:text-[58px] font-bold text-white leading-[1.1] tracking-tight">
                      {slide.title}
                    </h1>

                    {/* Highlight Subtitle */}
                    <p
                      className="text-sm sm:text-xl font-medium leading-snug"
                      style={{ color: slide.accentColor }}
                    >
                      {slide.highlight}
                    </p>

                    {/* Body Copy */}
                    <p className="text-xs sm:text-sm text-stone-200/90 max-w-lg leading-relaxed line-clamp-3 sm:line-clamp-none">
                      {slide.description}
                    </p>

                    {/* Promo Ribbon Pill */}
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-black/55 border border-white/15 text-[10px] sm:text-[11px] font-bold tracking-wider text-amber-200">
                      <span>★ {slide.offerBadge}</span>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                      <Link
                        to={slide.primaryCta.link}
                        className="px-6 sm:px-7 py-3 sm:py-3.5 bg-white hover:bg-[#C5A880] text-[#0D0D1A] hover:text-black text-xs font-extrabold uppercase tracking-widest rounded-lg transition-all shadow-lg flex items-center justify-center space-x-2 group/btn"
                      >
                        <span>{slide.primaryCta.label}</span>
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>

                      <div className="flex items-center gap-2.5 sm:gap-3">
                        <Link
                          to={slide.secondaryCta.link}
                          className="flex-1 sm:flex-none text-center px-4 sm:px-7 py-3 sm:py-3.5 bg-white/12 hover:bg-white/22 text-white border border-white/30 backdrop-blur-md text-[11px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest rounded-lg transition-all"
                        >
                          {slide.secondaryCta.label}
                        </Link>

                        {onLaunchTryOn && (
                          <button
                            type="button"
                            onClick={onLaunchTryOn}
                            className="px-4 sm:px-5 py-3 sm:py-3.5 bg-[#00BAC6]/90 hover:bg-[#00BAC6] text-[#041B1E] text-[11px] sm:text-xs font-extrabold uppercase tracking-wider rounded-lg transition-all shadow-lg flex items-center justify-center space-x-1.5 cursor-pointer shrink-0"
                          >
                            <Camera className="w-4 h-4" />
                            <span>3D Try-On</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Left Arrow Button (hidden on mobile where swipe + dots handle navigation cleanly) */}
        <button
          type="button"
          onClick={goToPrev}
          aria-label="Previous Banner"
          className="hidden sm:flex absolute left-4 lg:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-white/85 hover:bg-white text-stone-900 shadow-lg items-center justify-center transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
        </button>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={goToNext}
          aria-label="Next Banner"
          className="hidden sm:flex absolute right-4 lg:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-white/85 hover:bg-white text-stone-900 shadow-lg items-center justify-center transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
        </button>

        {/* Bottom Indicator Dots & Mobile Arrow Controls */}
        <div className="absolute bottom-4 sm:bottom-5 inset-x-0 z-20 flex items-center justify-center space-x-2.5 px-4">
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Previous Slide"
            className="sm:hidden w-7 h-7 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center mr-1"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {heroSlides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                currentSlide === idx
                  ? 'w-8 sm:w-9 bg-[#C5A880] shadow-sm'
                  : 'w-2 sm:w-2.5 bg-white/45 hover:bg-white/80'
              }`}
            />
          ))}

          <button
            type="button"
            onClick={goToNext}
            aria-label="Next Slide"
            className="sm:hidden w-7 h-7 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center ml-1"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 3. LENSKART-STYLE OMNI-CHANNEL VALUE & SERVICE STRIP */}
      <section className="bg-white border-b border-stone-200/80">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3.5 sm:py-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
            <button
              type="button"
              onClick={onLaunchTryOn}
              className="flex items-center space-x-2.5 sm:space-x-3 p-2.5 sm:p-3 rounded-xl bg-[#F8F9FB] hover:bg-[#F1F4F8] border border-stone-200/60 transition-colors text-left cursor-pointer"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#000042] text-[#00BAC6] flex items-center justify-center shrink-0">
                <Camera className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-extrabold text-[#14142B] truncate">3D Virtual Try-On</p>
                <p className="text-[10px] sm:text-[11px] text-stone-500 truncate">Try frames live on camera</p>
              </div>
            </button>

            <Link
              to="/contact"
              className="flex items-center space-x-2.5 sm:space-x-3 p-2.5 sm:p-3 rounded-xl bg-[#F8F9FB] hover:bg-[#F1F4F8] border border-stone-200/60 transition-colors"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#000042] text-[#E5C07B] flex items-center justify-center shrink-0">
                <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-extrabold text-[#14142B] truncate">Free Eye Checkup</p>
                <p className="text-[10px] sm:text-[11px] text-stone-500 truncate">14-point laser eye test</p>
              </div>
            </Link>

            <Link
              to="/shop?category=eyeglasses"
              className="flex items-center space-x-2.5 sm:space-x-3 p-2.5 sm:p-3 rounded-xl bg-[#F8F9FB] hover:bg-[#F1F4F8] border border-stone-200/60 transition-colors"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#000042] text-[#E5C07B] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-extrabold text-[#14142B] truncate">German Precision</p>
                <p className="text-[10px] sm:text-[11px] text-stone-500 truncate">100% UV400 & Anti-Glare</p>
              </div>
            </Link>

            <Link
              to="/shop"
              className="flex items-center space-x-2.5 sm:space-x-3 p-2.5 sm:p-3 rounded-xl bg-[#F8F9FB] hover:bg-[#F1F4F8] border border-stone-200/60 transition-colors"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#000042] text-[#00BAC6] flex items-center justify-center shrink-0">
                <Truck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] sm:text-xs font-extrabold text-[#14142B] truncate">Free Delivery</p>
                <p className="text-[10px] sm:text-[11px] text-stone-500 truncate">14-Day Free Returns</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. LENSKART-STYLE FULL-WIDTH SECONDARY RIBBON BANNER */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-5 sm:pt-6 pb-2">
        <Link
          to="/shop"
          className="group relative block rounded-2xl overflow-hidden bg-gradient-to-r from-[#000042] via-[#101840] to-[#1E150A] border border-stone-200 shadow-md hover:shadow-xl transition-all"
        >
          <div className="px-4 py-4 sm:px-10 sm:py-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4 text-center md:text-left">
              <div className="hidden sm:flex w-12 h-12 rounded-full bg-[#E5C07B]/20 border border-[#E5C07B]/40 items-center justify-center text-[#E5C07B] shrink-0">
                <Crown className="w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-[#E5C07B]">
                  ChashmaWala Gold Exclusive
                </p>
                <h2 className="font-serif text-lg sm:text-2xl lg:text-3xl font-bold text-white mt-0.5">
                  Buy 1 Get 1 Free + Complimentary Anti-Glare Lenses
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 shrink-0">
              <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/20 text-[11px] sm:text-xs font-mono font-bold text-[#F5D799]">
                CODE: CHASHMA20
              </span>
              <span className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-[#E5C07B] group-hover:bg-white text-black text-[11px] sm:text-xs font-extrabold uppercase tracking-wider transition-colors flex items-center space-x-1.5">
                <span>Unlock Offer</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </Link>
      </section>
    </div>
  );
};

export default LenskartHeroBanner;

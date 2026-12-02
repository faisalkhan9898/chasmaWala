import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Award,
  Truck,
  RotateCcw,
  Sparkles,
  Camera,
  Glasses,
  Sun,
  Monitor,
  Heart,
  ChevronRight,
  Star,
  Quote
} from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import VirtualTryOnModal from '../components/VirtualTryOnModal';
import PrescriptionModal from '../components/PrescriptionModal';
import LoadingSkeleton from '../components/LoadingSkeleton';
import LenskartHeroBanner from '../components/LenskartHeroBanner';

const categories = [
  {
    id: 'eyeglasses',
    name: 'Eyeglasses',
    desc: 'Handcrafted Italian bio-acetate & titanium optical frames',
    image: 'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=800&auto=format&fit=crop&q=80',
    link: '/shop?category=eyeglasses',
    icon: Glasses
  },
  {
    id: 'sunglasses',
    name: 'Sunglasses',
    desc: 'Polarized 100% UV400 lenses with scratch-proof shielding',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80',
    link: '/shop?category=sunglasses',
    icon: Sun
  },
  {
    id: 'computer_glasses',
    name: 'Computer Glasses',
    desc: 'BluShield™ high-energy blue ray blockers for screen clarity',
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?w=800&auto=format&fit=crop&q=80',
    link: '/shop?category=computer_glasses',
    icon: Monitor
  },
  {
    id: 'kids_eyewear',
    name: 'Kids Eyewear',
    desc: 'Unbreakable bendable Swiss TR90 frames with pinch-free fit',
    image: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&auto=format&fit=crop&q=80',
    link: '/shop?category=kids_eyewear',
    icon: Sparkles
  }
];

const instagramLooks = [
  {
    img: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80',
    tag: '@aditya.oberoi wearing The Riviera Aviator',
    product: 'The Riviera Aviator Gold Edition'
  },
  {
    img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80',
    tag: '@ananya_lifestyle with Soraya Cat-Eye',
    product: 'The Soraya Cat-Eye Silhouette'
  },
  {
    img: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&auto=format&fit=crop&q=80',
    tag: '@karan.architect in Milano Acetate',
    product: 'Milano Artisan Acetate Optical'
  },
  {
    img: 'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=600&auto=format&fit=crop&q=80',
    tag: '@tara_vogue with Saint-Tropez Oversized',
    product: 'The Saint-Tropez Oversized Square'
  }
];

const testimonials = [
  {
    name: 'Dr. Siddharth Kapoor',
    title: 'Senior Surgeon & Watch Collector',
    comment: 'The optics on ChashmaWala are astounding. I chose their German high-index progressive lenses with the Titanium frame. Light as a feather and perfectly aligned.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
  },
  {
    name: 'Meera Nambiar',
    title: 'Creative Director at Studio 9',
    comment: 'As someone who wears glasses 14 hours a day, the weight balance on their Italian acetate frames is superior to European fashion houses charging four times as much.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80'
  },
  {
    name: 'Aman Singhania',
    title: 'Fintech Founder',
    comment: 'Their 3D Virtual Mirror let me test 6 frames from my couch in Bangalore before ordering. Arrived with custom prescription within 48 hours. Incredible UX!',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
  }
];

const Home = () => {
  const navigate = useNavigate();
  const [collections, setCollections] = useState({
    bestsellers: [],
    newArrivals: [],
    trending: [],
    sunglasses: [],
    eyeglasses: []
  });
  const [loading, setLoading] = useState(true);

  // Modals state
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [virtualTryOnProduct, setVirtualTryOnProduct] = useState(null);
  const [prescriptionData, setPrescriptionData] = useState(null);

  // Tab filter for collection section
  const [activeTab, setActiveTab] = useState('bestsellers');

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const res = await api.get('/products/collections/home');
        setCollections(res.data);
      } catch (err) {
        console.error('Error fetching home collections', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const openPrescriptionModal = (product, color) => {
    setPrescriptionData({ product, color });
  };

  return (
    <div className="bg-[#FAF9F6]">
      
      {/* 1. LENSKART-INSPIRED CATEGORY STRIP & HERO CAMPAIGN CAROUSEL */}
      <LenskartHeroBanner
        onLaunchTryOn={() => {
          const sampleProduct =
            collections.bestsellers?.[0] ||
            collections.sunglasses?.[0] ||
            collections.eyeglasses?.[0];
          if (sampleProduct) {
            setVirtualTryOnProduct(sampleProduct);
          } else {
            navigate('/shop');
          }
        }}
      />

      {/* 2. SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#B38E5A]">
            Curated Categories
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-stone-900 mt-2">
            Engineered For Every Vision Need
          </h2>
          <p className="text-stone-500 text-xs sm:text-sm mt-2">
            From high-index prescription eyeglasses to ultra-polarized beach shades.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.id}
                to={cat.link}
                className="group relative h-52 sm:h-80 lg:h-96 rounded-2xl sm:rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col justify-end p-3.5 sm:p-6 border border-stone-200/60"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

                <div className="relative z-10 space-y-1 sm:space-y-2">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 backdrop-blur-md text-white flex items-center justify-center mb-0.5 sm:mb-1 group-hover:bg-[#C5A880] group-hover:text-black transition-colors">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <h3 className="font-serif text-base sm:text-xl font-bold text-white group-hover:text-[#F3E5D4] transition-colors leading-tight">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-stone-300 leading-snug line-clamp-2">
                    {cat.desc}
                  </p>
                  <span className="inline-flex items-center text-[11px] sm:text-xs font-bold text-[#C5A880] pt-0.5 sm:pt-1">
                    <span>Explore</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5 sm:ml-1 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. PROMOTIONAL SPLIT CAMPAIGN BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-stone-900 via-stone-850 to-stone-950 text-white p-8 sm:p-14 border border-stone-800 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full bg-[#C5A880]/20 text-[#C5A880] border border-[#C5A880]/30 text-xs font-extrabold uppercase tracking-widest inline-block">
                Exclusive Online Offer
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
                Buy 1 Frame, Get 1 Free <br />
                <span className="text-[#C5A880] italic font-normal">+ Free Anti-Glare Lenses</span>
              </h2>
              <p className="text-sm text-stone-300 leading-relaxed max-w-md">
                Select any two frames across eyeglasses or sunglasses. Use promo code <strong>CHASHMA20</strong> at checkout to redeem instantly.
              </p>
              <div className="pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center space-x-2 px-8 py-3.5 bg-white text-stone-950 hover:bg-[#C5A880] hover:text-black rounded-xl text-xs font-extrabold uppercase tracking-widest transition-colors shadow-lg"
                >
                  <span>Claim Promotion</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="relative aspect-16/10 rounded-2xl overflow-hidden border border-stone-800 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=1000&auto=format&fit=crop&q=80"
                alt="ChashmaWala Sunglasses Promotion"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#C5A880] border border-[#C5A880]/30">
                Code: CHASHMA20
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. BEST SELLING & NEW ARRIVALS TABBED SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-stone-200">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#B38E5A]">
              Craftsmanship Showcase
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
              Signature Collections
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center space-x-2 mt-4 md:mt-0 overflow-x-auto pb-2 md:pb-0">
            {[
              { id: 'bestsellers', label: 'Bestsellers' },
              { id: 'newArrivals', label: 'New Arrivals' },
              { id: 'trending', label: 'Trending' },
              { id: 'sunglasses', label: 'Sunglasses' },
              { id: 'eyeglasses', label: 'Optical Frames' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-stone-900 text-white shadow-md'
                    : 'bg-white text-stone-600 hover:text-black border border-stone-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <LoadingSkeleton count={8} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(collections[activeTab] || []).slice(0, 8).map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onQuickView={setQuickViewProduct}
                onVirtualTryOn={setVirtualTryOnProduct}
              />
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            to="/shop"
            className="inline-flex items-center space-x-2 px-8 py-3.5 bg-stone-900 hover:bg-black text-[#F5E6D3] rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all shadow-md group"
          >
            <span>View Complete Eyewear Gallery</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* 5. SHOP BY GENDER (MEN, WOMEN, KIDS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#B38E5A]">
            Tailored Proportions
          </span>
          <h2 className="font-serif text-3xl font-bold text-stone-900 mt-1">
            Shop By Silhouette
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {/* Men */}
          <Link
            to="/shop?gender=men"
            className="group relative h-72 sm:h-96 lg:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg flex flex-col justify-end p-6 sm:p-8"
          >
            <img
              src="https://images.unsplash.com/photo-1508296695146-257a814070b4?w=800&auto=format&fit=crop&q=80"
              alt="Men's Eyewear"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="relative z-10 space-y-1">
              <span className="text-xs uppercase tracking-widest font-bold text-[#C5A880]">Men’s Collection</span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">Chiseled & Structured</h3>
              <p className="text-xs text-stone-300">Titanium aviators, browlines & Havana acetates</p>
              <span className="inline-flex items-center text-xs font-bold text-white pt-2 group-hover:text-[#C5A880] transition-colors">
                Explore Men <ChevronRight className="w-4 h-4 ml-1" />
              </span>
            </div>
          </Link>

          {/* Women */}
          <Link
            to="/shop?gender=women"
            className="group relative h-72 sm:h-96 lg:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg flex flex-col justify-end p-6 sm:p-8"
          >
            <img
              src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80"
              alt="Women's Eyewear"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="relative z-10 space-y-1">
              <span className="text-xs uppercase tracking-widest font-bold text-[#C5A880]">Women’s Collection</span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">Grace & Drama</h3>
              <p className="text-xs text-stone-300">Cat-eyes, champagne rounds & oversized glamour</p>
              <span className="inline-flex items-center text-xs font-bold text-white pt-2 group-hover:text-[#C5A880] transition-colors">
                Explore Women <ChevronRight className="w-4 h-4 ml-1" />
              </span>
            </div>
          </Link>

          {/* Kids */}
          <Link
            to="/shop?gender=kids"
            className="group relative h-72 sm:h-96 lg:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg flex flex-col justify-end p-6 sm:p-8"
          >
            <img
              src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=800&auto=format&fit=crop&q=80"
              alt="Kids Eyewear"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="relative z-10 space-y-1">
              <span className="text-xs uppercase tracking-widest font-bold text-[#C5A880]">Junior Collection</span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">Bendable & Playproof</h3>
              <p className="text-xs text-stone-300">BPA-free Swiss TR90 & screen-safe BluCut optics</p>
              <span className="inline-flex items-center text-xs font-bold text-white pt-2 group-hover:text-[#C5A880] transition-colors">
                Explore Kids <ChevronRight className="w-4 h-4 ml-1" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 6. VIRTUAL MIRROR TRY-ON BANNER CALLOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="bg-[#141414] text-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-14 border border-stone-800 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
          <div className="space-y-4 max-w-xl">
            <div className="w-12 h-12 rounded-2xl bg-[#C5A880]/20 flex items-center justify-center text-[#C5A880]">
              <Camera className="w-6 h-6" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Try Any Frame On Your Face In 3D
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              No need to guess how a frame will look. Use your laptop or smartphone camera to activate our real-time Virtual Try-On mirror with 100% accurate scale and tilt calibration.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  if (collections.bestsellers?.[0]) {
                    setVirtualTryOnProduct(collections.bestsellers[0]);
                  }
                }}
                className="px-8 py-3.5 bg-gradient-to-r from-[#DFBA73] to-[#C5A880] text-black font-extrabold text-xs uppercase tracking-widest rounded-xl hover:opacity-90 transition-all shadow-lg flex items-center space-x-2"
              >
                <Camera className="w-4 h-4" />
                <span>Launch Virtual Mirror</span>
              </button>
            </div>
          </div>

          <div className="w-full lg:w-96 rounded-2xl overflow-hidden border border-stone-800 shadow-xl bg-stone-900 p-2">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80"
              alt="Virtual Try On Preview"
              className="w-full h-64 object-cover rounded-xl"
            />
            <div className="p-3 text-center text-xs text-stone-400">
              ⚡ Instant 3D face fitting • Zero downloads required
            </div>
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE CHASHMAWALA */}
      <section className="bg-white py-20 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#B38E5A]">
              The ChashmaWala Standard
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-2">
              Why Discerning Wearers Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-[#FAF9F6] border border-stone-200/80 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-stone-900 text-[#C5A880] flex items-center justify-center font-bold text-lg font-serif">
                01
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Mazzucchelli 1849 Italian Bio-Acetate
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Extracted from natural cotton and wood pulp, our cured cellulose acetate provides a warm organic touch, deep color translucency, and hypoallergenic comfort.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#FAF9F6] border border-stone-200/80 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-stone-900 text-[#C5A880] flex items-center justify-center font-bold text-lg font-serif">
                02
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                14-Point German Optical Laser Calibration
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Every prescription lens is surfaced and aligned to the exact millimeter of your Pupillary Distance (PD), ensuring zero distortion, aberration, or optical strain.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#FAF9F6] border border-stone-200/80 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-stone-900 text-[#C5A880] flex items-center justify-center font-bold text-lg font-serif">
                03
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                1-Year Unconditional Frame Guarantee
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                We stand behind our 5-barrel rivet hinges and aerospace titanium weldments. If anything fails under normal use within 365 days, we repair or replace it free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CUSTOMER TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#B38E5A]">
            Verified Perspectives
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-2">
            Loved By Over 50,000 Wearers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white border border-stone-200/80 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex text-amber-400 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-stone-200 mb-2" />
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed italic">
                  "{t.comment}"
                </p>
              </div>

              <div className="flex items-center space-x-3 pt-4 border-t border-stone-100">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border border-stone-200"
                />
                <div>
                  <h4 className="text-xs font-bold text-stone-900">{t.name}</h4>
                  <p className="text-[11px] text-stone-500">{t.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. INSTAGRAM LIFESTYLE GALLERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#B38E5A]">
              #ChashmaWalaLife
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
              Seen on the Streets of Style
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold uppercase tracking-wider text-stone-900 hover:text-[#C5A880] transition-colors"
          >
            Follow @ChashmaWala
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instagramLooks.map((look, i) => (
            <div key={i} className="group relative aspect-square rounded-2xl overflow-hidden bg-stone-100 shadow-xs">
              <img
                src={look.img}
                alt="Instagram Look"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                <p className="text-xs font-semibold">{look.tag}</p>
                <Link
                  to="/shop"
                  className="mt-1 text-[11px] font-bold text-[#C5A880] hover:underline flex items-center"
                >
                  Shop This Look <ArrowRight className="w-3 h-3 ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modals */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onOpenPrescription={openPrescriptionModal}
      />

      <VirtualTryOnModal
        product={virtualTryOnProduct}
        isOpen={!!virtualTryOnProduct}
        onClose={() => setVirtualTryOnProduct(null)}
      />

      <PrescriptionModal
        product={prescriptionData?.product}
        selectedColor={prescriptionData?.color}
        isOpen={!!prescriptionData}
        onClose={() => setPrescriptionData(null)}
      />

    </div>
  );
};

export default Home;

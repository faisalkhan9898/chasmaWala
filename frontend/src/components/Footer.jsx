import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Glasses, Mail, Phone, MapPin, ArrowRight, ShieldCheck, Award, Truck, RotateCcw, Heart } from 'lucide-react';
import Swal from 'sweetalert2';
import BrandLogo from './BrandLogo';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    Swal.fire({
      icon: 'success',
      title: 'Welcome to the ChashmaWala Circle!',
      text: 'Use code "CHASHMA20" at checkout for 20% off your first luxury frame.',
      confirmButtonColor: '#1A1A1A'
    });
    setEmail('');
  };

  return (
    <footer className="bg-[#111111] text-stone-300 pt-16 pb-10 border-t border-stone-800">
      
      {/* Brand Guarantees Ticker Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 mb-12 border-b border-stone-800/80">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-center text-[#C5A880] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-white">German Precision</h5>
              <p className="text-[11px] text-stone-400 mt-0.5">High-Index Zeiss optical surfacing</p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-center text-[#C5A880] shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-white">Free Express Shipping</h5>
              <p className="text-[11px] text-stone-400 mt-0.5">Complimentary across India on ₹999+</p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-center text-[#C5A880] shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-white">14-Day Free Returns</h5>
              <p className="text-[11px] text-stone-400 mt-0.5">Zero questions asked exchange</p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            <div className="w-11 h-11 rounded-2xl bg-stone-900 border border-stone-800 flex items-center justify-center text-[#C5A880] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-white">1-Year Warranty</h5>
              <p className="text-[11px] text-stone-400 mt-0.5">Comprehensive on all frames & hinges</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-16">
          
          {/* Brand Intro & Newsletter (2 cols) */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="inline-block">
              <BrandLogo variant="light" layout="stacked" className="items-start" />
            </Link>

            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed max-w-sm">
              <strong className="text-stone-200">ChashmaWala by Sai Optical</strong> brings the world’s most refined optical craft to modern eyewear connoisseurs. Hand-chiseled Mazzucchelli Italian bio-acetate, pure Japanese titanium, and precision-calibrated prescription lenses.
            </p>

            {/* Store Address & Phone */}
            <div className="space-y-1.5 text-xs text-stone-400 pt-1">
              <p className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                <span>Shop No. 3, Rajput Complex, Opp Pearl Avenue, Near Musa Residency, Silvassa Road, Dungra</span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A880] shrink-0" />
                <a href="tel:+919662618984" className="text-stone-200 hover:text-[#C5A880] font-semibold transition-colors">
                  +91 96626 18984
                </a>
              </p>
            </div>

            {/* Newsletter */}
            <div className="pt-2">
              <p className="text-xs uppercase tracking-wider font-bold text-stone-200 mb-2">
                Join The ChashmaWala Club
              </p>
              <form onSubmit={handleSubscribe} className="flex max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email for 20% off..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-stone-900 border border-stone-700 text-xs text-white placeholder-stone-500 rounded-l-xl focus:outline-none focus:border-[#C5A880]"
                  required
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#C5A880] hover:bg-[#a88a62] text-black text-xs font-bold uppercase tracking-wider rounded-r-xl transition-colors flex items-center"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </button>
              </form>
            </div>
          </div>

          {/* Eyewear Collections */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-4">
              Collections
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <Link to="/shop?category=eyeglasses" className="hover:text-white transition-colors">
                  Optical Eyeglasses
                </Link>
              </li>
              <li>
                <Link to="/shop?category=sunglasses" className="hover:text-white transition-colors">
                  Polarized Sunglasses
                </Link>
              </li>
              <li>
                <Link to="/shop?category=computer_glasses" className="hover:text-white transition-colors">
                  BluShield™ Computer Optics
                </Link>
              </li>
              <li>
                <Link to="/shop?category=kids_eyewear" className="hover:text-white transition-colors">
                  Kids Unbreakable TR90
                </Link>
              </li>
              <li>
                <Link to="/shop?frameMaterial=titanium" className="hover:text-white transition-colors">
                  Aerospace Titanium Series
                </Link>
              </li>
              <li>
                <Link to="/shop?badge=Bestseller" className="hover:text-white transition-colors">
                  Bestselling Classics
                </Link>
              </li>
            </ul>
          </div>

          {/* Shop by Gender & Style */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-4">
              Style & Fits
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <Link to="/shop?gender=men" className="hover:text-white transition-colors">
                  Men’s Frames
                </Link>
              </li>
              <li>
                <Link to="/shop?gender=women" className="hover:text-white transition-colors">
                  Women’s Silhouettes
                </Link>
              </li>
              <li>
                <Link to="/shop?frameShape=aviator" className="hover:text-white transition-colors">
                  Aviator Sunglasses
                </Link>
              </li>
              <li>
                <Link to="/shop?frameShape=wayfarer" className="hover:text-white transition-colors">
                  Havana Wayfarers
                </Link>
              </li>
              <li>
                <Link to="/shop?frameShape=cat_eye" className="hover:text-white transition-colors">
                  Sculptural Cat-Eye
                </Link>
              </li>
              <li>
                <Link to="/shop?frameShape=round" className="hover:text-white transition-colors">
                  Intellectual Round Frames
                </Link>
              </li>
            </ul>
          </div>

          {/* Concierge & Support */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-white mb-4">
              Concierge
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <Link to="/account" className="hover:text-white transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Book Free Eye Test
                </Link>
              </li>
              <li>
                <Link to="/account?tab=prescriptions" className="hover:text-white transition-colors">
                  Prescription Management
                </Link>
              </li>
              <li>
                <a href="https://wa.me/919662618984" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center text-emerald-400">
                  WhatsApp Optical Stylist
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Boutique Locations
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[#C5A880] transition-colors text-stone-500">
                  Staff / Admin Access
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Security */}
        <div className="pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2026 ChashmaWala by Sai Optical. All Rights Reserved.</p>
          <div className="flex items-center space-x-4">
            <span>🔒 256-Bit SSL Encrypted Payment</span>
            <span>•</span>
            <span>Razorpay • UPI • Visa • Mastercard</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;

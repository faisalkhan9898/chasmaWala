import React, { useState, useEffect } from 'react';
import { Sparkles, Truck, ShieldCheck, ChevronRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const messages = [
  { icon: Sparkles, text: 'Complimentary High-Index German Lenses on orders above ₹2,999 | Code: CHASHMA20' },
  { icon: Truck, text: 'Free Express Shipping Across India & 14-Day Guaranteed Returns' },
  { icon: ShieldCheck, text: '1-Year Warranty on All Titanium & Acetate Frames | UV400 Certified' }
];

const AnnouncementBar = () => {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % messages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = messages[currentIdx];
  const Icon = current.icon;

  return (
    <div className="bg-[#141414] text-[#E8DCC9] border-b border-[#2A2A2A] text-xs py-2 px-4 select-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="hidden lg:flex items-center space-x-6 text-[#999999]">
          <span className="flex items-center space-x-1 hover:text-white transition-colors cursor-pointer">
            <Phone className="w-3.5 h-3.5 text-[#C5A880]" />
            <span>Concierge: +91 98765 43210</span>
          </span>
          <span className="text-[#444444]">|</span>
          <Link to="/contact" className="hover:text-white transition-colors">
            Stores & Eye Test Centers
          </Link>
        </div>

        {/* Dynamic rotating message */}
        <div className="flex-1 flex items-center justify-center space-x-2 text-center transition-all duration-500">
          <Icon className="w-3.5 h-3.5 text-[#C5A880] animate-pulse shrink-0" />
          <span className="font-medium tracking-wide text-xs sm:text-[13px] text-gray-200">
            {current.text}
          </span>
        </div>

        <div className="hidden lg:flex items-center space-x-4 text-[#999999]">
          <span className="text-xs font-semibold tracking-wider text-[#C5A880]">🇮🇳 INR (₹)</span>
          <span className="text-[#444444]">|</span>
          <Link to="/account" className="hover:text-white transition-colors flex items-center space-x-1">
            <span>Track Order</span>
            <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementBar;

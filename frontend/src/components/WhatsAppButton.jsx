import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const WhatsAppButton = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const phone = '919662618984';
  const text = encodeURIComponent('Hello ChashmaWala by Sai Optical! I need assistance with choosing the right frame and prescription lenses.');
  const whatsappUrl = `https://wa.me/${phone}?text=${text}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center group">
      {/* Tooltip prompt */}
      {showTooltip && (
        <div className="hidden sm:flex items-center space-x-2 mr-3 bg-white text-stone-900 px-3.5 py-2 rounded-2xl shadow-xl border border-stone-200 text-xs animate-fade-in">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-medium">Need styling advice? Chat with an Optician</span>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-stone-400 hover:text-stone-700 p-0.5 ml-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-2xl hover:scale-105 transition-all duration-300"
        aria-label="WhatsApp Optical Stylist"
      >
        <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
      </a>
    </div>
  );
};

export default WhatsAppButton;

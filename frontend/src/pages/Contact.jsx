import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Calendar, MessageCircle, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import Swal from 'sweetalert2';

const boutiques = [
  {
    city: 'ChashmaWala by Sai Optical — Dungra',
    address: 'Shop No. 3, Rajput Complex, Opp Pearl Avenue, Near Musa Residency, Silvassa Road',
    pincode: 'Dungra',
    phone: '+91 96626 18984',
    hours: '10:00 AM - 9:00 PM (Daily)',
    services: 'Computerized Eye Testing, Prescription Eyeglasses & Sunglasses, Progressive & Blue-Cut Lenses, Frame Adjustments'
  }
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Dungra (Silvassa Road)',
    preferredDate: '',
    message: ''
  });

  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setBookingSuccess(true);
    Swal.fire({
      icon: 'success',
      title: 'Appointment Confirmed',
      text: `We have reserved your free optical consultation in ${formData.city}. Confirmation sent to ${formData.phone}.`,
      confirmButtonColor: '#1A1A1A'
    });
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#B38E5A]">
            Atelier & Concierge
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-stone-900 mt-2">
            Experience ChashmaWala In Person
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-2">
            Visit our optical boutiques for a complimentary 14-point digital eye examination and bespoke frame styling.
          </p>
        </div>

        {/* Contact Info Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          <div className="p-6 bg-white rounded-3xl border border-stone-200 text-center space-y-2 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-stone-900 text-[#C5A880] flex items-center justify-center mx-auto mb-2">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-base font-bold text-stone-900">Call Sai Optical</h3>
            <a href="tel:+919662618984" className="text-xs font-semibold text-stone-700 hover:text-black block">
              +91 96626 18984
            </a>
            <p className="text-[11px] text-stone-400">Available 10:00 AM - 9:00 PM</p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-stone-200 text-center space-y-2 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto mb-2">
              <MessageCircle className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-base font-bold text-stone-900">WhatsApp Optician</h3>
            <p className="text-xs font-semibold text-stone-700">+91 96626 18984</p>
            <a
              href="https://wa.me/919662618984"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-bold text-emerald-600 hover:underline inline-block pt-1"
            >
              Start Instant Chat →
            </a>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-stone-200 text-center space-y-2 shadow-xs">
            <div className="w-12 h-12 rounded-2xl bg-stone-900 text-[#C5A880] flex items-center justify-center mx-auto mb-2">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-base font-bold text-stone-900">Visit Our Store</h3>
            <p className="text-xs text-stone-600 leading-snug">
              Shop No. 3, Rajput Complex, Silvassa Road, Dungra
            </p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Rajput+Complex+Opp+Pearl+Avenue+Silvassa+Road+Dungra"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-bold text-[#A87938] hover:underline inline-block pt-1"
            >
              Get Directions →
            </a>
          </div>
        </div>

        {/* Studio Locations & Free Eye Test Appointment Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Boutiques (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-serif text-2xl font-bold text-stone-900 mb-2">
              Flagship Boutique Locations
            </h3>

            <div className="space-y-4">
              {boutiques.map((b, i) => (
                <div key={i} className="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif text-lg font-bold text-stone-900">{b.city}</h4>
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                      Open Today
                    </span>
                  </div>

                  <p className="text-xs text-stone-600 flex items-start space-x-2">
                    <MapPin className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                    <span>{b.address}, {b.pincode}</span>
                  </p>

                  <div className="flex flex-wrap gap-4 text-xs text-stone-500 pt-1">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-stone-400" />
                      <span>{b.hours}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Phone className="w-3.5 h-3.5 text-stone-400" />
                      <span>{b.phone}</span>
                    </span>
                  </div>

                  <p className="text-[11px] text-stone-400 border-t border-stone-100 pt-2">
                    Services: {b.services}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Book Appointment Form (5 cols) */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs sticky top-28 space-y-4">
              <span className="text-xs uppercase font-extrabold tracking-widest text-[#B38E5A]">
                Complimentary Service
              </span>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Book a Free Eye Test & Styling
              </h3>
              <p className="text-xs text-stone-500 leading-relaxed">
                Meet our certified optometrists for a computerized vision screening and facial morphology frame recommendation.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3 text-xs pt-2">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Aditya Oberoi"
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900"
                    required
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 96626 18984"
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-700 font-bold mb-1">Select Store *</label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 bg-white"
                    >
                      <option value="Dungra (Silvassa Road)">Dungra — Silvassa Road</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-700 font-bold mb-1">Preferred Date *</label>
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full px-3 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 bg-white"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">Special Notes / Requirements</label>
                  <textarea
                    rows="2"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="e.g. Interested in Titanium progressive frames..."
                    className="w-full px-3.5 py-2 border border-stone-300 rounded-xl outline-none focus:border-stone-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-stone-900 hover:bg-black text-[#F5E6D3] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Confirm Free Appointment</span>
                </button>

                <p className="text-[11px] text-stone-400 text-center flex items-center justify-center space-x-1 pt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>100% Free • Zero purchase obligation</span>
                </p>
              </form>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;

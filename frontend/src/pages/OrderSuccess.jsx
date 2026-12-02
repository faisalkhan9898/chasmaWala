import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Package,
  Truck,
  Printer,
  Glasses,
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  MessageCircle
} from 'lucide-react';
import api from '../services/api';
import { formatPrice } from '../utils/helpers';

const OrderSuccess = () => {
  const { idOrNumber } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Launch celebratory confetti
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 }
    });

    const fetchOrder = async () => {
      try {
        const res = await api.get(`/orders/${idOrNumber}`);
        setOrder(res.data);
      } catch (err) {
        console.error('Error fetching order', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [idOrNumber]);

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-stone-900 mx-auto mb-3" />
        <p className="text-xs text-stone-500 font-semibold">Generating order confirmation...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <h2 className="font-serif text-xl font-bold">Order Not Found</h2>
        <Link to="/" className="mt-4 inline-block text-xs font-bold text-stone-900 underline">
          Return to Home
        </Link>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const statusSteps = [
    { label: 'Confirmed', desc: 'Order received & registered' },
    { label: 'Lab - Lens Fitting', desc: 'Master optical surfacing' },
    { label: 'Quality Check', desc: '14-point laser inspection' },
    { label: 'Shipped', desc: 'Dispatched via Express Courier' },
    { label: 'Delivered', desc: 'Safely at your doorstep' }
  ];

  const currentStatusIdx = statusSteps.findIndex((s) => s.label === order.orderStatus);
  const activeStepIdx = currentStatusIdx >= 0 ? currentStatusIdx : 0;

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Celebration Card */}
        <div className="bg-white rounded-3xl border border-stone-200 p-8 sm:p-12 shadow-sm text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 border border-emerald-200 animate-scale-in">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <span className="text-xs uppercase font-extrabold tracking-widest text-[#B38E5A]">
            Thank You for Choosing ChashmaWala
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1 mb-2">
            Your Eyewear Order Is Confirmed
          </h1>

          <p className="text-xs sm:text-sm text-stone-500 max-w-lg mx-auto">
            Order Reference: <strong className="text-stone-900 font-mono">{order.orderNumber}</strong>. We have dispatched a confirmation email to <strong>{order.customerInfo?.email}</strong>.
          </p>

          {/* Quick Tracking Info */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-4 bg-stone-50 px-6 py-3 rounded-2xl border border-stone-200 text-xs text-stone-700">
            <span className="flex items-center">
              <Truck className="w-4 h-4 text-[#C5A880] mr-1.5" />
              Courier: <strong>{order.courierPartner || 'BlueDart Luxury Express'}</strong>
            </span>
            <span>•</span>
            <span>
              Tracking ID: <strong className="font-mono">{order.trackingNumber || 'BD-88219401IN'}</strong>
            </span>
          </div>
        </div>

        {/* Order Status Timeline Tracker */}
        <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs mb-8">
          <h3 className="font-serif text-lg font-bold text-stone-900 mb-6 flex items-center space-x-2">
            <Clock className="w-5 h-5 text-[#C5A880]" />
            <span>Optical Calibration & Delivery Timeline</span>
          </h3>

          <div className="relative flex flex-col md:flex-row justify-between gap-6">
            {statusSteps.map((step, idx) => {
              const isCompleted = idx <= activeStepIdx;
              const isCurrent = idx === activeStepIdx;

              return (
                <div key={step.label} className="flex-1 flex md:flex-col items-center md:text-center space-x-3 md:space-x-0 space-y-0 md:space-y-2">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                      isCompleted
                        ? 'bg-stone-900 text-[#C5A880]'
                        : 'bg-stone-100 text-stone-400 border border-stone-200'
                    } ${isCurrent ? 'ring-4 ring-[#C5A880]/30' : ''}`}
                  >
                    {idx + 1}
                  </div>
                  <div>
                    <h5 className={`text-xs font-bold ${isCompleted ? 'text-stone-900' : 'text-stone-400'}`}>
                      {step.label}
                    </h5>
                    <p className="text-[10px] text-stone-400 max-w-[130px] mx-auto hidden md:block">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Itemized Order Details & Address */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-8">
          
          {/* Items (8 cols) */}
          <div className="md:col-span-8 bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-4">
            <h3 className="font-serif text-base font-bold text-stone-900 pb-3 border-b border-stone-100">
              Purchased Eyewear
            </h3>

            <div className="space-y-4">
              {order.orderItems?.map((item, idx) => (
                <div key={idx} className="flex space-x-4 pb-4 border-b border-stone-100 last:border-0 last:pb-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-18 h-18 object-cover rounded-xl bg-stone-50 border border-stone-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase font-bold text-[#A87938]">
                      {item.brand}
                    </span>
                    <h4 className="font-serif text-sm font-bold text-stone-900">
                      {item.title}
                    </h4>
                    <p className="text-xs text-stone-500">
                      Color: {item.color?.name} • Qty: {item.quantity}
                    </p>

                    {item.lensOption && (
                      <p className="text-xs text-amber-900 bg-amber-50 px-2 py-0.5 rounded w-fit mt-1 font-medium">
                        Lens: {item.lensOption.name}
                      </p>
                    )}

                    {item.prescription && item.prescription.type === 'manual' && (
                      <p className="text-[11px] text-stone-500 mt-1">
                        Right (OD): SPH {item.prescription.od_sph} CYL {item.prescription.od_cyl} AXIS {item.prescription.od_axis} | Left (OS): SPH {item.prescription.os_sph} CYL {item.prescription.os_cyl} AXIS {item.prescription.os_axis} | PD: {item.prescription.pd}mm
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-stone-900 text-sm">
                      {formatPrice((item.price + (item.lensOption?.price || 0)) * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping Address & Pricing (4 cols) */}
          <div className="md:col-span-4 space-y-6">
            
            {/* Address */}
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs text-xs space-y-2">
              <h4 className="font-serif text-sm font-bold text-stone-900 flex items-center space-x-1.5 pb-2 border-b border-stone-100">
                <MapPin className="w-4 h-4 text-[#C5A880]" />
                <span>Shipping Destination</span>
              </h4>
              <p className="font-bold text-stone-900">{order.customerInfo?.fullName}</p>
              <p className="text-stone-600">{order.shippingAddress?.street}</p>
              {order.shippingAddress?.apartment && <p className="text-stone-600">{order.shippingAddress.apartment}</p>}
              <p className="text-stone-600">
                {order.shippingAddress?.city}, {order.shippingAddress?.state} - {order.shippingAddress?.pincode}
              </p>
              <p className="text-stone-500 pt-1">Phone: {order.customerInfo?.phone}</p>
            </div>

            {/* Pricing breakdown */}
            <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs text-xs space-y-2">
              <h4 className="font-serif text-sm font-bold text-stone-900 pb-2 border-b border-stone-100">
                Payment Summary
              </h4>
              <div className="flex justify-between text-stone-600">
                <span>Items Subtotal</span>
                <span>{formatPrice(order.pricing?.itemsPrice)}</span>
              </div>
              {order.pricing?.lensPriceTotal > 0 && (
                <div className="flex justify-between text-stone-600">
                  <span>Lens Customization</span>
                  <span>+{formatPrice(order.pricing?.lensPriceTotal)}</span>
                </div>
              )}
              {order.pricing?.discountPrice > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount</span>
                  <span>-{formatPrice(order.pricing?.discountPrice)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-600">
                <span>Shipping</span>
                <span>{order.pricing?.shippingPrice === 0 ? 'FREE' : formatPrice(order.pricing?.shippingPrice)}</span>
              </div>
              <div className="border-t border-stone-100 pt-2 flex justify-between font-bold text-sm text-stone-950">
                <span>Total Amount Paid</span>
                <span className="text-base text-stone-950">{formatPrice(order.pricing?.totalPrice)}</span>
              </div>
              <p className="text-[10px] text-stone-400 pt-1">
                Method: {order.paymentMethod?.toUpperCase()} • Status: {order.isPaid ? 'PAID' : 'PENDING'}
              </p>
            </div>

          </div>

        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-stone-200">
          <button
            onClick={handlePrint}
            className="px-5 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold rounded-xl transition-colors flex items-center space-x-2"
          >
            <Printer className="w-4 h-4" />
            <span>Print Official Optical Invoice</span>
          </button>

          <div className="flex items-center space-x-3">
            <a
              href="https://wa.me/919662618984"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition-colors flex items-center space-x-1.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Concierge Support</span>
            </a>

            <Link
              to="/shop"
              className="px-5 py-2.5 bg-stone-900 hover:bg-black text-white text-xs font-bold uppercase rounded-xl transition-colors"
            >
              Back to Catalog
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default OrderSuccess;

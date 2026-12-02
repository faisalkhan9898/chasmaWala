import React, { useState, useEffect } from 'react';
import { Plus, Tag, Trash2, Calendar, Check, X } from 'lucide-react';
import api from '../../services/api';
import { formatPrice } from '../../utils/helpers';
import Swal from 'sweetalert2';

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const [newCoupon, setNewCoupon] = useState({
    code: '',
    description: '',
    discountPercent: 20,
    minOrderValue: 1999,
    maxDiscount: 2000
  });

  const fetchCoupons = async () => {
    setLoading(true);
    try {
      const res = await api.get('/coupons');
      setCoupons(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/coupons', newCoupon);
      setCoupons([res.data, ...coupons]);
      setShowModal(false);
      setNewCoupon({
        code: '',
        description: '',
        discountPercent: 20,
        minOrderValue: 1999,
        maxDiscount: 2000
      });
      Swal.fire({
        icon: 'success',
        title: 'Coupon Created',
        text: `Promo code ${res.data.code} is now active.`,
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Error', text: err.response?.data?.message || 'Could not create coupon' });
    }
  };

  const handleDeleteCoupon = async (id, code) => {
    const confirm = await Swal.fire({
      title: `Delete coupon ${code}?`,
      text: 'Customers will no longer be able to apply this code.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626'
    });

    if (confirm.isConfirmed) {
      try {
        await api.delete(`/coupons/${id}`);
        setCoupons(coupons.filter((c) => c._id !== id));
      } catch (err) {
        Swal.fire({ icon: 'error', title: 'Error deleting coupon' });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-stone-800">
        <div>
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#C5A880]">
            Marketing & Incentives
          </span>
          <h1 className="font-serif text-3xl font-bold text-white mt-1">
            Promotional Coupons
          </h1>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-5 py-2.5 bg-[#C5A880] text-black text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#b0936b] transition-colors flex items-center space-x-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>New Promo Code</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {loading ? (
          <p className="text-xs text-stone-500 py-12 text-center col-span-3">Loading active coupons...</p>
        ) : coupons.length === 0 ? (
          <p className="text-xs text-stone-500 py-12 text-center col-span-3">No promotional coupons created yet.</p>
        ) : (
          coupons.map((c) => (
            <div key={c._id} className="bg-[#191919] rounded-3xl border border-stone-800 p-6 space-y-3 relative shadow-xs">
              <button
                onClick={() => handleDeleteCoupon(c._id, c.code)}
                className="absolute top-5 right-5 text-stone-500 hover:text-red-400 p-1"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-2">
                <Tag className="w-4 h-4 text-[#C5A880]" />
                <span className="font-mono font-bold text-base text-white tracking-wider">{c.code}</span>
              </div>

              <p className="text-xs text-stone-300 font-medium">{c.description || 'Promotional Discount'}</p>

              <div className="bg-stone-900 p-3 rounded-xl border border-stone-800 text-[11px] text-stone-400 space-y-1">
                <p>Discount: <strong className="text-white">{c.discountPercent}% OFF</strong> (Max {formatPrice(c.maxDiscount)})</p>
                <p>Min Order Value: <strong className="text-white">{formatPrice(c.minOrderValue)}</strong></p>
                <p>Redemptions: <strong className="text-white">{c.usageCount || 0} times</strong></p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative bg-[#1A1A1A] text-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-800 text-xs">
              <h3 className="font-serif text-lg font-bold text-white mb-4">Create Promo Code</h3>

              <form onSubmit={handleCreateCoupon} className="space-y-3">
                <div>
                  <label className="block text-stone-400 font-bold mb-1">Coupon Code *</label>
                  <input
                    type="text"
                    value={newCoupon.code}
                    onChange={(e) => setNewCoupon({ ...newCoupon, code: e.target.value.toUpperCase() })}
                    placeholder="e.g. LUXURY25"
                    className="w-full px-3 py-2 bg-[#141414] border border-stone-700 rounded-xl text-white outline-none font-mono uppercase font-bold"
                    required
                  />
                </div>

                <div>
                  <label className="block text-stone-400 font-bold mb-1">Description *</label>
                  <input
                    type="text"
                    value={newCoupon.description}
                    onChange={(e) => setNewCoupon({ ...newCoupon, description: e.target.value })}
                    placeholder="25% off on Titanium frames"
                    className="w-full px-3 py-2 bg-[#141414] border border-stone-700 rounded-xl text-white outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-400 font-bold mb-1">Discount %</label>
                    <input
                      type="number"
                      value={newCoupon.discountPercent}
                      onChange={(e) => setNewCoupon({ ...newCoupon, discountPercent: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-[#141414] border border-stone-700 rounded-xl text-white outline-none font-bold text-center"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-stone-400 font-bold mb-1">Min Order (₹)</label>
                    <input
                      type="number"
                      value={newCoupon.minOrderValue}
                      onChange={(e) => setNewCoupon({ ...newCoupon, minOrderValue: Number(e.target.value) })}
                      className="w-full px-3 py-2 bg-[#141414] border border-stone-700 rounded-xl text-white outline-none font-bold text-center"
                      required
                    />
                  </div>
                </div>

                <div className="flex space-x-2 pt-3 border-t border-stone-800">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 py-2 border border-stone-700 rounded-xl font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-[#C5A880] text-black rounded-xl font-extrabold uppercase"
                  >
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCoupons;

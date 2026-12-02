import React, { useState, useEffect } from 'react';
import { Search, Eye, Edit3, Truck, CheckCircle, Clock, X, Save } from 'lucide-react';
import api from '../../services/api';
import { formatPrice } from '../../utils/helpers';
import Swal from 'sweetalert2';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Selected Order for status update modal
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [trackingNumber, setTrackingNumber] = useState('');
  const [statusNote, setStatusNote] = useState('');
  const [updating, setUpdating] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      let url = '/orders?limit=100';
      if (statusFilter !== 'all') url += `&status=${statusFilter}`;
      if (searchTerm) url += `&search=${encodeURIComponent(searchTerm)}`;
      const res = await api.get(url);
      setOrders(res.data.orders || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [statusFilter]);

  const handleOpenModal = (ord) => {
    setSelectedOrder(ord);
    setNewStatus(ord.orderStatus);
    setTrackingNumber(ord.trackingNumber || '');
    setStatusNote('');
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      const res = await api.put(`/orders/${selectedOrder._id}/status`, {
        orderStatus: newStatus,
        trackingNumber,
        note: statusNote || `Status updated to ${newStatus}`
      });

      setOrders(orders.map((o) => (o._id === selectedOrder._id ? res.data : o)));
      setSelectedOrder(null);

      Swal.fire({
        icon: 'success',
        title: 'Status Updated',
        text: `Order status set to ${newStatus}`,
        timer: 1500,
        showConfirmButton: false,
        toast: true,
        position: 'top-end'
      });
    } catch (err) {
      Swal.fire({ icon: 'error', title: 'Error', text: err.response?.data?.message || 'Update failed' });
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-800">
        <div>
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#C5A880]">
            Fulfillment & Lab Dispatch
          </span>
          <h1 className="font-serif text-3xl font-bold text-white mt-1">
            Customer Orders & Lab Routing
          </h1>
        </div>

        <span className="text-xs font-semibold text-stone-400">
          Total Orders: <strong className="text-white">{orders.length}</strong>
        </span>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by order #, customer name, email, phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchOrders()}
            className="w-full pl-9 pr-4 py-2 bg-[#191919] border border-stone-800 rounded-xl text-xs text-white placeholder-stone-500 outline-none focus:border-[#C5A880]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 bg-[#191919] border border-stone-800 rounded-xl text-xs font-medium text-white outline-none cursor-pointer"
        >
          <option value="all">All Order Statuses</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Lab - Lens Fitting">Lab - Lens Fitting</option>
          <option value="Quality Check">Quality Check</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="bg-[#191919] rounded-3xl border border-stone-800 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-stone-300">
            <thead>
              <tr className="border-b border-stone-800 text-stone-500 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Order Ref</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Eyewear Items</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Fulfillment Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800">
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-stone-500">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#C5A880] mx-auto mb-2" />
                    Loading orders...
                  </td>
                </tr>
              ) : orders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-stone-500">
                    No orders matching criteria.
                  </td>
                </tr>
              ) : (
                orders.map((ord) => (
                  <tr key={ord._id} className="hover:bg-stone-850/60 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-white">
                      {ord.orderNumber}
                    </td>

                    <td className="py-3.5 px-4 text-stone-400">
                      {new Date(ord.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short'
                      })}
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-bold text-white">{ord.customerInfo?.fullName}</p>
                      <p className="text-[10px] text-stone-500">{ord.shippingAddress?.city}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="text-stone-300 font-medium">
                        {ord.orderItems?.length} item{ord.orderItems?.length > 1 ? 's' : ''}
                      </span>
                      <p className="text-[10px] text-stone-500 truncate max-w-xs">
                        {ord.orderItems?.[0]?.title}
                      </p>
                    </td>

                    <td className="py-3.5 px-4 font-bold text-white">
                      {formatPrice(ord.pricing?.totalPrice)}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        ord.orderStatus === 'Delivered'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : ord.orderStatus === 'Shipped'
                          ? 'bg-blue-950 text-blue-300 border border-blue-800'
                          : ord.orderStatus === 'Lab - Lens Fitting'
                          ? 'bg-purple-950 text-purple-300 border border-purple-800'
                          : 'bg-amber-950 text-amber-300 border border-amber-800'
                      }`}>
                        {ord.orderStatus}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleOpenModal(ord)}
                        className="px-3 py-1.5 bg-stone-800 hover:bg-[#C5A880] hover:text-black text-stone-200 rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5 ml-auto"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Manage</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manage Order Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setSelectedOrder(null)} />
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative bg-[#1A1A1A] text-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-stone-800 text-xs">
              
              <div className="flex items-center justify-between pb-4 border-b border-stone-800 mb-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#C5A880]">Manage Order</span>
                  <h3 className="font-serif text-lg font-bold text-white">{selectedOrder.orderNumber}</h3>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="p-1 text-stone-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items & Prescription Summary */}
              <div className="space-y-3 mb-6 max-h-48 overflow-y-auto pr-1">
                {selectedOrder.orderItems?.map((item, idx) => (
                  <div key={idx} className="p-3 bg-stone-900 rounded-xl border border-stone-800 flex items-start space-x-3">
                    <img src={item.image} alt={item.title} className="w-12 h-12 object-cover rounded-lg bg-stone-800 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-white truncate">{item.title}</h4>
                      <p className="text-[11px] text-stone-400">
                        {item.color?.name} • Qty {item.quantity} • {item.lensOption?.name || 'Frame Only'}
                      </p>
                      {item.prescription && item.prescription.type === 'manual' && (
                        <p className="text-[10px] text-amber-300 mt-1 font-mono">
                          OD: SPH {item.prescription.od_sph} CYL {item.prescription.od_cyl} AXIS {item.prescription.od_axis} | OS: SPH {item.prescription.os_sph} CYL {item.prescription.os_cyl} AXIS {item.prescription.os_axis} | PD: {item.prescription.pd}mm
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Status Update Form */}
              <form onSubmit={handleUpdateStatus} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-stone-400 font-bold mb-1">Update Status *</label>
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value)}
                      className="w-full px-3 py-2 bg-[#141414] border border-stone-700 rounded-xl text-white outline-none font-bold"
                    >
                      <option value="Confirmed">Confirmed</option>
                      <option value="Lab - Lens Fitting">Lab - Lens Fitting</option>
                      <option value="Quality Check">Quality Check</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-stone-400 font-bold mb-1">Courier Tracking ID</label>
                    <input
                      type="text"
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      placeholder="BD-88219401IN"
                      className="w-full px-3 py-2 bg-[#141414] border border-stone-700 rounded-xl text-white outline-none font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-400 font-bold mb-1">Status Note (Shown to customer)</label>
                  <input
                    type="text"
                    value={statusNote}
                    onChange={(e) => setStatusNote(e.target.value)}
                    placeholder="e.g. Lenses calibrated and aligned by Senior Optician"
                    className="w-full px-3 py-2 bg-[#141414] border border-stone-700 rounded-xl text-white outline-none"
                  />
                </div>

                <div className="flex justify-end space-x-2 pt-2 border-t border-stone-800">
                  <button
                    type="button"
                    onClick={() => setSelectedOrder(null)}
                    className="px-4 py-2 border border-stone-700 text-stone-300 font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={updating}
                    className="px-6 py-2 bg-[#C5A880] text-black font-extrabold uppercase rounded-xl hover:bg-[#b0936b] transition-colors flex items-center space-x-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{updating ? 'Saving...' : 'Update Order'}</span>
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

export default AdminOrders;

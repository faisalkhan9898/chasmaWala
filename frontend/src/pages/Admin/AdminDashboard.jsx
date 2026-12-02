import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShoppingBag,
  Glasses,
  Users,
  AlertTriangle,
  ArrowRight,
  Clock,
  CheckCircle2,
  TrendingUp,
  Layers
} from 'lucide-react';
import api from '../../services/api';
import { formatPrice } from '../../utils/helpers';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/admin/dashboard');
        setStats(res.data);
      } catch (err) {
        console.error('Error fetching admin dashboard', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#C5A880] mx-auto mb-3" />
        <p className="text-xs text-stone-400 font-semibold">Aggregating store metrics...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-800">
        <div>
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#C5A880]">
            Executive Portal
          </span>
          <h1 className="font-serif text-3xl font-bold text-white mt-1">
            ChashmaWala Performance Analytics
          </h1>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            to="/admin/products/new"
            className="px-4 py-2.5 bg-[#C5A880] text-black text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#b0936b] transition-colors"
          >
            + Add New Eyewear
          </Link>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Total Revenue */}
        <div className="bg-[#191919] p-6 rounded-3xl border border-stone-800 space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-bold uppercase tracking-wider">Gross Revenue</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-[#C5A880] flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            {formatPrice(stats?.totalRevenue || 0)}
          </h3>
          <p className="text-[11px] text-emerald-400 font-semibold flex items-center">
            <TrendingUp className="w-3.5 h-3.5 mr-1" />
            +18.4% vs last cycle
          </p>
        </div>

        {/* Total Orders */}
        <div className="bg-[#191919] p-6 rounded-3xl border border-stone-800 space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-bold uppercase tracking-wider">Total Orders</span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            {stats?.totalOrders || 0}
          </h3>
          <p className="text-[11px] text-stone-400">Orders placed & fulfilled</p>
        </div>

        {/* Total Products */}
        <div className="bg-[#191919] p-6 rounded-3xl border border-stone-800 space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-bold uppercase tracking-wider">Catalog Frames</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <Glasses className="w-5 h-5" />
            </div>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            {stats?.totalProducts || 0}
          </h3>
          <p className="text-[11px] text-stone-400">Live styles in database</p>
        </div>

        {/* Total Customers */}
        <div className="bg-[#191919] p-6 rounded-3xl border border-stone-800 space-y-2">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-xs font-bold uppercase tracking-wider">Registered Clients</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            {stats?.totalCustomers || 0}
          </h3>
          <p className="text-[11px] text-stone-400">Active customer accounts</p>
        </div>

      </div>

      {/* Recent Orders & Low Stock Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Recent Orders (8 cols) */}
        <div className="lg:col-span-8 bg-[#191919] p-6 sm:p-8 rounded-3xl border border-stone-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-stone-800">
            <h3 className="font-serif text-lg font-bold text-white">
              Recent Customer Orders
            </h3>
            <Link to="/admin/orders" className="text-xs font-bold text-[#C5A880] hover:underline flex items-center">
              View All Orders <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-stone-300">
              <thead>
                <tr className="border-b border-stone-800 text-stone-500 uppercase font-bold text-[10px]">
                  <th className="py-2.5 px-3">Order #</th>
                  <th className="py-2.5 px-3">Customer</th>
                  <th className="py-2.5 px-3">Amount</th>
                  <th className="py-2.5 px-3">Payment</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800">
                {stats?.recentOrders?.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-6 text-center text-stone-500">
                      No customer orders yet
                    </td>
                  </tr>
                ) : (
                  stats?.recentOrders?.map((ord) => (
                    <tr key={ord._id} className="hover:bg-stone-850 transition-colors">
                      <td className="py-3 px-3 font-mono font-bold text-white">
                        <Link to="/admin/orders" className="hover:text-[#C5A880]">
                          {ord.orderNumber}
                        </Link>
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-medium text-white">{ord.customerInfo?.fullName}</p>
                        <p className="text-[10px] text-stone-500">{ord.customerInfo?.phone}</p>
                      </td>
                      <td className="py-3 px-3 font-bold text-white">
                        {formatPrice(ord.pricing?.totalPrice)}
                      </td>
                      <td className="py-3 px-3 uppercase text-[10px] text-stone-400">
                        {ord.paymentMethod}
                      </td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          ord.orderStatus === 'Delivered'
                            ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                            : ord.orderStatus === 'Shipped'
                            ? 'bg-blue-950 text-blue-300 border border-blue-800'
                            : 'bg-amber-950 text-amber-300 border border-amber-800'
                        }`}>
                          {ord.orderStatus}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Watch & Category Breakdown (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Low Stock */}
          <div className="bg-[#191919] p-6 rounded-3xl border border-stone-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-stone-800">
              <h3 className="font-serif text-base font-bold text-white flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>Low Stock Notice</span>
              </h3>
              <span className="text-xs font-bold text-amber-400">
                {stats?.lowStockCount || 0} Frames
              </span>
            </div>

            <div className="space-y-3">
              {stats?.lowStockProducts?.length === 0 ? (
                <p className="text-xs text-stone-500 text-center py-4">All frames are adequately stocked.</p>
              ) : (
                stats?.lowStockProducts?.map((item) => (
                  <div key={item._id} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-stone-900 border border-stone-800">
                    <div className="flex items-center space-x-2.5 min-w-0">
                      <img src={item.images?.[0]} alt={item.title} className="w-10 h-10 object-cover rounded-lg bg-stone-800 shrink-0" />
                      <div className="truncate">
                        <p className="font-bold text-white truncate">{item.title}</p>
                        <p className="text-[10px] text-stone-400">{item.brand}</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-red-400 bg-red-950/60 px-2 py-0.5 rounded border border-red-900 shrink-0">
                      {item.stock} left
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Category Distribution */}
          <div className="bg-[#191919] p-6 rounded-3xl border border-stone-800 space-y-3 text-xs">
            <h4 className="font-serif text-sm font-bold text-white flex items-center space-x-1.5 pb-2 border-b border-stone-800">
              <Layers className="w-4 h-4 text-[#C5A880]" />
              <span>Inventory by Category</span>
            </h4>
            <div className="space-y-2">
              {stats?.categoryBreakdown?.map((cat) => (
                <div key={cat._id} className="flex items-center justify-between text-stone-300">
                  <span className="capitalize">{cat._id?.replace('_', ' ')}</span>
                  <span className="font-bold text-white">{cat.count} models</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;

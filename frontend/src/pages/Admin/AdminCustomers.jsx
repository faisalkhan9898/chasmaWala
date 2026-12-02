import React, { useState, useEffect } from 'react';
import { Users, Mail, Phone, Calendar, ShoppingBag } from 'lucide-react';
import api from '../../services/api';
import { formatPrice } from '../../utils/helpers';

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await api.get('/admin/customers');
        setCustomers(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCustomers();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-stone-800">
        <div>
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#C5A880]">
            User Directory
          </span>
          <h1 className="font-serif text-3xl font-bold text-white mt-1">
            Registered Clientele
          </h1>
        </div>
        <span className="text-xs text-stone-400 font-semibold">
          Total Registered: <strong className="text-white">{customers.length}</strong>
        </span>
      </div>

      <div className="bg-[#191919] rounded-3xl border border-stone-800 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-stone-300">
            <thead>
              <tr className="border-b border-stone-800 text-stone-500 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Client</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Phone</th>
                <th className="py-3 px-4">Joined Date</th>
                <th className="py-3 px-4">Orders Placed</th>
                <th className="py-3 px-4 text-right">Lifetime Spend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800">
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-stone-500">
                    Loading customer directory...
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-stone-500">
                    No registered clients yet.
                  </td>
                </tr>
              ) : (
                customers.map((c) => (
                  <tr key={c._id} className="hover:bg-stone-850/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={c.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
                          alt={c.name}
                          className="w-9 h-9 rounded-full object-cover border border-stone-700 shrink-0"
                        />
                        <span className="font-bold text-white">{c.name}</span>
                      </div>
                    </td>

                    <td className="py-3 px-4 text-stone-400">{c.email}</td>

                    <td className="py-3 px-4 text-stone-400">{c.phone || '—'}</td>

                    <td className="py-3 px-4 text-stone-400">
                      {new Date(c.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </td>

                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded bg-stone-800 text-white font-bold">
                        {c.orderCount || 0} orders
                      </span>
                    </td>

                    <td className="py-3 px-4 text-right font-bold text-[#C5A880]">
                      {formatPrice(c.totalSpent || 0)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminCustomers;

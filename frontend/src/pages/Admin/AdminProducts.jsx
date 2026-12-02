import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit2, Trash2, Eye, Filter, Glasses } from 'lucide-react';
import api from '../../services/api';
import { formatPrice, formatCategory } from '../../utils/helpers';
import Swal from 'sweetalert2';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let url = '/products?limit=100';
      if (selectedCategory !== 'all') url += `&category=${selectedCategory}`;
      if (searchTerm) url += `&search=${encodeURIComponent(searchTerm)}`;
      const res = await api.get(url);
      setProducts(res.data.products || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  const handleDelete = async (id, title) => {
    const result = await Swal.fire({
      title: 'Delete Eyewear?',
      text: `Are you sure you wish to remove "${title}" from the catalog?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#444',
      confirmButtonText: 'Yes, Delete Frame'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/products/${id}`);
        setProducts(products.filter((p) => p._id !== id));
        Swal.fire({
          icon: 'success',
          title: 'Deleted',
          text: 'The frame has been removed.',
          timer: 1500,
          showConfirmButton: false,
          toast: true,
          position: 'top-end'
        });
      } catch (err) {
        Swal.fire({ icon: 'error', title: 'Delete Failed', text: err.response?.data?.message || 'Error deleting' });
      }
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-800">
        <div>
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#C5A880]">
            Catalog Management
          </span>
          <h1 className="font-serif text-3xl font-bold text-white mt-1">
            Eyewear Collection Inventory
          </h1>
        </div>

        <Link
          to="/admin/products/new"
          className="px-5 py-2.5 bg-[#C5A880] text-black text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#b0936b] transition-colors flex items-center space-x-1.5 shadow-md w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Eyewear</span>
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <form onSubmit={handleSearch} className="flex-1 relative">
          <Search className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by title, brand, sku, shape..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#191919] border border-stone-800 rounded-xl text-xs text-white placeholder-stone-500 outline-none focus:border-[#C5A880]"
          />
        </form>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 bg-[#191919] border border-stone-800 rounded-xl text-xs font-medium text-white outline-none cursor-pointer"
        >
          <option value="all">All Categories</option>
          <option value="eyeglasses">Eyeglasses</option>
          <option value="sunglasses">Sunglasses</option>
          <option value="computer_glasses">Computer Glasses</option>
          <option value="kids_eyewear">Kids Eyewear</option>
        </select>
      </div>

      {/* Products Table */}
      <div className="bg-[#191919] rounded-3xl border border-stone-800 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-stone-300">
            <thead>
              <tr className="border-b border-stone-800 text-stone-500 uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Frame</th>
                <th className="py-3 px-4">Brand</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Base Price</th>
                <th className="py-3 px-4">Stock</th>
                <th className="py-3 px-4">Badge</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800">
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-stone-500">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#C5A880] mx-auto mb-2" />
                    Loading catalog frames...
                  </td>
                </tr>
              ) : products.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-stone-500">
                    No frames found. Click "Add New Eyewear" to create your first design.
                  </td>
                </tr>
              ) : (
                products.map((p) => (
                  <tr key={p._id} className="hover:bg-stone-850/60 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={p.images?.[0]}
                          alt={p.title}
                          className="w-12 h-12 object-cover rounded-xl bg-stone-900 border border-stone-800 shrink-0"
                        />
                        <div className="min-w-0">
                          <Link to={`/admin/products/edit/${p._id}`} className="font-bold text-white hover:text-[#C5A880] truncate block">
                            {p.title}
                          </Link>
                          <span className="text-[10px] text-stone-500 font-mono">{p.sku}</span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3 px-4 font-medium text-stone-300">{p.brand}</td>

                    <td className="py-3 px-4 capitalize text-stone-400">
                      {p.category.replace('_', ' ')}
                    </td>

                    <td className="py-3 px-4 font-bold text-white">
                      {formatPrice(p.basePrice)}
                      {p.originalPrice > p.basePrice && (
                        <span className="text-[10px] text-stone-500 line-through ml-1 font-normal">
                          {formatPrice(p.originalPrice)}
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        p.stock <= 10 ? 'bg-red-950 text-red-300 border border-red-800' : 'bg-emerald-950 text-emerald-300'
                      }`}>
                        {p.stock} units
                      </span>
                    </td>

                    <td className="py-3 px-4">
                      {p.badge ? (
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-stone-800 text-amber-200">
                          {p.badge}
                        </span>
                      ) : (
                        <span className="text-stone-600">—</span>
                      )}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Link
                          to={`/product/${p.slug}`}
                          target="_blank"
                          className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300"
                          title="View on site"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Link>
                        <Link
                          to={`/admin/products/edit/${p._id}`}
                          className="p-1.5 rounded-lg bg-stone-800 hover:bg-[#C5A880] hover:text-black text-stone-300 transition-colors"
                          title="Edit frame"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          onClick={() => handleDelete(p._id, p.title)}
                          className="p-1.5 rounded-lg bg-stone-800 hover:bg-red-600 hover:text-white text-stone-400 transition-colors"
                          title="Delete frame"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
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

export default AdminProducts;

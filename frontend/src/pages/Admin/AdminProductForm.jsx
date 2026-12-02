import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Save, Plus, Trash2, Image, Sparkles } from 'lucide-react';
import api from '../../services/api';
import Swal from 'sweetalert2';

const AdminProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    brand: 'ChashmaWala Signature',
    sku: `CW-${Math.floor(1000 + Math.random() * 9000)}`,
    description: '',
    shortDescription: '',
    category: 'eyeglasses',
    gender: 'unisex',
    frameShape: 'wayfarer',
    frameMaterial: 'italian_acetate',
    frameType: 'full_rim',
    weight: '20 grams',
    basePrice: 2999,
    originalPrice: 4999,
    stock: 50,
    badge: 'New Arrival',
    frameDimensions: {
      lensWidth: 52,
      bridgeWidth: 18,
      templeLength: 145,
      frameWidth: 138
    },
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80'
    ],
    colors: [
      {
        name: 'Monaco Black',
        hex: '#111111',
        images: ['https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80']
      }
    ],
    isFeatured: true,
    isBestSeller: false,
    isNewArrival: true,
    isTrending: false
  });

  const [newImageUrl, setNewImageUrl] = useState('');

  useEffect(() => {
    if (isEditing) {
      api.get(`/products/${id}`)
        .then((res) => {
          setFormData(res.data.product);
        })
        .catch((err) => {
          Swal.fire({ icon: 'error', title: 'Error', text: 'Could not load product' });
          navigate('/admin/products');
        })
        .finally(() => setLoading(false));
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleDimensionChange = (field, val) => {
    setFormData((prev) => ({
      ...prev,
      frameDimensions: {
        ...prev.frameDimensions,
        [field]: Number(val)
      }
    }));
  };

  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      setFormData((prev) => ({
        ...prev,
        images: [...prev.images, newImageUrl.trim()]
      }));
      setNewImageUrl('');
    }
  };

  const handleRemoveImage = (idx) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx)
    }));
  };

  const handleAddColor = () => {
    setFormData((prev) => ({
      ...prev,
      colors: [
        ...prev.colors,
        {
          name: 'Classic Havana',
          hex: '#5C381E',
          images: prev.images
        }
      ]
    }));
  };

  const handleRemoveColor = (idx) => {
    setFormData((prev) => ({
      ...prev,
      colors: prev.colors.filter((_, i) => i !== idx)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (isEditing) {
        await api.put(`/products/${id}`, formData);
        Swal.fire({
          icon: 'success',
          title: 'Product Updated',
          text: 'Changes saved successfully.',
          timer: 1500,
          showConfirmButton: false,
          toast: true,
          position: 'top-end'
        });
      } else {
        await api.post('/products', formData);
        Swal.fire({
          icon: 'success',
          title: 'Eyewear Created',
          text: 'New product added to catalog.',
          timer: 1500,
          showConfirmButton: false,
          toast: true,
          position: 'top-end'
        });
      }
      navigate('/admin/products');
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: err.response?.data?.message || 'Could not save product'
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#C5A880] mx-auto mb-2" />
        <p className="text-xs text-stone-400">Loading eyewear specifications...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Top Header */}
      <div className="flex items-center justify-between pb-6 border-b border-stone-800">
        <div className="flex items-center space-x-3">
          <Link
            to="/admin/products"
            className="p-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#C5A880]">
              Product Form
            </span>
            <h1 className="font-serif text-2xl font-bold text-white">
              {isEditing ? `Edit: ${formData.title}` : 'Add New Eyewear Style'}
            </h1>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={saving}
          className="px-6 py-2.5 bg-[#C5A880] text-black text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#b0936b] transition-colors flex items-center space-x-2"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Product'}</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 text-xs text-stone-300">
        
        {/* Core Specs */}
        <div className="bg-[#191919] p-6 rounded-3xl border border-stone-800 space-y-4">
          <h3 className="font-serif text-base font-bold text-white pb-2 border-b border-stone-800">
            Basic Frame Information
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-stone-400 font-bold mb-1">Product Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="The Riviera Aviator Gold Edition"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-stone-800 rounded-xl text-white outline-none focus:border-[#C5A880]"
                required
              />
            </div>

            <div>
              <label className="block text-stone-400 font-bold mb-1">Brand Name *</label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-stone-800 rounded-xl text-white outline-none focus:border-[#C5A880]"
                required
              />
            </div>

            <div>
              <label className="block text-stone-400 font-bold mb-1">SKU / Model Number *</label>
              <input
                type="text"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-stone-800 rounded-xl text-white outline-none focus:border-[#C5A880]"
                required
              />
            </div>

            <div>
              <label className="block text-stone-400 font-bold mb-1">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-stone-800 rounded-xl text-white outline-none"
              >
                <option value="eyeglasses">Eyeglasses</option>
                <option value="sunglasses">Sunglasses</option>
                <option value="computer_glasses">Computer Glasses</option>
                <option value="kids_eyewear">Kids Eyewear</option>
                <option value="reading_glasses">Reading Glasses</option>
              </select>
            </div>

            <div>
              <label className="block text-stone-400 font-bold mb-1">Gender *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-stone-800 rounded-xl text-white outline-none"
              >
                <option value="unisex">Unisex</option>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="kids">Kids</option>
              </select>
            </div>

            <div>
              <label className="block text-stone-400 font-bold mb-1">Frame Shape *</label>
              <select
                name="frameShape"
                value={formData.frameShape}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-stone-800 rounded-xl text-white outline-none"
              >
                <option value="aviator">Aviator</option>
                <option value="wayfarer">Wayfarer</option>
                <option value="round">Round</option>
                <option value="rectangle">Rectangle</option>
                <option value="cat_eye">Cat-Eye</option>
                <option value="geometric">Geometric</option>
                <option value="browline">Browline</option>
                <option value="hexagonal">Hexagonal</option>
                <option value="oval">Oval</option>
              </select>
            </div>

            <div>
              <label className="block text-stone-400 font-bold mb-1">Frame Material *</label>
              <select
                name="frameMaterial"
                value={formData.frameMaterial}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-stone-800 rounded-xl text-white outline-none"
              >
                <option value="italian_acetate">Italian Acetate</option>
                <option value="titanium">Japanese Titanium</option>
                <option value="stainless_steel">Stainless Steel</option>
                <option value="tr90">Swiss TR90</option>
                <option value="wood_finish">Wood Finish</option>
                <option value="mixed_metal">Mixed Metal Alloy</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-stone-400 font-bold mb-1">Short Description *</label>
              <input
                type="text"
                name="shortDescription"
                value={formData.shortDescription}
                onChange={handleChange}
                placeholder="Catchy one-line description"
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-stone-800 rounded-xl text-white outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-stone-400 font-bold mb-1">Full Description *</label>
              <textarea
                rows="4"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full px-3.5 py-2 bg-[#141414] border border-stone-800 rounded-xl text-white outline-none"
                required
              />
            </div>
          </div>
        </div>

        {/* Pricing & Inventory */}
        <div className="bg-[#191919] p-6 rounded-3xl border border-stone-800 space-y-4">
          <h3 className="font-serif text-base font-bold text-white pb-2 border-b border-stone-800">
            Pricing, Stock & Highlights
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-stone-400 font-bold mb-1">Base Price (₹) *</label>
              <input
                type="number"
                name="basePrice"
                value={formData.basePrice}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-stone-800 rounded-xl text-white outline-none font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-stone-400 font-bold mb-1">Original Price (₹) *</label>
              <input
                type="number"
                name="originalPrice"
                value={formData.originalPrice}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-stone-800 rounded-xl text-white outline-none font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-stone-400 font-bold mb-1">Inventory Stock *</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-stone-800 rounded-xl text-white outline-none font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-stone-400 font-bold mb-1">Product Badge</label>
              <select
                name="badge"
                value={formData.badge}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-[#141414] border border-stone-800 rounded-xl text-white outline-none"
              >
                <option value="">None</option>
                <option value="Bestseller">Bestseller</option>
                <option value="New Arrival">New Arrival</option>
                <option value="Trending">Trending</option>
                <option value="Limited Edition">Limited Edition</option>
                <option value="Blue Cut">Blue Cut</option>
                <option value="Sale">Sale</option>
              </select>
            </div>
          </div>
        </div>

        {/* Frame Dimensions (mm) */}
        <div className="bg-[#191919] p-6 rounded-3xl border border-stone-800 space-y-4">
          <h3 className="font-serif text-base font-bold text-white pb-2 border-b border-stone-800">
            Dimensions (in mm)
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-stone-400 font-bold mb-1">Lens Width</label>
              <input
                type="number"
                value={formData.frameDimensions?.lensWidth || 52}
                onChange={(e) => handleDimensionChange('lensWidth', e.target.value)}
                className="w-full px-3 py-2 bg-[#141414] border border-stone-800 rounded-xl text-center font-bold text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-stone-400 font-bold mb-1">Bridge Width</label>
              <input
                type="number"
                value={formData.frameDimensions?.bridgeWidth || 18}
                onChange={(e) => handleDimensionChange('bridgeWidth', e.target.value)}
                className="w-full px-3 py-2 bg-[#141414] border border-stone-800 rounded-xl text-center font-bold text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-stone-400 font-bold mb-1">Temple Length</label>
              <input
                type="number"
                value={formData.frameDimensions?.templeLength || 145}
                onChange={(e) => handleDimensionChange('templeLength', e.target.value)}
                className="w-full px-3 py-2 bg-[#141414] border border-stone-800 rounded-xl text-center font-bold text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-stone-400 font-bold mb-1">Total Frame Width</label>
              <input
                type="number"
                value={formData.frameDimensions?.frameWidth || 138}
                onChange={(e) => handleDimensionChange('frameWidth', e.target.value)}
                className="w-full px-3 py-2 bg-[#141414] border border-stone-800 rounded-xl text-center font-bold text-white outline-none"
              />
            </div>
          </div>
        </div>

        {/* Gallery Images */}
        <div className="bg-[#191919] p-6 rounded-3xl border border-stone-800 space-y-4">
          <h3 className="font-serif text-base font-bold text-white pb-2 border-b border-stone-800">
            High-Resolution Images
          </h3>

          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Paste Image URL (Unsplash or uploaded image link)..."
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              className="flex-1 px-3.5 py-2 bg-[#141414] border border-stone-800 rounded-xl text-white outline-none"
            />
            <button
              type="button"
              onClick={handleAddImage}
              className="px-4 py-2 bg-stone-800 text-white rounded-xl font-bold hover:bg-stone-700"
            >
              + Add Image
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            {formData.images?.map((img, idx) => (
              <div key={idx} className="relative aspect-4/3 rounded-xl overflow-hidden bg-stone-900 border border-stone-800 group">
                <img src={img} alt="preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => handleRemoveImage(idx)}
                  className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end space-x-3 pt-4">
          <Link
            to="/admin/products"
            className="px-6 py-3 border border-stone-700 text-stone-300 font-bold uppercase rounded-xl hover:bg-stone-800"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3 bg-[#C5A880] text-black font-extrabold uppercase rounded-xl hover:bg-[#b0936b] transition-colors"
          >
            {saving ? 'Saving...' : 'Save & Publish Product'}
          </button>
        </div>

      </form>

    </div>
  );
};

export default AdminProductForm;

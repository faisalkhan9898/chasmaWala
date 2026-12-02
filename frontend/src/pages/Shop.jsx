import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Filter, SlidersHorizontal, X, ChevronDown, Check, RotateCcw, LayoutGrid, Grid3X3, Glasses } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import VirtualTryOnModal from '../components/VirtualTryOnModal';
import PrescriptionModal from '../components/PrescriptionModal';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { formatCategory, formatShape, formatMaterial, formatPrice } from '../utils/helpers';

const filterOptionsConfig = {
  categories: [
    { id: 'eyeglasses', label: 'Eyeglasses' },
    { id: 'sunglasses', label: 'Sunglasses' },
    { id: 'computer_glasses', label: 'Computer Glasses' },
    { id: 'kids_eyewear', label: 'Kids Eyewear' }
  ],
  genders: [
    { id: 'men', label: 'Men' },
    { id: 'women', label: 'Women' },
    { id: 'unisex', label: 'Unisex' },
    { id: 'kids', label: 'Kids' }
  ],
  shapes: [
    { id: 'aviator', label: 'Aviator' },
    { id: 'wayfarer', label: 'Wayfarer' },
    { id: 'round', label: 'Round' },
    { id: 'rectangle', label: 'Rectangle' },
    { id: 'cat_eye', label: 'Cat-Eye' },
    { id: 'geometric', label: 'Geometric' },
    { id: 'browline', label: 'Browline' },
    { id: 'hexagonal', label: 'Hexagonal' }
  ],
  materials: [
    { id: 'italian_acetate', label: 'Italian Acetate' },
    { id: 'titanium', label: 'Japanese Titanium' },
    { id: 'stainless_steel', label: 'Stainless Steel' },
    { id: 'tr90', label: 'Swiss TR90' },
    { id: 'wood_finish', label: 'Wood Finish' }
  ],
  brands: [
    'ChashmaWala Signature',
    'ChashmaWala Atelier',
    'ChashmaWala Studio',
    'Ray-Ban',
    'Vogue Eyewear',
    'Gucci Inspired',
    'ChashmaWala Kids'
  ]
};

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [gridCols, setGridCols] = useState(4); // 3 or 4

  // Modals
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [virtualTryOnProduct, setVirtualTryOnProduct] = useState(null);
  const [prescriptionData, setPrescriptionData] = useState(null);

  // Read URL query params
  const categoryParam = searchParams.get('category') || '';
  const genderParam = searchParams.get('gender') || '';
  const brandParam = searchParams.get('brand') || '';
  const shapeParam = searchParams.get('frameShape') || '';
  const materialParam = searchParams.get('frameMaterial') || '';
  const badgeParam = searchParams.get('badge') || '';
  const searchParam = searchParams.get('search') || '';
  const sortParam = searchParams.get('sort') || 'popularity';
  const minPriceParam = searchParams.get('minPrice') || '';
  const maxPriceParam = searchParams.get('maxPrice') || '';

  const [priceRange, setPriceRange] = useState(maxPriceParam ? Number(maxPriceParam) : 10000);

  // Fetch products whenever params change
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams(searchParams);
        const res = await api.get(`/products?${queryParams.toString()}`);
        setProducts(res.data.products || []);
        setTotal(res.data.total || 0);
      } catch (err) {
        console.error('Error fetching shop products', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [searchParams]);

  // Update a single filter key in query params
  const updateFilter = (key, value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (!value) {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }
    setSearchParams(nextParams);
  };

  const toggleMultiFilter = (key, item) => {
    const current = searchParams.get(key) || '';
    const currentList = current ? current.split(',') : [];
    let updated;
    if (currentList.includes(item)) {
      updated = currentList.filter((x) => x !== item);
    } else {
      updated = [...currentList, item];
    }

    const nextParams = new URLSearchParams(searchParams);
    if (updated.length === 0) {
      nextParams.delete(key);
    } else {
      nextParams.set(key, updated.join(','));
    }
    setSearchParams(nextParams);
  };

  const clearAllFilters = () => {
    setSearchParams(new URLSearchParams());
    setPriceRange(10000);
  };

  const openPrescriptionModal = (product, color) => {
    setPrescriptionData({ product, color });
  };

  const activeFilterCount = [
    categoryParam,
    genderParam,
    brandParam,
    shapeParam,
    materialParam,
    badgeParam,
    searchParam,
    maxPriceParam
  ].filter(Boolean).length;

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Header Title */}
        <div className="mb-8">
          <div className="text-xs text-stone-500 mb-2 flex items-center space-x-1">
            <span className="hover:text-black cursor-pointer" onClick={() => navigate('/')}>Home</span>
            <span>/</span>
            <span className="font-semibold text-stone-900">
              {categoryParam ? formatCategory(categoryParam) : genderParam ? `${genderParam.toUpperCase()} Eyewear` : 'All Eyewear'}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-stone-200">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
                {searchParam
                  ? `Search Results for "${searchParam}"`
                  : categoryParam
                  ? formatCategory(categoryParam)
                  : genderParam
                  ? `${genderParam.charAt(0).toUpperCase() + genderParam.slice(1)}’s Optical Collection`
                  : 'All Luxury Frames & Sunglasses'}
              </h1>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                Showing {total} precision handcrafted optical and sunglass designs
              </p>
            </div>

            {/* Sorting & Grid Layout Toggle */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              {/* Grid toggle */}
              <div className="hidden lg:flex items-center space-x-1 border border-stone-200 rounded-lg p-1 bg-white">
                <button
                  onClick={() => setGridCols(3)}
                  className={`p-1.5 rounded transition-colors ${
                    gridCols === 3 ? 'bg-stone-900 text-white' : 'text-stone-400 hover:text-black'
                  }`}
                  title="3 Columns"
                >
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setGridCols(4)}
                  className={`p-1.5 rounded transition-colors ${
                    gridCols === 4 ? 'bg-stone-900 text-white' : 'text-stone-400 hover:text-black'
                  }`}
                  title="4 Columns"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>

              {/* Sort selector */}
              <div className="relative flex-1 sm:flex-none">
                <select
                  value={sortParam}
                  onChange={(e) => updateFilter('sort', e.target.value)}
                  className="w-full sm:w-auto px-3.5 sm:px-4 py-2.5 bg-white border border-stone-200 rounded-xl text-xs font-semibold text-stone-800 focus:outline-none focus:border-stone-900 cursor-pointer appearance-none pr-8"
                >
                  <option value="popularity">Sort: Most Popular</option>
                  <option value="newest">Sort: Newest Additions</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating">Top Customer Rated</option>
                </select>
                <ChevronDown className="w-4 h-4 text-stone-500 absolute right-2.5 top-3 pointer-events-none" />
              </div>

              {/* Mobile Filter Button */}
              <button
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden flex items-center justify-center space-x-1.5 px-4 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold uppercase tracking-wider shrink-0"
              >
                <Filter className="w-4 h-4" />
                <span>Filters {activeFilterCount > 0 && `(${activeFilterCount})`}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Tags */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider mr-1">Active:</span>
            {categoryParam && (
              <span className="inline-flex items-center text-xs px-3 py-1 bg-white border border-stone-300 rounded-full text-stone-800">
                {formatCategory(categoryParam)}
                <X className="w-3.5 h-3.5 ml-1.5 cursor-pointer text-stone-400 hover:text-black" onClick={() => updateFilter('category', '')} />
              </span>
            )}
            {genderParam && (
              <span className="inline-flex items-center text-xs px-3 py-1 bg-white border border-stone-300 rounded-full text-stone-800">
                Gender: {genderParam}
                <X className="w-3.5 h-3.5 ml-1.5 cursor-pointer text-stone-400 hover:text-black" onClick={() => updateFilter('gender', '')} />
              </span>
            )}
            {shapeParam && (
              <span className="inline-flex items-center text-xs px-3 py-1 bg-white border border-stone-300 rounded-full text-stone-800">
                Shape: {shapeParam}
                <X className="w-3.5 h-3.5 ml-1.5 cursor-pointer text-stone-400 hover:text-black" onClick={() => updateFilter('frameShape', '')} />
              </span>
            )}
            {materialParam && (
              <span className="inline-flex items-center text-xs px-3 py-1 bg-white border border-stone-300 rounded-full text-stone-800">
                Material: {materialParam}
                <X className="w-3.5 h-3.5 ml-1.5 cursor-pointer text-stone-400 hover:text-black" onClick={() => updateFilter('frameMaterial', '')} />
              </span>
            )}
            {brandParam && (
              <span className="inline-flex items-center text-xs px-3 py-1 bg-white border border-stone-300 rounded-full text-stone-800">
                Brand: {brandParam}
                <X className="w-3.5 h-3.5 ml-1.5 cursor-pointer text-stone-400 hover:text-black" onClick={() => updateFilter('brand', '')} />
              </span>
            )}

            <button
              onClick={clearAllFilters}
              className="text-xs font-bold text-red-600 hover:underline flex items-center ml-2"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1" />
              Reset All
            </button>
          </div>
        )}

        {/* Main Grid & Sidebar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Desktop Left Filter Sidebar */}
          <div className="hidden lg:block space-y-6">
            
            {/* Category Filter */}
            <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-3 pb-2 border-b border-stone-100">
                Category
              </h3>
              <div className="space-y-2 text-xs">
                {filterOptionsConfig.categories.map((cat) => {
                  const isChecked = categoryParam.includes(cat.id);
                  return (
                    <label key={cat.id} className="flex items-center space-x-2.5 cursor-pointer text-stone-700 hover:text-black">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleMultiFilter('category', cat.id)}
                        className="rounded border-stone-300 text-stone-900 focus:ring-0 accent-stone-900"
                      />
                      <span>{cat.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Gender Filter */}
            <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-3 pb-2 border-b border-stone-100">
                Gender
              </h3>
              <div className="space-y-2 text-xs">
                {filterOptionsConfig.genders.map((g) => {
                  const isChecked = genderParam.includes(g.id);
                  return (
                    <label key={g.id} className="flex items-center space-x-2.5 cursor-pointer text-stone-700 hover:text-black">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleMultiFilter('gender', g.id)}
                        className="rounded border-stone-300 text-stone-900 focus:ring-0 accent-stone-900"
                      />
                      <span>{g.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Frame Shape Filter */}
            <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-3 pb-2 border-b border-stone-100">
                Frame Shape
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {filterOptionsConfig.shapes.map((shape) => {
                  const isSelected = shapeParam.includes(shape.id);
                  return (
                    <button
                      key={shape.id}
                      onClick={() => toggleMultiFilter('frameShape', shape.id)}
                      className={`py-1.5 px-2.5 rounded-lg border text-center transition-all text-xs ${
                        isSelected
                          ? 'border-stone-900 bg-stone-900 text-white font-bold'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400'
                      }`}
                    >
                      {shape.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Frame Material Filter */}
            <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-3 pb-2 border-b border-stone-100">
                Material
              </h3>
              <div className="space-y-2 text-xs">
                {filterOptionsConfig.materials.map((mat) => {
                  const isChecked = materialParam.includes(mat.id);
                  return (
                    <label key={mat.id} className="flex items-center space-x-2.5 cursor-pointer text-stone-700 hover:text-black">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleMultiFilter('frameMaterial', mat.id)}
                        className="rounded border-stone-300 text-stone-900 focus:ring-0 accent-stone-900"
                      />
                      <span>{mat.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Brand Filter */}
            <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-3 pb-2 border-b border-stone-100">
                Brand
              </h3>
              <div className="space-y-2 text-xs">
                {filterOptionsConfig.brands.map((b) => {
                  const isChecked = brandParam.includes(b);
                  return (
                    <label key={b} className="flex items-center space-x-2.5 cursor-pointer text-stone-700 hover:text-black">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleMultiFilter('brand', b)}
                        className="rounded border-stone-300 text-stone-900 focus:ring-0 accent-stone-900"
                      />
                      <span>{b}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Price Filter */}
            <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-xs">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 mb-2 pb-2 border-b border-stone-100">
                Max Price: {formatPrice(priceRange)}
              </h3>
              <input
                type="range"
                min="1000"
                max="10000"
                step="500"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                onMouseUp={() => updateFilter('maxPrice', priceRange)}
                onTouchEnd={() => updateFilter('maxPrice', priceRange)}
                className="w-full accent-stone-900 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-stone-400 mt-1">
                <span>₹1,000</span>
                <span>₹10,000+</span>
              </div>
            </div>

          </div>

          {/* Product Grid Area (Right 3 cols) */}
          <div className="lg:col-span-3">
            {loading ? (
              <LoadingSkeleton count={6} />
            ) : products.length === 0 ? (
              <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center">
                <Glasses className="w-16 h-16 text-stone-300 mx-auto mb-4" />
                <h3 className="font-serif text-xl font-bold text-stone-800">
                  No eyewear matched your selected filters
                </h3>
                <p className="text-xs text-stone-500 mt-1 max-w-sm mx-auto">
                  Try unchecking some filter options or reset all filters to browse our full optical catalog.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="mt-6 px-6 py-2.5 bg-black text-white text-xs uppercase font-bold tracking-widest rounded-xl hover:bg-stone-800 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  gridCols === 4 ? 'lg:grid-cols-3 xl:grid-cols-4' : 'lg:grid-cols-3'
                } gap-4 sm:gap-6`}
              >
                {products.map((product) => (
                  <ProductCard
                    key={product._id}
                    product={product}
                    onQuickView={setQuickViewProduct}
                    onVirtualTryOn={setVirtualTryOnProduct}
                  />
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Mobile Filters Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setMobileFilterOpen(false)} />
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
            <div className="w-screen max-w-sm bg-white shadow-2xl flex flex-col h-full">
              
              <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  Filter Eyewear
                </h3>
                <button onClick={() => setMobileFilterOpen(false)} className="p-2 text-stone-400 hover:text-stone-900">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-6 text-xs">
                {/* Category */}
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-stone-900 mb-2">Category</h4>
                  <div className="space-y-2">
                    {filterOptionsConfig.categories.map((c) => (
                      <label key={c.id} className="flex items-center space-x-2.5">
                        <input
                          type="checkbox"
                          checked={categoryParam.includes(c.id)}
                          onChange={() => toggleMultiFilter('category', c.id)}
                          className="accent-stone-900"
                        />
                        <span>{c.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Gender */}
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-stone-900 mb-2">Gender</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {filterOptionsConfig.genders.map((g) => (
                      <label key={g.id} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={genderParam.includes(g.id)}
                          onChange={() => toggleMultiFilter('gender', g.id)}
                          className="accent-stone-900"
                        />
                        <span>{g.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Shape */}
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-stone-900 mb-2">Frame Shape</h4>
                  <div className="grid grid-cols-2 gap-1.5">
                    {filterOptionsConfig.shapes.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => toggleMultiFilter('frameShape', s.id)}
                        className={`py-2 px-2 rounded-lg border text-center ${
                          shapeParam.includes(s.id) ? 'bg-stone-900 text-white font-bold border-stone-900' : 'border-stone-200'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Material */}
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-stone-900 mb-2">Material</h4>
                  <div className="space-y-2">
                    {filterOptionsConfig.materials.map((mat) => (
                      <label key={mat.id} className="flex items-center space-x-2.5">
                        <input
                          type="checkbox"
                          checked={materialParam.includes(mat.id)}
                          onChange={() => toggleMultiFilter('frameMaterial', mat.id)}
                          className="accent-stone-900"
                        />
                        <span>{mat.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Brand */}
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-stone-900 mb-2">Brand</h4>
                  <div className="space-y-2">
                    {filterOptionsConfig.brands.map((b) => (
                      <label key={b} className="flex items-center space-x-2.5">
                        <input
                          type="checkbox"
                          checked={brandParam.includes(b)}
                          onChange={() => toggleMultiFilter('brand', b)}
                          className="accent-stone-900"
                        />
                        <span>{b}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Max Price */}
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-stone-900 mb-2">
                    Max Price: {formatPrice(priceRange)}
                  </h4>
                  <input
                    type="range"
                    min="1000"
                    max="10000"
                    step="500"
                    value={priceRange}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setPriceRange(val);
                      updateFilter('maxPrice', val);
                    }}
                    className="w-full accent-stone-900 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-stone-400 mt-1">
                    <span>₹1,000</span>
                    <span>₹10,000+</span>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5 border-t border-stone-200 flex space-x-3">
                <button
                  onClick={clearAllFilters}
                  className="flex-1 py-3 border border-stone-300 text-stone-700 text-xs font-bold uppercase rounded-xl"
                >
                  Reset
                </button>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="flex-1 py-3 bg-stone-900 text-white text-xs font-bold uppercase rounded-xl"
                >
                  View ({total})
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onOpenPrescription={openPrescriptionModal}
      />

      <VirtualTryOnModal
        product={virtualTryOnProduct}
        isOpen={!!virtualTryOnProduct}
        onClose={() => setVirtualTryOnProduct(null)}
      />

      <PrescriptionModal
        product={prescriptionData?.product}
        selectedColor={prescriptionData?.color}
        isOpen={!!prescriptionData}
        onClose={() => setPrescriptionData(null)}
      />

    </div>
  );
};

export default Shop;

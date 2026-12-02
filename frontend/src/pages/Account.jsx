import React, { useState, useEffect } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import {
  User,
  ShoppingBag,
  Glasses,
  MapPin,
  Heart,
  LogOut,
  ShieldCheck,
  Plus,
  Trash2,
  Check,
  ChevronRight,
  Truck,
  Clock,
  Calendar,
  Lock,
  Mail,
  Phone,
  Eye,
  EyeOff
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import api from '../services/api';
import { formatPrice } from '../utils/helpers';
import Swal from 'sweetalert2';
import BrandLogo from '../components/BrandLogo';

const Account = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, login, register, logout, updateProfile, addAddress, deleteAddress, savePrescription, deletePrescription } = useAuth();
  const { wishlist } = useWishlist();

  // Active Tab
  const defaultTab = searchParams.get('tab') || 'orders';
  const [activeTab, setActiveTab] = useState(defaultTab);

  // Auth form states (if not logged in)
  const [isLoginView, setIsLoginView] = useState(true);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Register form
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');

  // Orders list
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Address modal/form
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    fullName: '',
    phone: '',
    street: '',
    apartment: '',
    city: '',
    state: '',
    pincode: '',
    isDefault: false
  });

  // Prescription modal/form
  const [showAddPrescription, setShowAddPrescription] = useState(false);
  const [newPrescription, setNewPrescription] = useState({
    title: 'My Distance & Computer Specs',
    od_sph: '-1.00',
    od_cyl: '-0.25',
    od_axis: '90',
    od_add: '0.00',
    os_sph: '-1.25',
    os_cyl: '-0.50',
    os_axis: '85',
    os_add: '0.00',
    pd: '63',
    notes: 'Prescribed by ophthalmologist'
  });

  // Profile edit
  const [profileName, setProfileName] = useState('');
  const [profilePhone, setProfilePhone] = useState('');

  useEffect(() => {
    if (user) {
      setProfileName(user.name || '');
      setProfilePhone(user.phone || '');

      // Load user orders
      setLoadingOrders(true);
      api.get('/orders/myorders')
        .then((res) => setOrders(res.data || []))
        .catch(() => {})
        .finally(() => setLoadingOrders(false));
    }
  }, [user]);

  // Handle Demo Quick Login
  const handleQuickDemoLogin = (email, pass) => {
    setLoginEmail(email);
    setLoginPassword(pass);
    login(email, pass);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    await login(loginEmail, loginPassword);
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    await register(regName, regEmail, regPassword, regPhone);
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    await updateProfile({ name: profileName, phone: profilePhone });
  };

  const handleCreateAddress = async (e) => {
    e.preventDefault();
    const res = await addAddress(newAddress);
    if (res.success) {
      setShowAddAddress(false);
      setNewAddress({
        fullName: '',
        phone: '',
        street: '',
        apartment: '',
        city: '',
        state: '',
        pincode: '',
        isDefault: false
      });
      Swal.fire({ icon: 'success', title: 'Address Saved', timer: 1500, showConfirmButton: false, toast: true });
    }
  };

  const handleCreatePrescription = async (e) => {
    e.preventDefault();
    const res = await savePrescription(newPrescription);
    if (res.success) {
      setShowAddPrescription(false);
      Swal.fire({ icon: 'success', title: 'Prescription Saved to Vault', timer: 1500, showConfirmButton: false, toast: true });
    }
  };

  // If NOT logged in, show Auth Screen
  if (!user) {
    return (
      <div className="bg-[#FAF9F6] min-h-screen py-16 px-4 flex items-center justify-center">
        <div className="bg-white rounded-3xl border border-stone-200 p-8 sm:p-12 shadow-xl max-w-md w-full">
          
          <div className="text-center mb-8">
            <div className="flex justify-center mb-3">
              <BrandLogo variant="dark" layout="stacked" />
            </div>
            <h2 className="font-serif text-xl font-bold text-stone-900 mt-3">
              {isLoginView ? 'Welcome Back' : 'Create an Account'}
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              {isLoginView ? 'Sign in to access your orders & prescriptions' : 'Join the ChashmaWala by Sai Optical Circle for exclusive perks'}
            </p>
          </div>

          {/* Quick Demo Credentials Banner */}
          <div className="p-3.5 bg-amber-50/80 border border-amber-200 rounded-2xl mb-6 text-xs text-stone-700 space-y-2">
            <div className="flex items-center justify-between font-bold text-amber-900">
              <span>⚡ 1-Click Demo Logins:</span>
            </div>
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('customer@chashmawala.com', 'customer123')}
                className="flex-1 py-1.5 bg-white border border-amber-300 rounded-lg font-bold text-amber-950 hover:bg-amber-100 transition-colors"
              >
                Customer Demo
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('admin@chashmawala.com', 'admin123')}
                className="flex-1 py-1.5 bg-stone-900 text-[#D4AF37] rounded-lg font-bold hover:bg-black transition-colors"
              >
                Admin Portal Demo
              </button>
            </div>
          </div>

          {/* Login Form */}
          {isLoginView ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-stone-700 font-bold mb-1">Email Address</label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="customer@chashmawala.com"
                  className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-stone-900 hover:bg-black text-[#F5E6D3] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md"
              >
                Sign In
              </button>

              <div className="text-center pt-2">
                <p className="text-stone-500">
                  New to ChashmaWala?{' '}
                  <button
                    type="button"
                    onClick={() => setIsLoginView(false)}
                    className="font-bold text-stone-900 hover:underline"
                  >
                    Create Account
                  </button>
                </p>
              </div>
            </form>
          ) : (
            /* Register Form */
            <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-stone-700 font-bold mb-1">Full Name *</label>
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Aditya Oberoi"
                  className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">Email Address *</label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="aditya@example.com"
                  className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">Password *</label>
                <input
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-stone-900 hover:bg-black text-[#F5E6D3] text-xs font-bold uppercase tracking-widest rounded-xl transition-all shadow-md"
              >
                Register Account
              </button>

              <div className="text-center pt-2">
                <p className="text-stone-500">
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setIsLoginView(true)}
                    className="font-bold text-stone-900 hover:underline"
                  >
                    Sign In Here
                  </button>
                </p>
              </div>
            </form>
          )}

        </div>
      </div>
    );
  }

  // LOGGED IN DASHBOARD
  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Banner */}
        <div className="bg-white rounded-2xl sm:rounded-3xl border border-stone-200 p-5 sm:p-8 shadow-xs mb-6 sm:mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 min-w-0">
            <img
              src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80'}
              alt={user.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-[#C5A880] shadow-sm shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center justify-center sm:justify-start flex-wrap gap-2">
                <h1 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">{user.name}</h1>
                {user.role === 'admin' && (
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase bg-stone-900 text-[#D4AF37]">
                    Admin
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-500 mt-0.5 break-all sm:break-normal">{user.email} • {user.phone || 'No phone set'}</p>
              <p className="text-[11px] text-[#A87938] font-bold mt-1">ChashmaWala VIP Member</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 shrink-0">
            {user.role === 'admin' && (
              <Link
                to="/admin"
                className="px-4 py-2.5 bg-stone-900 hover:bg-black text-[#D4AF37] text-xs font-bold uppercase rounded-xl transition-colors shadow-sm"
              >
                Admin Control Center
              </Link>
            )}
            <button
              onClick={logout}
              className="px-4 py-2.5 bg-stone-100 hover:bg-red-50 text-stone-700 hover:text-red-600 text-xs font-bold rounded-xl transition-colors flex items-center space-x-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Dashboard Tabs & Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          
          {/* Sidebar Nav (Horizontal scroll pills on mobile/tablet, Left 3 cols on desktop) */}
          <div className="lg:col-span-3 flex lg:flex-col gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-hide">
            {[
              { id: 'orders', label: 'My Orders & Tracking', icon: ShoppingBag, count: orders.length },
              { id: 'prescriptions', label: 'Saved Prescriptions', icon: Glasses, count: user.savedPrescriptions?.length || 0 },
              { id: 'addresses', label: 'Delivery Addresses', icon: MapPin, count: user.addresses?.length || 0 },
              { id: 'wishlist', label: 'My Favorites', icon: Heart, count: wishlist.length },
              { id: 'profile', label: 'Profile Settings', icon: User }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 lg:w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 lg:p-3.5 rounded-xl lg:rounded-2xl text-xs font-bold transition-all text-left whitespace-nowrap ${
                    isActive
                      ? 'bg-stone-900 text-[#F5E6D3] shadow-sm'
                      : 'bg-white text-stone-700 hover:bg-stone-50 border border-stone-200'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 lg:space-x-3">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#C5A880]' : 'text-stone-400'}`} />
                    <span>{tab.label}</span>
                  </div>
                  {tab.count !== undefined && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${isActive ? 'bg-stone-800 text-amber-200' : 'bg-stone-100 text-stone-600'}`}>
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Main Tab Content (Right 9 cols) */}
          <div className="lg:col-span-9">
            
            {/* 1. ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl font-bold text-stone-900">
                    Order History & Active Deliveries
                  </h3>
                  <Link to="/shop" className="text-xs font-bold text-[#A87938] hover:underline">
                    Shop More Frames
                  </Link>
                </div>

                {loadingOrders ? (
                  <div className="py-12 text-center text-xs text-stone-400">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-stone-900 mx-auto mb-2" />
                    Fetching order timeline...
                  </div>
                ) : orders.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center">
                    <ShoppingBag className="w-12 h-12 text-stone-300 mx-auto mb-3" />
                    <h4 className="font-serif text-base font-bold text-stone-800">No orders placed yet</h4>
                    <p className="text-xs text-stone-500 mt-1 mb-4">
                      When you place an order, its live lens cutting and delivery timeline will appear here.
                    </p>
                    <Link to="/shop" className="px-6 py-2 bg-stone-900 text-white text-xs font-bold rounded-xl">
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((ord) => (
                      <div
                        key={ord._id}
                        className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-stone-100 text-xs">
                          <div>
                            <span className="text-stone-400">Order Ref:</span>{' '}
                            <strong className="font-mono text-stone-900">{ord.orderNumber}</strong>
                            <span className="text-stone-300 mx-2">|</span>
                            <span className="text-stone-500">
                              {new Date(ord.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </span>
                          </div>

                          <div className="flex items-center space-x-2">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                              ord.orderStatus === 'Delivered'
                                ? 'bg-emerald-100 text-emerald-800'
                                : ord.orderStatus === 'Shipped'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}>
                              {ord.orderStatus}
                            </span>
                            <Link
                              to={`/order/${ord.orderNumber}`}
                              className="text-[#A87938] hover:underline font-bold text-xs"
                            >
                              Track →
                            </Link>
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="space-y-3">
                          {ord.orderItems?.map((item, idx) => (
                            <div key={idx} className="flex items-center space-x-3 text-xs">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-14 h-14 object-cover rounded-xl bg-stone-50 border border-stone-200 shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <h5 className="font-serif font-bold text-stone-900 truncate">{item.title}</h5>
                                <p className="text-[11px] text-stone-500">
                                  {item.color?.name} • Qty: {item.quantity} • {item.lensOption?.name || 'Frame Only'}
                                </p>
                              </div>
                              <span className="font-bold text-stone-900">
                                {formatPrice((item.price + (item.lensOption?.price || 0)) * item.quantity)}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                          <span className="text-stone-500">
                            Tracking: <strong className="font-mono text-stone-900">{ord.trackingNumber || 'Processing in Lab'}</strong>
                          </span>
                          <span className="font-bold text-sm text-stone-900">
                            Total: {formatPrice(ord.pricing?.totalPrice)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 2. PRESCRIPTIONS TAB */}
            {activeTab === 'prescriptions' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-stone-900">
                      Saved Prescriptions Vault
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Store optical powers for yourself and family to quickly reorder without typing again.
                    </p>
                  </div>

                  <button
                    onClick={() => setShowAddPrescription(true)}
                    className="px-4 py-2 bg-stone-900 text-white text-xs font-bold rounded-xl flex items-center space-x-1.5 hover:bg-black transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Prescription</span>
                  </button>
                </div>

                {user.savedPrescriptions?.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-stone-200 p-10 text-center">
                    <Glasses className="w-12 h-12 text-stone-300 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-stone-600">No prescriptions stored in vault</p>
                    <button
                      onClick={() => setShowAddPrescription(true)}
                      className="mt-4 px-5 py-2 bg-stone-900 text-white text-xs font-bold rounded-xl"
                    >
                      Save First Prescription
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {user.savedPrescriptions?.map((sp) => (
                      <div
                        key={sp._id}
                        className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="font-serif text-base font-bold text-stone-900">{sp.title}</h4>
                          <button
                            onClick={() => deletePrescription(sp._id)}
                            className="text-stone-400 hover:text-red-600 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="bg-stone-50 p-3 rounded-xl border border-stone-100 text-xs space-y-1">
                          <p>
                            <strong>Right (OD):</strong> SPH {sp.od_sph} | CYL {sp.od_cyl} | AXIS {sp.od_axis}° {sp.od_add !== '0.00' && `| ADD ${sp.od_add}`}
                          </p>
                          <p>
                            <strong>Left (OS):</strong> SPH {sp.os_sph} | CYL {sp.os_cyl} | AXIS {sp.os_axis}° {sp.os_add !== '0.00' && `| ADD ${sp.os_add}`}
                          </p>
                          <p><strong>Pupillary Distance (PD):</strong> {sp.pd} mm</p>
                        </div>
                        {sp.notes && <p className="text-[11px] text-stone-400 italic">Note: {sp.notes}</p>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 3. ADDRESSES TAB */}
            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl font-bold text-stone-900">
                    Saved Shipping Destinations
                  </h3>
                  <button
                    onClick={() => setShowAddAddress(true)}
                    className="px-4 py-2 bg-stone-900 text-white text-xs font-bold rounded-xl flex items-center space-x-1.5 hover:bg-black transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Address</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {user.addresses?.map((addr) => (
                    <div
                      key={addr._id}
                      className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-2 text-xs relative"
                    >
                      {addr.isDefault && (
                        <span className="absolute top-4 right-4 bg-stone-900 text-[#C5A880] text-[10px] font-bold px-2 py-0.5 rounded">
                          Default
                        </span>
                      )}
                      <h4 className="font-bold text-sm text-stone-900">{addr.fullName}</h4>
                      <p className="text-stone-600">{addr.street}</p>
                      {addr.apartment && <p className="text-stone-600">{addr.apartment}</p>}
                      <p className="text-stone-600">
                        {addr.city}, {addr.state} - {addr.pincode}
                      </p>
                      <p className="text-stone-500 pt-1">Phone: {addr.phone}</p>

                      <div className="pt-2 flex justify-end">
                        <button
                          onClick={() => deleteAddress(addr._id)}
                          className="text-stone-400 hover:text-red-600 flex items-center space-x-1 text-xs"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. WISHLIST TAB */}
            {activeTab === 'wishlist' && (
              <div className="space-y-6">
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  Your Curated Wishlist ({wishlist.length})
                </h3>

                {wishlist.length === 0 ? (
                  <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center">
                    <Heart className="w-12 h-12 text-stone-300 mx-auto mb-2" />
                    <p className="text-xs font-semibold text-stone-600">No saved frames in your wishlist</p>
                    <Link to="/shop" className="mt-4 inline-block px-6 py-2 bg-stone-900 text-white text-xs font-bold rounded-xl">
                      Explore Eyewear
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {wishlist.map((item) => (
                      <div key={item._id} className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs p-4 flex flex-col justify-between">
                        <img src={item.images?.[0]} alt={item.title} className="w-full aspect-4/3 object-cover rounded-xl mb-3" />
                        <div>
                          <span className="text-[10px] uppercase font-bold text-[#A87938]">{item.brand}</span>
                          <h4 className="font-bold text-xs text-stone-900 truncate">{item.title}</h4>
                          <p className="text-xs font-bold text-stone-900 mt-1">{formatPrice(item.basePrice)}</p>
                        </div>
                        <Link
                          to={`/product/${item.slug}`}
                          className="mt-3 block text-center py-2 bg-stone-900 text-white text-xs font-bold rounded-lg"
                        >
                          View Details
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* 5. PROFILE TAB */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-3xl border border-stone-200 p-8 shadow-xs max-w-lg space-y-5">
                <h3 className="font-serif text-xl font-bold text-stone-900 pb-3 border-b border-stone-100">
                  Personal Details
                </h3>

                <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-stone-700 font-bold mb-1">Full Name</label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-bold mb-1">Email (Cannot be modified)</label>
                    <input
                      type="email"
                      value={user.email}
                      disabled
                      className="w-full px-3.5 py-2.5 border border-stone-200 bg-stone-100 rounded-xl font-medium text-stone-500"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-bold mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={profilePhone}
                      onChange={(e) => setProfilePhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-stone-300 rounded-xl outline-none focus:border-stone-900 font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-stone-900 text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-black transition-colors"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* Add Address Modal */}
      {showAddAddress && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowAddAddress(false)} />
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-stone-200 text-xs">
              <h3 className="font-serif text-lg font-bold text-stone-900 mb-4">Add Delivery Address</h3>
              
              <form onSubmit={handleCreateAddress} className="space-y-3">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={newAddress.fullName}
                    onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Phone *</label>
                  <input
                    type="tel"
                    value={newAddress.phone}
                    onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Street Address *</label>
                  <input
                    type="text"
                    value={newAddress.street}
                    onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg outline-none"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-stone-700 font-bold mb-1">Pincode *</label>
                    <input
                      type="text"
                      value={newAddress.pincode}
                      onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-stone-700 font-bold mb-1">City *</label>
                    <input
                      type="text"
                      value={newAddress.city}
                      onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                      className="w-full px-3 py-2 border border-stone-300 rounded-lg outline-none"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-stone-700 font-bold mb-1">State *</label>
                  <input
                    type="text"
                    value={newAddress.state}
                    onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg outline-none"
                    required
                  />
                </div>
                <div className="flex items-center space-x-2 pt-1">
                  <input
                    type="checkbox"
                    id="defAddr"
                    checked={newAddress.isDefault}
                    onChange={(e) => setNewAddress({ ...newAddress, isDefault: e.target.checked })}
                  />
                  <label htmlFor="defAddr" className="text-stone-700">Set as default delivery address</label>
                </div>

                <div className="flex space-x-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddAddress(false)}
                    className="flex-1 py-2.5 border border-stone-300 text-stone-700 font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-stone-900 text-white font-bold rounded-xl"
                  >
                    Save Address
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Add Prescription Modal */}
      {showAddPrescription && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={() => setShowAddPrescription(false)} />
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-stone-200 text-xs">
              <h3 className="font-serif text-lg font-bold text-stone-900 mb-3">Add Prescription to Vault</h3>

              <form onSubmit={handleCreatePrescription} className="space-y-3">
                <div>
                  <label className="block text-stone-700 font-bold mb-1">Prescription Label (e.g. My Driving Specs)</label>
                  <input
                    type="text"
                    value={newPrescription.title}
                    onChange={(e) => setNewPrescription({ ...newPrescription, title: e.target.value })}
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg outline-none"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <div className="space-y-2">
                    <span className="font-bold text-stone-900 block">Right Eye (OD)</span>
                    <input
                      type="text"
                      placeholder="SPH -1.25"
                      value={newPrescription.od_sph}
                      onChange={(e) => setNewPrescription({ ...newPrescription, od_sph: e.target.value })}
                      className="w-full px-2 py-1 border rounded bg-white text-center"
                    />
                    <input
                      type="text"
                      placeholder="CYL -0.50"
                      value={newPrescription.od_cyl}
                      onChange={(e) => setNewPrescription({ ...newPrescription, od_cyl: e.target.value })}
                      className="w-full px-2 py-1 border rounded bg-white text-center"
                    />
                    <input
                      type="text"
                      placeholder="AXIS 90"
                      value={newPrescription.od_axis}
                      onChange={(e) => setNewPrescription({ ...newPrescription, od_axis: e.target.value })}
                      className="w-full px-2 py-1 border rounded bg-white text-center"
                    />
                  </div>

                  <div className="space-y-2">
                    <span className="font-bold text-stone-900 block">Left Eye (OS)</span>
                    <input
                      type="text"
                      placeholder="SPH -1.50"
                      value={newPrescription.os_sph}
                      onChange={(e) => setNewPrescription({ ...newPrescription, os_sph: e.target.value })}
                      className="w-full px-2 py-1 border rounded bg-white text-center"
                    />
                    <input
                      type="text"
                      placeholder="CYL -0.25"
                      value={newPrescription.os_cyl}
                      onChange={(e) => setNewPrescription({ ...newPrescription, os_cyl: e.target.value })}
                      className="w-full px-2 py-1 border rounded bg-white text-center"
                    />
                    <input
                      type="text"
                      placeholder="AXIS 85"
                      value={newPrescription.os_axis}
                      onChange={(e) => setNewPrescription({ ...newPrescription, os_axis: e.target.value })}
                      className="w-full px-2 py-1 border rounded bg-white text-center"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="font-bold text-stone-700">Pupillary Distance (PD mm):</label>
                  <input
                    type="number"
                    value={newPrescription.pd}
                    onChange={(e) => setNewPrescription({ ...newPrescription, pd: e.target.value })}
                    className="w-20 px-2 py-1 border rounded text-center font-bold"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-bold mb-1">Doctor / Clinic Notes</label>
                  <input
                    type="text"
                    value={newPrescription.notes}
                    onChange={(e) => setNewPrescription({ ...newPrescription, notes: e.target.value })}
                    placeholder="E.g. Valid until Nov 2027"
                    className="w-full px-3 py-2 border border-stone-300 rounded-lg outline-none"
                  />
                </div>

                <div className="flex space-x-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddPrescription(false)}
                    className="flex-1 py-2.5 border border-stone-300 text-stone-700 font-bold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-stone-900 text-white font-bold rounded-xl"
                  >
                    Save Prescription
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

export default Account;

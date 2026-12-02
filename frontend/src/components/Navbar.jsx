import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User as UserIcon, Menu, X, ChevronDown, Glasses, ShieldCheck, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import BrandLogo from './BrandLogo';

const Navbar = ({ onOpenSearch }) => {
  const { user, logout, isAdmin } = useAuth();
  const { totalCartCount, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route or query change
  useEffect(() => {
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
  }, [location.pathname, location.search]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Eyeglasses', path: '/shop?category=eyeglasses' },
    { label: 'Sunglasses', path: '/shop?category=sunglasses' },
    { label: 'Men', path: '/shop?gender=men' },
    { label: 'Women', path: '/shop?gender=women' },
    { label: 'Kids', path: '/shop?gender=kids' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-200'
          : 'bg-[#FCFBFA] border-b border-stone-200/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
          
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 sm:p-2 text-stone-800 hover:text-black focus:outline-none rounded-lg hover:bg-stone-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>

          {/* Logo Brand Identity */}
          <Link to="/" className="group min-w-0 shrink-0" aria-label="ChashmaWala by Sai Optical Home">
            <BrandLogo variant="dark" layout="horizontal" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => {
              const isActive = location.pathname + location.search === link.path || (link.path === '/' && location.pathname === '/');
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`text-[13px] tracking-wider uppercase font-semibold transition-colors duration-200 relative py-1 whitespace-nowrap ${
                    isActive ? 'text-black font-bold' : 'text-stone-600 hover:text-black'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C5A880] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center space-x-1 sm:space-x-3 shrink-0">
            {/* Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="p-1.5 sm:p-2 text-stone-700 hover:text-black hover:bg-stone-100 rounded-full transition-colors"
              aria-label="Search Eyewear"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist Icon */}
            <Link
              to="/wishlist"
              className="p-1.5 sm:p-2 text-stone-700 hover:text-black hover:bg-stone-100 rounded-full transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1 w-4 h-4 text-[10px] font-bold bg-[#C5A880] text-black rounded-full flex items-center justify-center animate-scale-in">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Shopping Bag Icon */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-1.5 sm:p-2 text-stone-700 hover:text-black hover:bg-stone-100 rounded-full transition-colors relative"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalCartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 sm:top-1 sm:right-1 w-4 h-4 text-[10px] font-bold bg-stone-900 text-white rounded-full flex items-center justify-center">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Customer Account / Admin Dropdown */}
            <div className="relative">
              {user ? (
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-1.5 sm:space-x-2 p-1 sm:pl-2 sm:pr-2.5 rounded-full border border-stone-200 hover:border-stone-400 bg-white transition-all text-xs font-medium text-stone-800"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                    alt={user.name}
                    className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover border border-stone-200"
                  />
                  <span className="hidden md:inline max-w-[90px] truncate">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="hidden sm:block w-3.5 h-3.5 text-stone-500" />
                </button>
              ) : (
                <Link
                  to="/account"
                  className="p-1.5 sm:p-2 text-stone-700 hover:text-black hover:bg-stone-100 rounded-full transition-colors flex items-center"
                  aria-label="Account Login"
                >
                  <UserIcon className="w-5 h-5" />
                </Link>
              )}

              {/* User Dropdown Menu */}
              {userDropdownOpen && user && (
                <div
                  className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-stone-100 py-2 z-50 animate-fade-in"
                  onClick={() => setUserDropdownOpen(false)}
                >
                  <div className="px-4 py-2 border-b border-stone-100">
                    <p className="text-xs text-stone-400">Signed in as</p>
                    <p className="text-sm font-semibold text-stone-900 truncate">{user.email}</p>
                    {isAdmin && (
                      <span className="inline-block mt-1 px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider bg-black text-[#D4AF37] rounded">
                        Admin Access
                      </span>
                    )}
                  </div>

                  {isAdmin && (
                    <Link
                      to="/admin"
                      className="flex items-center space-x-2.5 px-4 py-2.5 text-xs font-semibold text-stone-900 hover:bg-stone-50 transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#C5A880]" />
                      <span>Admin Dashboard</span>
                    </Link>
                  )}

                  <Link
                    to="/account"
                    className="flex items-center space-x-2.5 px-4 py-2 text-xs text-stone-700 hover:bg-stone-50 transition-colors"
                  >
                    <UserIcon className="w-4 h-4 text-stone-400" />
                    <span>My Account & Orders</span>
                  </Link>

                  <Link
                    to="/account?tab=prescriptions"
                    className="flex items-center space-x-2.5 px-4 py-2 text-xs text-stone-700 hover:bg-stone-50 transition-colors"
                  >
                    <Glasses className="w-4 h-4 text-stone-400" />
                    <span>Saved Prescriptions</span>
                  </Link>

                  <div className="border-t border-stone-100 my-1" />

                  <button
                    onClick={logout}
                    className="w-full flex items-center space-x-2.5 px-4 py-2 text-xs text-red-600 hover:bg-red-50 transition-colors text-left"
                  >
                    <LogOut className="w-4 h-4 text-red-500" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className="px-3 py-2 text-sm font-medium uppercase tracking-wider text-stone-800 hover:bg-stone-50 rounded-lg"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          
          <div className="pt-4 border-t border-stone-100 flex flex-col space-y-2">
            {user ? (
              <>
                <Link
                  to="/account"
                  className="px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 rounded-lg flex items-center justify-between"
                >
                  <span>My Profile & Orders</span>
                  <ChevronDown className="w-4 h-4 -rotate-90 text-stone-400" />
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="px-3 py-2 text-sm font-bold text-black bg-[#FAF4EA] rounded-lg"
                  >
                    Admin Control Center
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="text-left px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                to="/account"
                className="block text-center py-2.5 bg-black text-white text-xs uppercase font-bold tracking-widest rounded-lg"
              >
                Sign In / Register
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;

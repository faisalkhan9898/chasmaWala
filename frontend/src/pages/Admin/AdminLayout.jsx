import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Glasses,
  ShoppingBag,
  Users,
  Tag,
  LogOut,
  ExternalLink,
  ShieldCheck,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { CWMonogram } from '../../components/BrandLogo';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname]);

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#111] text-white flex items-center justify-center p-4">
        <div className="bg-[#1C1C1C] border border-stone-800 p-8 rounded-3xl max-w-md w-full text-center space-y-4">
          <ShieldCheck className="w-12 h-12 text-[#C5A880] mx-auto" />
          <h2 className="font-serif text-2xl font-bold">Staff Access Restricted</h2>
          <p className="text-xs text-stone-400">
            You must be logged in as an authorized ChashmaWala administrator to access this control suite.
          </p>
          <div className="pt-2">
            <Link
              to="/account"
              className="px-6 py-2.5 bg-[#C5A880] text-black text-xs font-bold uppercase tracking-wider rounded-xl inline-block"
            >
              Sign In As Admin
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { label: 'Overview Analytics', path: '/admin', icon: LayoutDashboard },
    { label: 'Product Inventory', path: '/admin/products', icon: Glasses },
    { label: 'Orders & Fulfillment', path: '/admin/orders', icon: ShoppingBag },
    { label: 'Customer Base', path: '/admin/customers', icon: Users },
    { label: 'Coupons & Promos', path: '/admin/coupons', icon: Tag },
  ];

  const renderSidebarLinks = () => (
    <>
      <nav className="p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? 'bg-[#C5A880] text-black shadow-md'
                  : 'text-stone-400 hover:text-white hover:bg-stone-800/70'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-stone-800 space-y-2 mt-auto">
        <Link
          to="/"
          target="_blank"
          className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs text-stone-400 hover:text-white hover:bg-stone-800/70 transition-colors"
        >
          <span className="flex items-center space-x-2">
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Live Storefront</span>
          </span>
          <ChevronRight className="w-3 h-3 text-stone-600" />
        </Link>

        <button
          onClick={logout}
          className="w-full flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold text-red-400 hover:bg-red-950/40 transition-colors text-left"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-stone-200 flex flex-col md:flex-row">
      {/* Mobile Sticky Top Bar */}
      <div className="md:hidden sticky top-0 z-30 bg-[#141414] border-b border-stone-800 px-4 py-3.5 flex items-center justify-between">
        <Link to="/admin" className="flex items-center space-x-2">
          <div className="px-1.5 py-1 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center">
            <CWMonogram className="w-8 h-auto" color="#EAE6DF" />
          </div>
          <div className="flex flex-col">
            <span className="font-sans tracking-tight text-sm font-extrabold text-white leading-none">
              ChashmaWala <span className="text-[#C5A880]">Admin</span>
            </span>
            <span className="text-[8px] tracking-[0.2em] uppercase text-stone-400 font-bold mt-0.5">
              BY SAI OPTICAL
            </span>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => setMobileNavOpen(!mobileNavOpen)}
          className="p-2 rounded-lg bg-stone-800 text-stone-200 hover:text-white"
          aria-label="Toggle Admin Menu"
        >
          {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Collapsible Drawer */}
      {mobileNavOpen && (
        <div className="md:hidden bg-[#141414] border-b border-stone-800 flex flex-col">
          {renderSidebarLinks()}
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 bg-[#141414] border-r border-stone-800 flex-col justify-between shrink-0 sticky top-0 h-screen">
        <div className="p-5 border-b border-stone-800 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2.5">
            <div className="px-1.5 py-1 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
              <CWMonogram className="w-9 h-auto" color="#EAE6DF" />
            </div>
            <div className="flex flex-col">
              <span className="font-sans tracking-tight text-base font-extrabold text-white leading-none">
                ChashmaWala
              </span>
              <span className="text-[8px] tracking-[0.2em] uppercase text-[#C5A880] font-bold mt-1">
                BY SAI OPTICAL • ADMIN
              </span>
            </div>
          </Link>
        </div>

        <div className="flex-1 flex flex-col overflow-y-auto">
          {renderSidebarLinks()}
        </div>
      </aside>

      {/* Main Outlet Stage */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-10 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;

import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, Sparkles, FlaskConical, Shield, User, LogOut } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useAuthStore } from '../../store/useAuthStore';
import { BRANDS } from '../../data/products';

export default function CustomerLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cart } = useCartStore();
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const navClass = ({ isActive }) =>
    `text-[11px] uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${
      isActive
        ? 'text-neutral-950 font-semibold border-b border-neutral-950 pb-0.5'
        : 'text-neutral-500 hover:text-neutral-950'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 overflow-x-hidden">
      <div className="bg-neutral-950 text-neutral-200 text-[10px] uppercase tracking-[0.26em] text-center py-2.5 px-4">
        HALVOR · Kurasi Parfum Lokal, AI Aroma Consultant &amp; Custom Perfume Lab
      </div>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="shrink-0">
            <span className="font-display text-2xl sm:text-3xl tracking-[0.26em] text-neutral-950 leading-none font-medium">
              HALVOR
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            <NavLink to="/" end className={navClass}>Beranda</NavLink>
            <NavLink to="/shop" className={navClass}>Katalog</NavLink>
            <NavLink to="/consultant" className={navClass}>
              <span className="inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#9A7B3E]" /> AI Consultant
              </span>
            </NavLink>
            <NavLink to="/lab" className={navClass}>
              <span className="inline-flex items-center gap-1">
                <FlaskConical className="w-3 h-3 text-[#9A7B3E]" /> Custom Lab
              </span>
            </NavLink>
            <NavLink to="/my-formulas" className={navClass}>My Formulas</NavLink>
            <NavLink to="/about" className={navClass}>Tentang</NavLink>
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => navigate('/shop')}
              title="Cari Parfum"
              aria-label="Cari Parfum"
              className="p-1.5 text-neutral-600 hover:text-neutral-950"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <Link
              to="/cart"
              title="Keranjang Belanja"
              aria-label="Keranjang Belanja"
              className="relative p-1.5 text-neutral-800 hover:text-neutral-950 inline-flex items-center gap-1.5"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {cart.total_items > 0 && (
                <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-neutral-950 text-white text-[10px] font-semibold flex items-center justify-center">
                  {cart.total_items}
                </span>
              )}
            </Link>

            <div className="hidden md:flex items-center gap-3 pl-3 border-l border-neutral-200 text-[11px] uppercase tracking-wider">
              <Link to="/my-orders" className="text-neutral-500 hover:text-neutral-950">Pesanan</Link>
              <Link to="/admin" className="inline-flex items-center gap-1 px-2.5 py-1 border border-neutral-300 text-neutral-800 hover:border-neutral-950">
                <Shield className="w-3 h-3" /> Admin
              </Link>
              {user ? (
                <button
                  type="button"
                  onClick={() => { logout(); navigate('/'); }}
                  className="inline-flex items-center gap-1 text-neutral-500 hover:text-neutral-950"
                  title="Logout"
                >
                  <User className="w-3.5 h-3.5" />
                  <span className="max-w-[80px] truncate">{user.name}</span>
                  <LogOut className="w-3.5 h-3.5 ml-1" />
                </button>
              ) : (
                <Link to="/login" className="px-3 py-1 bg-neutral-950 text-white hover:bg-[#C6A464] hover:text-neutral-950 transition-colors">
                  Login
                </Link>
              )}
            </div>

            <button
              type="button"
              className="lg:hidden p-1.5 text-neutral-800"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-neutral-200 px-5 py-5 space-y-3">
            <nav className="flex flex-col gap-3.5 text-xs uppercase tracking-[0.18em]">
              <Link to="/" onClick={() => setMobileOpen(false)}>Beranda</Link>
              <Link to="/shop" onClick={() => setMobileOpen(false)}>Katalog Produk</Link>
              <Link to="/consultant" onClick={() => setMobileOpen(false)} className="text-[#9A7B3E] font-semibold">AI Perfume Consultant</Link>
              <Link to="/lab" onClick={() => setMobileOpen(false)} className="text-[#9A7B3E] font-semibold">Custom Perfume Lab</Link>
              <Link to="/my-formulas" onClick={() => setMobileOpen(false)}>My Formulas</Link>
              <Link to="/consultations" onClick={() => setMobileOpen(false)}>Riwayat Konsultasi</Link>
              <Link to="/my-orders" onClick={() => setMobileOpen(false)}>Pesanan Saya</Link>
              <Link to="/about" onClick={() => setMobileOpen(false)}>Tentang HALVOR</Link>
              <Link to="/admin" onClick={() => setMobileOpen(false)}>Dashboard Admin</Link>
              <Link to="/cart" onClick={() => setMobileOpen(false)} className="pt-2 border-t border-neutral-100 flex justify-between">
                <span>Keranjang</span>
                <span className="font-mono">{cart.total_items} item</span>
              </Link>
              {!user && <Link to="/login" onClick={() => setMobileOpen(false)} className="font-semibold">Login / Register</Link>}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-neutral-950 text-neutral-300 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <h4 className="font-display text-3xl tracking-[0.28em] text-white">HALVOR</h4>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A464]">
              Discover Your Signature Scent
            </p>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              E-commerce parfum merek lokal Indonesia yang dilengkapi AI Aroma Consultant dan Custom Perfume Lab untuk pengalaman memilih dan meracik aroma personal.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3 text-xs">
            <p className="uppercase tracking-[0.2em] text-white font-semibold">Fitur Utama</p>
            <ul className="space-y-2 text-neutral-400">
              <li><Link to="/shop" className="hover:text-white">Katalog Parfum</Link></li>
              <li><Link to="/consultant" className="hover:text-white">AI Aroma Consultant</Link></li>
              <li><Link to="/lab" className="hover:text-white">Custom Perfume Lab</Link></li>
              <li><Link to="/my-formulas" className="hover:text-white">My Formulas</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3 text-xs">
            <p className="uppercase tracking-[0.2em] text-white font-semibold">Merek Lokal</p>
            <ul className="space-y-2 text-neutral-400">
              {BRANDS.map((b) => (
                <li key={b.slug}>
                  <Link to={`/shop?brand=${encodeURIComponent(b.slug)}`} className="hover:text-white">
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 text-xs">
            <p className="uppercase tracking-[0.2em] text-white font-semibold">Tentang &amp; Akses</p>
            <ul className="space-y-2 text-neutral-400">
              <li><Link to="/about" className="hover:text-white">Tentang HALVOR</Link></li>
              <li><Link to="/my-orders" className="hover:text-white">Pesanan Saya</Link></li>
              <li><Link to="/admin" className="hover:text-white">Dashboard Admin</Link></li>
              <li className="pt-1 text-neutral-500">concierge@halvor.id</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 py-5 px-4 text-center text-[11px] text-neutral-500">
          © {new Date().getFullYear()} HALVOR. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Sparkles,
  FlaskConical,
  Boxes,
  Users,
  ShoppingCart,
  CreditCard,
  Beaker,
  MessageSquareText,
  BarChart3,
  Settings,
  ArrowLeft,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

const ADMIN_LINKS = [
  { to: '/admin', end: true, label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/products', label: 'Produk & Bibit', icon: Package },
  { to: '/admin/categories', label: 'Kategori Produk', icon: FolderTree },
  { to: '/admin/notes', label: 'Fragrance Notes', icon: Sparkles },
  { to: '/admin/ingredients', label: 'Bahan Racikan', icon: FlaskConical },
  { to: '/admin/stock', label: 'Manajemen Stok', icon: Boxes },
  { to: '/admin/payments', label: 'Verifikasi Bayar', icon: CreditCard },
  { to: '/admin/orders', label: 'Pesanan & Kirim', icon: ShoppingCart },
  { to: '/admin/custom-orders', label: 'Produksi Custom', icon: Beaker },
  { to: '/admin/customers', label: 'Pelanggan', icon: Users },
  { to: '/admin/consultations', label: 'Riwayat Konsultasi AI', icon: MessageSquareText },
  { to: '/admin/reports', label: 'Laporan Penjualan', icon: BarChart3 },
  { to: '/admin/settings', label: 'Pengaturan Toko', icon: Settings },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-ivory text-charcoal">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-obsidian text-ivory flex flex-col border-r border-champagne/20 transform transition-transform lg:translate-x-0 lg:static ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-6 py-5 border-b border-ivory/10 flex items-center justify-between">
          <div>
            <p className="font-display text-2xl tracking-[0.24em] text-ivory">HALVOR</p>
            <p className="text-[10px] tracking-[0.22em] text-champagne uppercase mt-0.5">Atelier Backoffice</p>
          </div>
          <button type="button" onClick={() => setSidebarOpen(false)} className="lg:hidden text-ivory/70">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {ADMIN_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 text-xs tracking-wide transition-colors ${
                    isActive
                      ? 'bg-champagne text-obsidian font-semibold'
                      : 'text-ivory/75 hover:bg-charcoal hover:text-ivory'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-ivory/10 space-y-2 text-xs">
          <Link
            to="/"
            className="flex items-center gap-2 text-ivory/75 hover:text-champagne py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Storefront
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 text-ivory/60 hover:text-burgundy py-1 w-full text-left"
          >
            <LogOut className="w-3.5 h-3.5" /> Logout ({user?.name})
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-ivory-card border-b border-hairline px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-charcoal"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span className="text-xs uppercase tracking-[0.2em] text-taupe">
              HALVOR Management System
            </span>
          </div>
          <div className="text-xs text-taupe">
            Signed in as <span className="font-semibold text-charcoal">{user?.name}</span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

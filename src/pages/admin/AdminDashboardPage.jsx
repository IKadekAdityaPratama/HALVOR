import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, TrendingUp, Package, Beaker, CreditCard } from 'lucide-react';
import apiClient from '../../api/client';
import { formatDate, formatIDR } from '../../utils/formatters';
import { StatusBadge } from '../../components/common/Badge';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get('/admin/dashboard')
      .then((res) => setData(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="h-64 bg-ivory-card border border-hairline animate-pulse" />;
  }

  const kpis = data?.kpis || {};

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] uppercase tracking-[0.22em] text-champagne-hover">Executive Overview</p>
        <h1 className="font-display text-4xl text-charcoal mt-1">Dashboard Statistik HALVOR</h1>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-obsidian text-ivory p-5 border border-champagne/30 space-y-1">
          <p className="text-[10px] uppercase tracking-widest text-champagne inline-flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5" /> Total Omzet Lunas
          </p>
          <p className="font-mono text-2xl font-bold">{formatIDR(kpis.total_revenue)}</p>
          <p className="text-[11px] text-ivory/60">{kpis.total_orders} total pesanan masuk</p>
        </div>

        <Link to="/admin/payments" className="bg-ivory-card p-5 border border-hairline hover:border-champagne space-y-1">
          <p className="text-[10px] uppercase tracking-widest text-taupe inline-flex items-center gap-1.5">
            <CreditCard className="w-3.5 h-3.5 text-ochre" /> Menunggu Verifikasi Bayar
          </p>
          <p className="font-mono text-2xl font-bold text-charcoal">{kpis.pending_payments || 0}</p>
          <p className="text-[11px] text-taupe">Klik untuk tinjau bukti bayar</p>
        </Link>

        <Link to="/admin/custom-orders" className="bg-ivory-card p-5 border border-hairline hover:border-champagne space-y-1">
          <p className="text-[10px] uppercase tracking-widest text-taupe inline-flex items-center gap-1.5">
            <Beaker className="w-3.5 h-3.5 text-champagne-hover" /> Antrian Formula Custom
          </p>
          <p className="font-mono text-2xl font-bold text-charcoal">{kpis.pending_custom_orders || 0}</p>
          <p className="text-[11px] text-taupe">{kpis.active_production || 0} batch sedang diproduksi</p>
        </Link>

        <div className="bg-ivory-card p-5 border border-hairline space-y-1">
          <p className="text-[10px] uppercase tracking-widest text-taupe inline-flex items-center gap-1.5">
            <Package className="w-3.5 h-3.5 text-sage" /> Pelanggan & Konsultasi AI
          </p>
          <p className="font-mono text-2xl font-bold text-charcoal">{kpis.total_customers || 0}</p>
          <p className="text-[11px] text-taupe">{kpis.total_consultations || 0} sesi AI terekam</p>
        </div>
      </div>

      {/* Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-ivory-card border border-hairline p-5 space-y-3">
          <h2 className="font-display text-2xl inline-flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-ochre" /> Stok Produk Menipis
          </h2>
          {(data?.low_stock_products || []).length === 0 ? (
            <p className="text-xs text-sage">Semua stok produk parfum jadi & bibit dalam kondisi aman.</p>
          ) : (
            <div className="space-y-2 text-xs">
              {data.low_stock_products.map((p) => (
                <div key={p.id} className="flex justify-between p-2.5 bg-ivory border border-hairline">
                  <span>{p.name} ({p.sku})</span>
                  <span className="font-mono font-semibold text-burgundy">Sisa {p.stock}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-ivory-card border border-hairline p-5 space-y-3">
          <h2 className="font-display text-2xl inline-flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-ochre" /> Stok Bahan Lab Menipis
          </h2>
          {(data?.low_stock_ingredients || []).length === 0 ? (
            <p className="text-xs text-sage">Semua stok bahan konsentrat & pelarut aman.</p>
          ) : (
            <div className="space-y-2 text-xs">
              {data.low_stock_ingredients.map((i) => (
                <div key={i.id} className="flex justify-between p-2.5 bg-ivory border border-hairline">
                  <span>{i.name} ({i.code})</span>
                  <span className="font-mono font-semibold text-burgundy">
                    Tersedia {i.available_stock} {i.unit}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-ivory-card border border-hairline p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl">Pesanan Terbaru</h2>
          <Link to="/admin/orders" className="text-xs uppercase tracking-wider text-champagne-hover underline">
            Kelola Semua
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-hairline text-[10px] uppercase tracking-wider text-taupe">
              <tr>
                <th className="py-2.5">Order</th>
                <th className="py-2.5">Pelanggan</th>
                <th className="py-2.5">Tipe</th>
                <th className="py-2.5">Total</th>
                <th className="py-2.5">Pembayaran</th>
                <th className="py-2.5">Status</th>
                <th className="py-2.5">Tanggal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {(data?.recent_orders || []).map((o) => (
                <tr key={o.id}>
                  <td className="py-3 font-mono font-semibold">{o.order_number}</td>
                  <td className="py-3">{o.user?.name}</td>
                  <td className="py-3 uppercase">{o.order_type}</td>
                  <td className="py-3 font-mono">{formatIDR(o.total_amount)}</td>
                  <td className="py-3"><StatusBadge status={o.payment_status} /></td>
                  <td className="py-3"><StatusBadge status={o.order_status} /></td>
                  <td className="py-3 text-taupe">{formatDate(o.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

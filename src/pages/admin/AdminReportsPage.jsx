import { useEffect, useState } from 'react';
import apiClient from '../../api/client';
import { formatDate, formatIDR } from '../../utils/formatters';

export default function AdminReportsPage() {
  const [from, setFrom] = useState(new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10));
  const [to, setTo] = useState(new Date().toISOString().slice(0, 10));
  const [report, setReport] = useState(null);

  const load = () => {
    apiClient.get('/admin/reports/sales', { params: { from, to } }).then((res) => setReport(res.data));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const s = report?.summary || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-hover">Financial Analytics</p>
          <h1 className="font-display text-4xl text-charcoal">Laporan Penjualan HALVOR</h1>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="px-3 py-2 border border-hairline bg-ivory-card" />
          <span>s/d</span>
          <input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="px-3 py-2 border border-hairline bg-ivory-card" />
          <button type="button" onClick={load} className="px-4 py-2 bg-obsidian text-ivory uppercase tracking-wider">
            Terapkan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-obsidian text-ivory p-5 border border-champagne/30">
          <p className="text-[10px] uppercase tracking-widest text-champagne">Total Omzet Lunas</p>
          <p className="font-mono text-2xl font-bold mt-1">{formatIDR(s.gross_revenue)}</p>
          <p className="text-[11px] text-ivory/60">{s.total_orders || 0} transaksi lunas</p>
        </div>
        <div className="bg-ivory-card p-5 border border-hairline">
          <p className="text-[10px] uppercase tracking-widest text-taupe">Parfum Jadi</p>
          <p className="font-mono text-xl font-bold mt-1">{formatIDR(s.finished_perfume_revenue)}</p>
        </div>
        <div className="bg-ivory-card p-5 border border-hairline">
          <p className="text-[10px] uppercase tracking-widest text-taupe">Bibit Parfum</p>
          <p className="font-mono text-xl font-bold mt-1">{formatIDR(s.fragrance_oil_revenue)}</p>
        </div>
        <div className="bg-ivory-card p-5 border border-hairline">
          <p className="text-[10px] uppercase tracking-widest text-taupe">Custom Perfume</p>
          <p className="font-mono text-xl font-bold mt-1">{formatIDR(s.custom_perfume_revenue)}</p>
        </div>
      </div>

      <div className="bg-ivory-card border border-hairline overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-ivory border-b border-hairline text-[10px] uppercase text-taupe">
            <tr>
              <th className="p-3.5">Order</th>
              <th className="p-3.5">Pelanggan</th>
              <th className="p-3.5">Tipe</th>
              <th className="p-3.5">Subtotal</th>
              <th className="p-3.5">Ongkir</th>
              <th className="p-3.5">Total</th>
              <th className="p-3.5">Tanggal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {(report?.orders || []).map((o) => (
              <tr key={o.id}>
                <td className="p-3.5 font-mono font-semibold">{o.order_number}</td>
                <td className="p-3.5">{o.user?.name}</td>
                <td className="p-3.5 uppercase">{o.order_type}</td>
                <td className="p-3.5 font-mono">{formatIDR(o.subtotal)}</td>
                <td className="p-3.5 font-mono">{formatIDR(o.shipping_cost)}</td>
                <td className="p-3.5 font-mono font-semibold">{formatIDR(o.total_amount)}</td>
                <td className="p-3.5 text-taupe">{formatDate(o.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

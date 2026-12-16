import { useEffect, useState } from 'react';
import { CheckCircle2, Play, XCircle, Eye } from 'lucide-react';
import apiClient from '../../api/client';
import { formatIDR } from '../../utils/formatters';
import { StatusBadge } from '../../components/common/Badge';
import { useNotification } from '../../context/NotificationContext';

export default function AdminCustomOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [selected, setSelected] = useState(null);
  const [availability, setAvailability] = useState(null);
  const { notify } = useNotification();

  const load = () => {
    apiClient.get('/admin/custom-orders').then((res) => setOrders(res.data.data || []));
  };

  useEffect(() => { load(); }, []);

  const inspectOrder = async (id) => {
    const { data } = await apiClient.get(`/admin/custom-orders/${id}`);
    setSelected(data.data);
    setAvailability(data.availability_check);
  };

  const approveAndReserve = async (id) => {
    try {
      const { data } = await apiClient.post(`/admin/custom-orders/${id}/approve-reserve`, {
        review_notes: 'Formula lolos inspeksi laboratorium dan bahan direservasi.',
      });
      notify(data.message, 'success');
      load();
      inspectOrder(id);
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal menyetujui/mereservasi bahan.', 'error');
    }
  };

  const startProduction = async (id) => {
    try {
      const { data } = await apiClient.post(`/admin/custom-orders/${id}/start-production`);
      notify(data.message, 'success');
      load();
      inspectOrder(id);
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal memulai produksi.', 'error');
    }
  };

  const updateStage = async (id, production_status) => {
    try {
      const { data } = await apiClient.patch(`/admin/custom-orders/${id}/production-status`, { production_status });
      notify(data.message, 'success');
      load();
      inspectOrder(id);
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal memperbarui tahap produksi.', 'error');
    }
  };

  const rejectOrder = async (id) => {
    const reason = window.prompt('Alasan penolakan formula:', 'Rasio bahan tidak memenuhi standar stabilitas.');
    if (!reason) return;
    try {
      const { data } = await apiClient.post(`/admin/custom-orders/${id}/reject`, { reason });
      notify(data.message, 'info');
      load();
      inspectOrder(id);
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal menolak pesanan.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-hover">Bespoke Production Control</p>
        <h1 className="font-display text-4xl text-charcoal">Pesanan Parfum Racikan & Produksi</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-ivory-card border border-hairline overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-ivory border-b border-hairline text-[10px] uppercase text-taupe">
              <tr>
                <th className="p-3.5">Batch / Order</th>
                <th className="p-3.5">Formula</th>
                <th className="p-3.5">Bayar</th>
                <th className="p-3.5">Produksi</th>
                <th className="p-3.5 text-right">Inspeksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {orders.map((co) => (
                <tr key={co.id} className={selected?.id === co.id ? 'bg-champagne/10' : ''}>
                  <td className="p-3.5">
                    <p className="font-mono font-semibold">{co.custom_order_number}</p>
                    <p className="text-[10px] text-taupe">{co.order?.order_number} · {co.user?.name}</p>
                  </td>
                  <td className="p-3.5">
                    <p className="font-semibold">{co.formula_name}</p>
                    <p className="text-[11px] text-taupe">{co.concentration_label} · {co.volume_ml}ml × {co.quantity}</p>
                  </td>
                  <td className="p-3.5"><StatusBadge status={co.order?.payment_status} /></td>
                  <td className="p-3.5"><StatusBadge status={co.production_status} /></td>
                  <td className="p-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => inspectOrder(co.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 border border-charcoal text-[11px] uppercase tracking-wider hover:bg-charcoal hover:text-ivory"
                    >
                      <Eye className="w-3.5 h-3.5" /> Periksa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Inspection Panel */}
        <div className="lg:col-span-5 bg-ivory-card border border-hairline p-6 space-y-5">
          {!selected ? (
            <p className="text-xs text-taupe text-center py-10">
              Pilih salah satu pesanan racikan di kiri untuk memeriksa komposisi formula, ketersediaan stok bahan, dan mengontrol produksi.
            </p>
          ) : (
            <>
              <div className="border-b border-hairline pb-3 flex justify-between items-start gap-2">
                <div>
                  <p className="font-mono text-[11px] text-taupe">{selected.custom_order_number}</p>
                  <h2 className="font-display text-3xl text-charcoal">{selected.formula_name}</h2>
                  <p className="text-xs text-taupe">
                    {selected.concentration_label} ({selected.concentration_percent}%) · {selected.volume_ml} ml × {selected.quantity} = {formatIDR(selected.total_price)}
                  </p>
                </div>
                <StatusBadge status={selected.production_status} />
              </div>

              {/* Material Availability Check */}
              <div className="space-y-2 text-xs">
                <p className="text-[10px] uppercase tracking-widest text-champagne-hover font-semibold">
                  Pemeriksaan Kebutuhan & Stok Bahan
                </p>
                {(availability?.items || []).map((row) => (
                  <div key={row.ingredient_id} className="p-2.5 bg-ivory border border-hairline flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-charcoal">{row.name}</p>
                      <p className="text-[10px] text-taupe uppercase">
                        {row.role} · Status: {row.stock_status}
                      </p>
                    </div>
                    <div className="text-right font-mono">
                      <p>Butuh: <strong>{row.required_ml} ml</strong></p>
                      <p className={row.sufficient ? 'text-sage' : 'text-burgundy'}>
                        Tersedia: {row.available_stock} ml
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Controls */}
              <div className="space-y-2 pt-3 border-t border-hairline">
                {selected.production_status === 'awaiting_approval' && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={selected.order?.payment_status !== 'paid' || !availability?.all_materials_available}
                      onClick={() => approveAndReserve(selected.id)}
                      className="py-2.5 px-3 bg-obsidian text-ivory text-[11px] uppercase tracking-wider hover:bg-champagne hover:text-obsidian disabled:opacity-40 inline-flex items-center justify-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Setujui & Reservasi
                    </button>
                    <button
                      type="button"
                      onClick={() => rejectOrder(selected.id)}
                      className="py-2.5 px-3 border border-burgundy text-burgundy text-[11px] uppercase tracking-wider inline-flex items-center justify-center gap-1"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Tolak Formula
                    </button>
                  </div>
                )}

                {selected.production_status === 'confirmed_reserved' && (
                  <button
                    type="button"
                    onClick={() => startProduction(selected.id)}
                    className="w-full py-3 bg-champagne text-obsidian text-xs font-semibold uppercase tracking-wider hover:bg-champagne-hover inline-flex items-center justify-center gap-1.5"
                  >
                    <Play className="w-4 h-4" /> Mulai Produksi (Kurangi Stok Aktual)
                  </button>
                )}

                {selected.production_status === 'in_production' && (
                  <button
                    type="button"
                    onClick={() => updateStage(selected.id, 'quality_check')}
                    className="w-full py-2.5 bg-charcoal text-ivory text-xs uppercase tracking-wider"
                  >
                    Tandai Quality Check
                  </button>
                )}

                {selected.production_status === 'quality_check' && (
                  <button
                    type="button"
                    onClick={() => updateStage(selected.id, 'ready_to_ship')}
                    className="w-full py-2.5 bg-sage text-ivory text-xs uppercase tracking-wider"
                  >
                    Tandai Siap Kirim
                  </button>
                )}

                {selected.production_status === 'ready_to_ship' && (
                  <button
                    type="button"
                    onClick={() => updateStage(selected.id, 'completed')}
                    className="w-full py-2.5 bg-obsidian text-ivory text-xs uppercase tracking-wider"
                  >
                    Selesaikan Batch Produksi
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

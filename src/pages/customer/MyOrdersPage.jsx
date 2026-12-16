import { Link } from 'react-router-dom';
import { Package, FlaskConical } from 'lucide-react';
import { useHalvorStore } from '../../store/useHalvorStore';
import { formatDate, formatIDR } from '../../utils/formatters';

const STEPS = [
  { key: 'awaiting_approval', label: 'Menunggu Review' },
  { key: 'confirmed_reserved', label: 'Stok Direservasi' },
  { key: 'in_production', label: 'Produksi' },
  { key: 'quality_check', label: 'Quality Check' },
  { key: 'ready_to_ship', label: 'Siap Kirim' },
  { key: 'completed', label: 'Selesai' },
];

export default function MyOrdersPage() {
  const { orders } = useHalvorStore();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="border-b border-neutral-200 pb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B3E] font-semibold">
            Order &amp; Production Tracking
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-neutral-950 mt-1">
            Pesanan Saya (Simulasi)
          </h1>
        </div>
        <Link to="/admin" className="text-xs uppercase tracking-[0.18em] underline hover:text-[#9A7B3E]">
          Kelola di Panel Admin
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="border border-neutral-200 bg-[#FAF9F7] p-14 text-center space-y-3">
          <Package className="w-8 h-8 text-[#C6A464] mx-auto" />
          <h2 className="font-display text-3xl">Belum Ada Pesanan</h2>
          <p className="text-xs text-neutral-500">
            Tambahkan produk atau formula custom ke keranjang lalu klik Buat Pesanan (Simulasi).
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white border border-neutral-200 p-6 space-y-4">
              <div className="flex flex-wrap justify-between items-center gap-2 border-b border-neutral-200 pb-3">
                <div>
                  <p className="font-mono text-sm font-semibold">{order.order_number}</p>
                  <p className="text-xs text-neutral-400">{formatDate(order.created_at)}</p>
                </div>
                <span className="font-mono text-base font-bold">{formatIDR(order.total_amount)}</span>
              </div>

              {order.items?.length > 0 && (
                <div className="space-y-2">
                  {order.items.map((it, idx) => (
                    <div key={idx} className="flex justify-between text-xs bg-[#FAF9F7] p-3 border border-neutral-200">
                      <span><strong>{it.brand} — {it.product_name}</strong> × {it.quantity}</span>
                      <span className="font-mono">{formatIDR(it.subtotal)}</span>
                    </div>
                  ))}
                </div>
              )}

              {order.custom_orders?.length > 0 && (
                <div className="space-y-3">
                  <p className="text-[10px] uppercase tracking-widest text-[#9A7B3E] inline-flex items-center gap-1.5 font-semibold">
                    <FlaskConical className="w-3.5 h-3.5" /> Batch Parfum Racikan
                  </p>
                  {order.custom_orders.map((co) => {
                    const idx = STEPS.findIndex((s) => s.key === co.production_status);
                    return (
                      <div key={co.id} className="bg-[#FAF9F7] border border-neutral-200 p-4 space-y-3">
                        <div className="flex flex-wrap justify-between gap-2">
                          <div>
                            <p className="font-mono text-[11px] text-neutral-500">{co.custom_order_number}</p>
                            <h3 className="font-display text-2xl text-neutral-950">{co.formula_name}</h3>
                            <p className="text-xs text-neutral-500">
                              {co.concentration_label} ({co.concentration_percent}%) · {co.volume_ml} ml × {co.quantity}
                            </p>
                          </div>
                          <span className="font-mono text-sm font-semibold">{formatIDR(co.total_price)}</span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-6 gap-2">
                          {STEPS.map((st, sIdx) => (
                            <div
                              key={st.key}
                              className={`p-2 text-center border text-[10px] uppercase tracking-wider ${
                                idx >= sIdx
                                  ? 'border-[#C6A464] bg-[#C6A464]/20 text-neutral-950 font-semibold'
                                  : 'border-neutral-200 text-neutral-400 bg-white'
                              }`}
                            >
                              {st.label}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

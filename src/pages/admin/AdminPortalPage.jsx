import { useState } from 'react';
import { CheckCircle2, Play, Plus } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useHalvorStore } from '../../store/useHalvorStore';
import { useNotification } from '../../context/NotificationContext';
import { formatDate, formatIDR } from '../../utils/formatters';

export default function AdminPortalPage() {
  const [tab, setTab] = useState('custom-orders');
  const {
    ingredients,
    orders,
    consultations,
    stockMovements,
    approveAndReserveCustomOrder,
    startProductionAndDeduct,
    advanceProductionStage,
    restockIngredient,
  } = useHalvorStore();
  const { notify } = useNotification();

  const customBatches = orders.flatMap((o) =>
    (o.custom_orders || []).map((co) => ({ ...co, order_id: o.id, order_number: o.order_number }))
  );

  const handleApprove = (orderId, coId) => {
    try {
      approveAndReserveCustomOrder(orderId, coId);
      notify('Formula disetujui & stok bahan berhasil direservasi.', 'success');
    } catch (e) {
      notify(e.message, 'error');
    }
  };

  const handleStartProd = (orderId, coId) => {
    startProductionAndDeduct(orderId, coId);
    notify('Produksi dimulai! Stok bahan aktual telah dikurangi & dicatat ke stock_movements.', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-neutral-200 pb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B3E] font-semibold">
            HALVOR Backoffice (Local Mode)
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-neutral-950 mt-1">
            Dashboard Admin &amp; Produksi
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { k: 'custom-orders', l: `Produksi Custom (${customBatches.length})` },
            { k: 'stock', l: 'Stok Bahan & Mutasi' },
            { k: 'products', l: `Katalog (${PRODUCTS.length})` },
            { k: 'consultations', l: `Konsultasi AI (${consultations.length})` },
          ].map((t) => (
            <button
              key={t.k}
              type="button"
              onClick={() => setTab(t.k)}
              className={`px-4 py-2 text-xs uppercase tracking-wider border ${
                tab === t.k ? 'bg-neutral-950 text-white border-neutral-950' : 'bg-white border-neutral-300'
              }`}
            >
              {t.l}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-neutral-950 text-white p-5">
          <p className="text-[10px] uppercase tracking-widest text-[#C6A464]">Total Produk Katalog</p>
          <p className="font-mono text-2xl font-bold mt-1">{PRODUCTS.length}</p>
        </div>
        <div className="bg-[#FAF9F7] border border-neutral-200 p-5">
          <p className="text-[10px] uppercase tracking-widest text-neutral-500">Pesanan Masuk</p>
          <p className="font-mono text-2xl font-bold mt-1">{orders.length}</p>
        </div>
        <div className="bg-[#FAF9F7] border border-neutral-200 p-5">
          <p className="text-[10px] uppercase tracking-widest text-neutral-500">Batch Custom Perfume</p>
          <p className="font-mono text-2xl font-bold mt-1">{customBatches.length}</p>
        </div>
        <div className="bg-[#FAF9F7] border border-neutral-200 p-5">
          <p className="text-[10px] uppercase tracking-widest text-neutral-500">Sesi Konsultasi AI</p>
          <p className="font-mono text-2xl font-bold mt-1">{consultations.length}</p>
        </div>
      </div>

      {tab === 'custom-orders' && (
        <div className="space-y-4">
          {customBatches.length === 0 ? (
            <div className="border border-neutral-200 bg-[#FAF9F7] p-10 text-center text-xs text-neutral-500">
              Belum ada pesanan parfum racikan. Buat formula di Custom Lab → pesan ke Keranjang → Buat Pesanan (Simulasi).
            </div>
          ) : (
            customBatches.map((co) => (
              <div key={co.id} className="bg-white border border-neutral-200 p-6 space-y-4">
                <div className="flex flex-wrap justify-between items-start gap-3 border-b border-neutral-200 pb-3">
                  <div>
                    <p className="font-mono text-xs text-neutral-500">
                      {co.custom_order_number} · Order {co.order_number}
                    </p>
                    <h3 className="font-display text-3xl text-neutral-950">{co.formula_name}</h3>
                    <p className="text-xs text-neutral-500">
                      {co.concentration_label} ({co.concentration_percent}%) · {co.volume_ml} ml × {co.quantity}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {co.production_status === 'awaiting_approval' && (
                      <button
                        type="button"
                        onClick={() => handleApprove(co.order_id, co.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-neutral-950 text-white text-xs uppercase tracking-wider"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Setujui &amp; Reservasi Stok
                      </button>
                    )}
                    {co.production_status === 'confirmed_reserved' && (
                      <button
                        type="button"
                        onClick={() => handleStartProd(co.order_id, co.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C6A464] text-neutral-950 text-xs font-semibold uppercase tracking-wider"
                      >
                        <Play className="w-3.5 h-3.5" /> Mulai Produksi (Kurangi Stok)
                      </button>
                    )}
                    {co.production_status === 'in_production' && (
                      <button
                        type="button"
                        onClick={() => advanceProductionStage(co.order_id, co.id, 'ready_to_ship')}
                        className="px-4 py-2 bg-emerald-800 text-white text-xs uppercase tracking-wider"
                      >
                        Tandai Siap Kirim
                      </button>
                    )}
                    {co.production_status === 'ready_to_ship' && (
                      <button
                        type="button"
                        onClick={() => advanceProductionStage(co.order_id, co.id, 'completed')}
                        className="px-4 py-2 bg-neutral-950 text-white text-xs uppercase tracking-wider"
                      >
                        Selesaikan Batch
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                  {(co.materials || []).map((m) => (
                    <div key={m.ingredient_id} className="p-2.5 bg-[#FAF9F7] border border-neutral-200 flex justify-between">
                      <span>{m.name}</span>
                      <span className="font-mono font-semibold">{m.required_ml} ml ({m.stock_status})</span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'stock' && (
        <div className="space-y-8">
          <div className="bg-white border border-neutral-200 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF9F7] border-b border-neutral-200 text-[10px] uppercase text-neutral-500">
                <tr>
                  <th className="p-3.5">Bahan</th>
                  <th className="p-3.5">Layer</th>
                  <th className="p-3.5">Stok Fisik</th>
                  <th className="p-3.5">Direservasi</th>
                  <th className="p-3.5">Tersedia</th>
                  <th className="p-3.5 text-right">Restock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {ingredients.map((ing) => (
                  <tr key={ing.id}>
                    <td className="p-3.5 font-semibold">{ing.name} <span className="font-mono text-[10px] text-neutral-400">({ing.code})</span></td>
                    <td className="p-3.5 uppercase">{ing.default_note_layer}</td>
                    <td className="p-3.5 font-mono">{ing.stock} ml</td>
                    <td className="p-3.5 font-mono text-amber-700">{ing.reserved_stock} ml</td>
                    <td className="p-3.5 font-mono font-bold text-emerald-800">{(ing.stock - ing.reserved_stock).toFixed(2)} ml</td>
                    <td className="p-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          restockIngredient(ing.id, 100);
                          notify(`Restock +100 ml untuk ${ing.name}`, 'success');
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1 border border-neutral-900 text-[11px] uppercase hover:bg-neutral-950 hover:text-white"
                      >
                        <Plus className="w-3 h-3" /> +100 ml
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white border border-neutral-200 overflow-x-auto">
            <div className="p-4 border-b border-neutral-200 font-display text-2xl">Log Mutasi Stok (stock_movements)</div>
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF9F7] border-b border-neutral-200 text-[10px] uppercase text-neutral-500">
                <tr>
                  <th className="p-3">Waktu</th>
                  <th className="p-3">Bahan</th>
                  <th className="p-3">Tipe</th>
                  <th className="p-3">Stok</th>
                  <th className="p-3">Reservasi</th>
                  <th className="p-3">Catatan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {stockMovements.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-neutral-400">Belum ada mutasi stok.</td>
                  </tr>
                ) : (
                  stockMovements.map((m) => (
                    <tr key={m.id}>
                      <td className="p-3 text-neutral-500">{formatDate(m.created_at)}</td>
                      <td className="p-3 font-semibold">{m.item_name}</td>
                      <td className="p-3 font-mono uppercase">{m.movement_type}</td>
                      <td className="p-3 font-mono">{m.stock_before} → {m.stock_after}</td>
                      <td className="p-3 font-mono">{m.reserved_before} → {m.reserved_after}</td>
                      <td className="p-3 text-neutral-500">{m.notes}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'products' && (
        <div className="bg-white border border-neutral-200 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FAF9F7] border-b border-neutral-200 text-[10px] uppercase text-neutral-500">
              <tr>
                <th className="p-3.5">Merek</th>
                <th className="p-3.5">Produk</th>
                <th className="p-3.5">Kategori</th>
                <th className="p-3.5">Harga</th>
                <th className="p-3.5">Stok</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {PRODUCTS.map((p) => (
                <tr key={p.id}>
                  <td className="p-3.5 font-semibold">{p.brand}</td>
                  <td className="p-3.5">{p.name} ({p.volume_ml} ml)</td>
                  <td className="p-3.5">{p.category?.name}</td>
                  <td className="p-3.5 font-mono">{formatIDR(p.price)}</td>
                  <td className="p-3.5 font-mono">{p.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'consultations' && (
        <div className="space-y-4">
          {consultations.length === 0 ? (
            <div className="border border-neutral-200 bg-[#FAF9F7] p-10 text-center text-xs text-neutral-500">
              Belum ada sesi konsultasi AI tercatat.
            </div>
          ) : (
            consultations.map((c) => (
              <div key={c.id} className="bg-white border border-neutral-200 p-5 text-xs space-y-2">
                <div className="flex justify-between font-semibold">
                  <span>{c.title} ({c.session_type})</span>
                  <span className="text-neutral-400">{formatDate(c.created_at)}</span>
                </div>
                <p><strong>Prompt:</strong> {c.user_prompt}</p>
                <p className="text-neutral-600">{c.ai_response}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

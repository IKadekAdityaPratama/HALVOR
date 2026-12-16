import { useEffect, useState } from 'react';
import apiClient from '../../api/client';
import { formatDate } from '../../utils/formatters';
import { useNotification } from '../../context/NotificationContext';

export default function AdminStockPage() {
  const [overview, setOverview] = useState({ products: [], ingredients: [] });
  const [movements, setMovements] = useState([]);
  const [tab, setTab] = useState('ingredients');
  const [adjustTarget, setAdjustTarget] = useState(null);
  const [adjustForm, setAdjustForm] = useState({ quantity_change: 100, movement_type: 'restock', notes: '' });
  const { notify } = useNotification();

  const load = () => {
    Promise.all([apiClient.get('/admin/stock'), apiClient.get('/admin/stock/movements')]).then(([o, m]) => {
      setOverview(o.data);
      setMovements(m.data.data || []);
    });
  };

  useEffect(() => { load(); }, []);

  const submitAdjust = async (e) => {
    e.preventDefault();
    try {
      const endpoint =
        adjustTarget.kind === 'product'
          ? `/admin/stock/products/${adjustTarget.id}/adjust`
          : `/admin/stock/ingredients/${adjustTarget.id}/adjust`;
      await apiClient.post(endpoint, {
        quantity_change: Number(adjustForm.quantity_change),
        movement_type: adjustForm.movement_type,
        notes: adjustForm.notes,
      });
      notify('Stok berhasil disesuaikan dan dicatat ke stock_movements.', 'success');
      setAdjustTarget(null);
      load();
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal menyesuaikan stok.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-hover">Inventory & Ledger</p>
        <h1 className="font-display text-4xl text-charcoal">Manajemen Stok & Riwayat Mutasi</h1>
      </div>

      <div className="flex gap-2">
        {[
          { k: 'ingredients', l: 'Stok Bahan Racikan' },
          { k: 'products', l: 'Stok Produk Katalog' },
          { k: 'movements', l: 'Log Mutasi (stock_movements)' },
        ].map((t) => (
          <button
            key={t.k}
            type="button"
            onClick={() => setTab(t.k)}
            className={`px-4 py-2 text-xs uppercase tracking-wider border ${
              tab === t.k ? 'bg-charcoal text-ivory border-charcoal' : 'bg-ivory-card border-hairline'
            }`}
          >
            {t.l}
          </button>
        ))}
      </div>

      {adjustTarget && (
        <form onSubmit={submitAdjust} className="bg-obsidian text-ivory p-5 border border-champagne/40 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end text-xs">
          <div>
            <p className="text-[10px] uppercase text-champagne">Target Penyesuaian</p>
            <p className="font-semibold text-sm">{adjustTarget.name}</p>
          </div>
          <div>
            <label className="block text-[10px] uppercase text-ivory/70 mb-1">Jenis Mutasi</label>
            <select value={adjustForm.movement_type} onChange={(e) => setAdjustForm({ ...adjustForm, movement_type: e.target.value })} className="w-full px-3 py-2 bg-charcoal border border-ivory/20 text-ivory">
              <option value="restock">Restock (+)</option>
              <option value="adjustment_in">Adjustment In (+)</option>
              <option value="adjustment_out">Adjustment Out (-)</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] uppercase text-ivory/70 mb-1">Jumlah</label>
            <input type="number" step="0.01" required value={adjustForm.quantity_change} onChange={(e) => setAdjustForm({ ...adjustForm, quantity_change: e.target.value })} className="w-full px-3 py-2 bg-charcoal border border-ivory/20 text-ivory" />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-2 bg-champagne text-obsidian font-semibold uppercase tracking-wider">Simpan</button>
            <button type="button" onClick={() => setAdjustTarget(null)} className="px-3 py-2 border border-ivory/30">Batal</button>
          </div>
        </form>
      )}

      {tab === 'ingredients' && (
        <div className="bg-ivory-card border border-hairline overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-ivory border-b border-hairline text-[10px] uppercase text-taupe">
              <tr>
                <th className="p-3.5">Bahan</th>
                <th className="p-3.5">Stok Fisik</th>
                <th className="p-3.5">Direservasi</th>
                <th className="p-3.5">Stok Tersedia</th>
                <th className="p-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {overview.ingredients.map((i) => (
                <tr key={i.id}>
                  <td className="p-3.5 font-semibold">{i.name} <span className="font-mono text-[10px] text-taupe">({i.code})</span></td>
                  <td className="p-3.5 font-mono">{i.stock} {i.unit}</td>
                  <td className="p-3.5 font-mono text-ochre">{i.reserved_stock} {i.unit}</td>
                  <td className="p-3.5 font-mono font-bold text-sage">{i.available_stock} {i.unit}</td>
                  <td className="p-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setAdjustTarget({ kind: 'ingredient', id: i.id, name: i.name });
                        setAdjustForm({ quantity_change: 100, movement_type: 'restock', notes: 'Restock bahan lab' });
                      }}
                      className="px-3 py-1.5 border border-charcoal text-[11px] uppercase tracking-wider hover:bg-charcoal hover:text-ivory"
                    >
                      Sesuaikan Stok
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'products' && (
        <div className="bg-ivory-card border border-hairline overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-ivory border-b border-hairline text-[10px] uppercase text-taupe">
              <tr>
                <th className="p-3.5">Produk</th>
                <th className="p-3.5">SKU</th>
                <th className="p-3.5">Tipe</th>
                <th className="p-3.5">Stok</th>
                <th className="p-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {overview.products.map((p) => (
                <tr key={p.id}>
                  <td className="p-3.5 font-semibold">{p.name}</td>
                  <td className="p-3.5 font-mono">{p.sku}</td>
                  <td className="p-3.5">{p.product_type}</td>
                  <td className="p-3.5 font-mono font-bold">{p.stock}</td>
                  <td className="p-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setAdjustTarget({ kind: 'product', id: p.id, name: p.name });
                        setAdjustForm({ quantity_change: 10, movement_type: 'restock', notes: 'Restock produk' });
                      }}
                      className="px-3 py-1.5 border border-charcoal text-[11px] uppercase tracking-wider hover:bg-charcoal hover:text-ivory"
                    >
                      Sesuaikan Stok
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'movements' && (
        <div className="bg-ivory-card border border-hairline overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-ivory border-b border-hairline text-[10px] uppercase text-taupe">
              <tr>
                <th className="p-3.5">Waktu</th>
                <th className="p-3.5">Item</th>
                <th className="p-3.5">Tipe Mutasi</th>
                <th className="p-3.5">Perubahan</th>
                <th className="p-3.5">Stok (Before → After)</th>
                <th className="p-3.5">Reservasi</th>
                <th className="p-3.5">Catatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {movements.map((m) => (
                <tr key={m.id}>
                  <td className="p-3.5 text-taupe">{formatDate(m.created_at)}</td>
                  <td className="p-3.5 font-semibold">{m.product?.name || m.ingredient?.name}</td>
                  <td className="p-3.5 font-mono uppercase">{m.movement_type}</td>
                  <td className="p-3.5 font-mono">{m.quantity_change}</td>
                  <td className="p-3.5 font-mono">{m.stock_before} → {m.stock_after}</td>
                  <td className="p-3.5 font-mono">{m.reserved_before} → {m.reserved_after}</td>
                  <td className="p-3.5 text-taupe">{m.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import apiClient from '../../api/client';
import { formatIDR } from '../../utils/formatters';
import { useNotification } from '../../context/NotificationContext';

const EMPTY = {
  ingredient_category_id: '',
  code: '',
  name: '',
  ingredient_type: 'aroma_concentrate',
  default_note_layer: 'middle',
  aroma_profile: '',
  description: '',
  unit: 'ml',
  stock: 1000,
  min_stock_alert: 150,
  max_usage_percent: 20,
  max_concentrate_share_percent: 50,
  price_per_ml: 15000,
  is_active: true,
};

export default function AdminIngredientsPage() {
  const [ingredients, setIngredients] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [catName, setCatName] = useState('');
  const { notify } = useNotification();

  const load = () => {
    Promise.all([apiClient.get('/admin/ingredients'), apiClient.get('/admin/ingredient-categories')]).then(([i, c]) => {
      setIngredients(i.data.data || []);
      const cats = c.data.data || [];
      setCategories(cats);
      if (!form.ingredient_category_id && cats[0]) {
        setForm((f) => ({ ...f, ingredient_category_id: cats[0].id }));
      }
    });
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const submitIngredient = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await apiClient.put(`/admin/ingredients/${editing.id}`, form);
        notify('Bahan racikan diperbarui.', 'success');
      } else {
        await apiClient.post('/admin/ingredients', form);
        notify('Bahan racikan ditambahkan.', 'success');
      }
      setEditing(null);
      setForm({ ...EMPTY, ingredient_category_id: categories[0]?.id || '' });
      load();
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal menyimpan bahan racikan.', 'error');
    }
  };

  const addCategory = async (e) => {
    e.preventDefault();
    if (!catName.trim()) return;
    await apiClient.post('/admin/ingredient-categories', { name: catName });
    setCatName('');
    load();
    notify('Kategori bahan ditambahkan.', 'success');
  };

  const remove = async (id) => {
    if (!window.confirm('Hapus bahan ini?')) return;
    await apiClient.delete(`/admin/ingredients/${id}`);
    load();
    notify('Bahan dihapus.', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-hover">Custom Lab Inventory</p>
          <h1 className="font-display text-4xl text-charcoal">CRUD Bahan Racikan (Ingredients)</h1>
        </div>
        <form onSubmit={addCategory} className="flex gap-2 text-xs">
          <input placeholder="Kategori bahan baru..." value={catName} onChange={(e) => setCatName(e.target.value)} className="px-3 py-2 border border-hairline bg-ivory-card" />
          <button type="submit" className="px-4 py-2 border border-charcoal uppercase tracking-wider">Tambah Kategori</button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={submitIngredient} className="lg:col-span-4 bg-ivory-card border border-hairline p-5 space-y-3 text-xs">
          <h2 className="font-display text-2xl">{editing ? 'Edit Bahan' : 'Tambah Bahan Baru'}</h2>
          <select required value={form.ingredient_category_id} onChange={(e) => setForm({ ...form, ingredient_category_id: Number(e.target.value) })} className="w-full px-3 py-2 border border-hairline bg-ivory">
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-2">
            <input required placeholder="Kode (ING-XXX)" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory" />
            <input required placeholder="Nama Bahan" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <select value={form.ingredient_type} onChange={(e) => setForm({ ...form, ingredient_type: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory">
              <option value="aroma_concentrate">Konsentrat Aroma</option>
              <option value="fixative">Fixative</option>
              <option value="solvent">Pelarut (Solvent)</option>
            </select>
            <select value={form.default_note_layer} onChange={(e) => setForm({ ...form, default_note_layer: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory">
              <option value="top">Top</option>
              <option value="middle">Middle</option>
              <option value="base">Base</option>
              <option value="none">None (Solvent)</option>
            </select>
          </div>
          <input required placeholder="Profil Aroma" value={form.aroma_profile} onChange={(e) => setForm({ ...form, aroma_profile: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-taupe">Stok (ml)</label>
              <input type="number" required value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
            </div>
            <div>
              <label className="text-[10px] text-taupe">Harga / ml</label>
              <input type="number" required value={form.price_per_ml} onChange={(e) => setForm({ ...form, price_per_ml: Number(e.target.value) })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
            </div>
            <div>
              <label className="text-[10px] text-taupe">Maks Final %</label>
              <input type="number" step="0.1" required value={form.max_usage_percent} onChange={(e) => setForm({ ...form, max_usage_percent: Number(e.target.value) })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
            </div>
            <div>
              <label className="text-[10px] text-taupe">Maks Porsi Konsentrat %</label>
              <input type="number" step="0.1" required value={form.max_concentrate_share_percent} onChange={(e) => setForm({ ...form, max_concentrate_share_percent: Number(e.target.value) })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
            </div>
          </div>
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /> Aktif di Lab
          </label>
          <div className="flex gap-2">
            <button type="submit" className="px-5 py-2 bg-obsidian text-ivory uppercase tracking-wider">Simpan</button>
            {editing && <button type="button" onClick={() => { setEditing(null); setForm(EMPTY); }} className="px-4 py-2 border border-hairline">Batal</button>}
          </div>
        </form>

        <div className="lg:col-span-8 bg-ivory-card border border-hairline overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-ivory border-b border-hairline text-[10px] uppercase text-taupe">
              <tr>
                <th className="p-3">Bahan</th>
                <th className="p-3">Tipe</th>
                <th className="p-3">Stok / Reservasi</th>
                <th className="p-3">Batas Aman</th>
                <th className="p-3">Harga/ml</th>
                <th className="p-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {ingredients.map((i) => (
                <tr key={i.id}>
                  <td className="p-3">
                    <p className="font-semibold">{i.name}</p>
                    <p className="font-mono text-[10px] text-taupe">{i.code} · {i.default_note_layer}</p>
                  </td>
                  <td className="p-3">{i.ingredient_type}</td>
                  <td className="p-3 font-mono">
                    {i.stock} {i.unit} <span className="text-taupe">(Res: {i.reserved_stock})</span>
                  </td>
                  <td className="p-3 font-mono">{i.max_usage_percent}% / {i.max_concentrate_share_percent}%</td>
                  <td className="p-3 font-mono">{formatIDR(i.price_per_ml)}</td>
                  <td className="p-3 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditing(i);
                        setForm({
                          ingredient_category_id: i.ingredient_category_id,
                          code: i.code,
                          name: i.name,
                          ingredient_type: i.ingredient_type,
                          default_note_layer: i.default_note_layer,
                          aroma_profile: i.aroma_profile,
                          description: i.description || '',
                          unit: i.unit,
                          stock: Number(i.stock),
                          min_stock_alert: Number(i.min_stock_alert),
                          max_usage_percent: Number(i.max_usage_percent),
                          max_concentrate_share_percent: Number(i.max_concentrate_share_percent),
                          price_per_ml: Number(i.price_per_ml),
                          is_active: Boolean(i.is_active),
                        });
                      }}
                      className="p-1.5 border border-hairline"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button type="button" onClick={() => remove(i.id)} className="p-1.5 border border-hairline text-burgundy">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

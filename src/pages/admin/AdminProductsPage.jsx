import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import apiClient from '../../api/client';
import { formatIDR, productTypeLabel } from '../../utils/formatters';
import { useNotification } from '../../context/NotificationContext';

const EMPTY_FORM = {
  category_id: '',
  brand: 'HALVOR',
  origin: 'house',
  sku: '',
  name: '',
  product_type: 'finished_perfume',
  concentration: 'Eau de Parfum',
  volume_ml: 50,
  price: 1200000,
  stock: 15,
  min_stock_alert: 5,
  scent_character: '',
  intensity: 'moderate',
  gender_target: 'unisex',
  description: '',
  image_url: '/images/products/obsidian-cedar.svg',
  is_featured: false,
  is_active: true,
  notes: [],
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [allNotes, setAllNotes] = useState([]);
  const [filterType, setFilterType] = useState('');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [showModal, setShowModal] = useState(false);

  const { notify } = useNotification();

  const load = () => {
    apiClient.get('/admin/products', { params: { product_type: filterType || undefined } }).then((res) => {
      setProducts(res.data.data || []);
    });
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterType]);

  useEffect(() => {
    Promise.all([apiClient.get('/admin/categories'), apiClient.get('/admin/fragrance-notes')]).then(([c, n]) => {
      setCategories(c.data.data || []);
      setAllNotes(n.data.data || []);
    });
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({ ...EMPTY_FORM, category_id: categories[0]?.id || '' });
    setShowModal(true);
  };

  const openEdit = (p) => {
    setEditing(p);
    setForm({
      category_id: p.category_id,
      brand: p.brand || 'HALVOR',
      origin: p.origin || 'house',
      sku: p.sku,
      name: p.name,
      product_type: p.product_type,
      concentration: p.concentration || '',
      volume_ml: p.volume_ml,
      price: Number(p.price),
      stock: p.stock,
      min_stock_alert: p.min_stock_alert,
      scent_character: p.scent_character || '',
      intensity: p.intensity,
      gender_target: p.gender_target,
      description: p.description,
      image_url: p.image_url || '/images/products/obsidian-cedar.svg',
      is_featured: Boolean(p.is_featured),
      is_active: Boolean(p.is_active),
      notes: (p.product_notes || []).map((pn) => ({
        fragrance_note_id: pn.fragrance_note_id,
        note_layer: pn.note_layer,
        intensity_weight: pn.intensity_weight || 60,
      })),
    });
    setShowModal(true);
  };

  const toggleNote = (note) => {
    const exists = form.notes.some((n) => n.fragrance_note_id === note.id);
    if (exists) {
      setForm({ ...form, notes: form.notes.filter((n) => n.fragrance_note_id !== note.id) });
    } else {
      setForm({
        ...form,
        notes: [...form.notes, { fragrance_note_id: note.id, note_layer: note.default_layer, intensity_weight: 70 }],
      });
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await apiClient.put(`/admin/products/${editing.id}`, form);
        notify('Produk berhasil diperbarui.', 'success');
      } else {
        await apiClient.post('/admin/products', form);
        notify('Produk baru ditambahkan.', 'success');
      }
      setShowModal(false);
      load();
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal menyimpan produk.', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus produk ini?')) return;
    await apiClient.delete(`/admin/products/${id}`);
    notify('Produk dihapus.', 'info');
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-hover">Katalog E-Commerce</p>
          <h1 className="font-display text-4xl text-charcoal">Produk Parfum Jadi & Bibit Parfum</h1>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-obsidian text-ivory text-xs uppercase tracking-wider hover:bg-champagne hover:text-obsidian"
        >
          <Plus className="w-4 h-4" /> Tambah Produk
        </button>
      </div>

      <div className="flex gap-2">
        {[
          { v: '', l: 'Semua Produk' },
          { v: 'finished_perfume', l: 'Parfum Jadi' },
          { v: 'fragrance_oil', l: 'Bibit Parfum' },
        ].map((t) => (
          <button
            key={t.v || 'all'}
            type="button"
            onClick={() => setFilterType(t.v)}
            className={`px-4 py-2 text-xs uppercase tracking-wider border ${
              filterType === t.v ? 'bg-charcoal text-ivory border-charcoal' : 'bg-ivory-card border-hairline'
            }`}
          >
            {t.l}
          </button>
        ))}
      </div>

      <div className="bg-ivory-card border border-hairline overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-hairline bg-ivory text-[10px] uppercase tracking-wider text-taupe">
            <tr>
              <th className="p-3.5">Produk</th>
              <th className="p-3.5">SKU</th>
              <th className="p-3.5">Tipe</th>
              <th className="p-3.5">Harga</th>
              <th className="p-3.5">Stok</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="p-3.5">
                  <div className="flex items-center gap-3">
                    <img src={p.image_url || '/images/products/obsidian-cedar.svg'} alt={p.name} className="w-10 h-12 object-cover border border-hairline" />
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-champagne-hover">{p.brand || 'HALVOR'}</p>
                      <p className="font-semibold text-charcoal">{p.name}</p>
                      <p className="text-[11px] text-taupe">{p.category?.name} · {p.volume_ml}ml</p>
                    </div>
                  </div>
                </td>
                <td className="p-3.5 font-mono">{p.sku}</td>
                <td className="p-3.5">{productTypeLabel(p.product_type)}</td>
                <td className="p-3.5 font-mono">{formatIDR(p.price)}</td>
                <td className="p-3.5 font-mono">{p.stock}</td>
                <td className="p-3.5">{p.is_active ? 'Aktif' : 'Nonaktif'}</td>
                <td className="p-3.5 text-right space-x-2">
                  <button type="button" onClick={() => openEdit(p)} className="p-1.5 border border-hairline hover:border-champagne">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" onClick={() => handleDelete(p.id)} className="p-1.5 border border-hairline hover:border-burgundy text-burgundy">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-obsidian/70 flex items-center justify-center p-4 overflow-y-auto">
          <form onSubmit={submit} className="bg-ivory-card border border-champagne max-w-2xl w-full p-6 space-y-4 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <h2 className="font-display text-2xl">{editing ? 'Edit Produk' : 'Tambah Produk Baru'}</h2>
              <button type="button" onClick={() => setShowModal(false)}><X className="w-5 h-5" /></button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-[10px] uppercase text-taupe mb-1">Kategori *</label>
                <select required value={form.category_id} onChange={(e) => setForm({ ...form, category_id: Number(e.target.value) })} className="w-full px-3 py-2 border border-hairline bg-ivory">
                  {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase text-taupe mb-1">Tipe Produk *</label>
                <select value={form.product_type} onChange={(e) => setForm({ ...form, product_type: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory">
                  <option value="finished_perfume">Parfum Jadi</option>
                  <option value="fragrance_oil">Bibit Parfum</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase text-taupe mb-1">Merek (Brand) *</label>
                <input required value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} placeholder="HALVOR, Saff & Co., Le Labo..." className="w-full px-3 py-2 border border-hairline bg-ivory" />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-taupe mb-1">Asal Brand *</label>
                <select value={form.origin} onChange={(e) => setForm({ ...form, origin: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory">
                  <option value="house">HALVOR House</option>
                  <option value="local">Lokal Indonesia</option>
                  <option value="international">Internasional</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] uppercase text-taupe mb-1">SKU *</label>
                <input required value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-taupe mb-1">Nama Produk *</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-taupe mb-1">Konsentrasi</label>
                <input value={form.concentration} onChange={(e) => setForm({ ...form, concentration: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-taupe mb-1">Volume (ml) *</label>
                <input type="number" required value={form.volume_ml} onChange={(e) => setForm({ ...form, volume_ml: Number(e.target.value) })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-taupe mb-1">Harga (IDR) *</label>
                <input type="number" required value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-taupe mb-1">Stok *</label>
                <input type="number" required value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-taupe mb-1">Karakter Aroma</label>
                <input value={form.scent_character} onChange={(e) => setForm({ ...form, scent_character: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
              </div>
              <div>
                <label className="block text-[10px] uppercase text-taupe mb-1">Intensitas</label>
                <select value={form.intensity} onChange={(e) => setForm({ ...form, intensity: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory">
                  <option value="light">Light</option>
                  <option value="moderate">Moderate</option>
                  <option value="strong">Strong</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[10px] uppercase text-taupe mb-1">URL Gambar Produk</label>
                <input value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[10px] uppercase text-taupe mb-1">Deskripsi *</label>
                <textarea required rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
              </div>
            </div>

            <div className="flex gap-4 text-xs">
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} /> Produk Unggulan
              </label>
              <label className="inline-flex items-center gap-2">
                <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /> Aktif di Katalog
              </label>
            </div>

            <div className="space-y-2">
              <p className="text-[10px] uppercase tracking-wider text-taupe">Fragrance Notes Terkait</p>
              <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-2 border border-hairline bg-ivory">
                {allNotes.map((n) => {
                  const active = form.notes.some((x) => x.fragrance_note_id === n.id);
                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => toggleNote(n)}
                      className={`px-2.5 py-1 text-[11px] border ${
                        active ? 'bg-charcoal text-ivory border-charcoal' : 'bg-ivory-card border-hairline'
                      }`}
                    >
                      {n.name} ({n.default_layer})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-hairline">
              <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-hairline text-xs">Batal</button>
              <button type="submit" className="px-6 py-2 bg-obsidian text-ivory text-xs uppercase tracking-wider">Simpan Produk</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

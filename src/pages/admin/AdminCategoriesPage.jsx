import { useEffect, useState } from 'react';
import { Trash2, Pencil } from 'lucide-react';
import apiClient from '../../api/client';
import { useNotification } from '../../context/NotificationContext';

export default function AdminCategoriesPage() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', is_active: true });
  const { notify } = useNotification();

  const load = () => apiClient.get('/admin/categories').then((res) => setItems(res.data.data || []));

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await apiClient.put(`/admin/categories/${editing.id}`, form);
        notify('Kategori diperbarui.', 'success');
      } else {
        await apiClient.post('/admin/categories', form);
        notify('Kategori ditambahkan.', 'success');
      }
      setEditing(null);
      setForm({ name: '', description: '', is_active: true });
      load();
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal menyimpan kategori.', 'error');
    }
  };

  const remove = async (id) => {
    try {
      await apiClient.delete(`/admin/categories/${id}`);
      notify('Kategori dihapus.', 'info');
      load();
    } catch (err) {
      notify(err.response?.data?.message || 'Kategori gagal dihapus.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-charcoal">CRUD Kategori Produk</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={submit} className="lg:col-span-4 bg-ivory-card border border-hairline p-5 space-y-3 text-xs">
          <h2 className="font-display text-2xl">{editing ? 'Edit Kategori' : 'Tambah Kategori'}</h2>
          <input required placeholder="Nama Kategori" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
          <textarea rows={3} placeholder="Deskripsi" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
          <label className="inline-flex items-center gap-2">
            <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} /> Aktif
          </label>
          <div className="flex gap-2">
            <button type="submit" className="px-5 py-2 bg-obsidian text-ivory uppercase tracking-wider">Simpan</button>
            {editing && (
              <button type="button" onClick={() => { setEditing(null); setForm({ name: '', description: '', is_active: true }); }} className="px-4 py-2 border border-hairline">
                Batal
              </button>
            )}
          </div>
        </form>

        <div className="lg:col-span-8 bg-ivory-card border border-hairline overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-ivory border-b border-hairline text-[10px] uppercase text-taupe">
              <tr>
                <th className="p-3.5">Nama</th>
                <th className="p-3.5">Produk</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {items.map((c) => (
                <tr key={c.id}>
                  <td className="p-3.5">
                    <p className="font-semibold">{c.name}</p>
                    <p className="text-taupe text-[11px]">{c.description}</p>
                  </td>
                  <td className="p-3.5 font-mono">{c.products_count}</td>
                  <td className="p-3.5">{c.is_active ? 'Aktif' : 'Nonaktif'}</td>
                  <td className="p-3.5 text-right space-x-2">
                    <button type="button" onClick={() => { setEditing(c); setForm({ name: c.name, description: c.description || '', is_active: Boolean(c.is_active) }); }} className="p-1.5 border border-hairline">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button type="button" onClick={() => remove(c.id)} className="p-1.5 border border-hairline text-burgundy">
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

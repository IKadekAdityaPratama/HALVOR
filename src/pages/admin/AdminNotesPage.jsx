import { useEffect, useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import apiClient from '../../api/client';
import { useNotification } from '../../context/NotificationContext';

export default function AdminNotesPage() {
  const [notes, setNotes] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', default_layer: 'top', aroma_family: 'Citrus', description: '' });
  const { notify } = useNotification();

  const load = () => apiClient.get('/admin/fragrance-notes').then((res) => setNotes(res.data.data || []));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await apiClient.put(`/admin/fragrance-notes/${editing.id}`, form);
        notify('Fragrance note diperbarui.', 'success');
      } else {
        await apiClient.post('/admin/fragrance-notes', form);
        notify('Fragrance note ditambahkan.', 'success');
      }
      setEditing(null);
      setForm({ name: '', default_layer: 'top', aroma_family: 'Citrus', description: '' });
      load();
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal menyimpan fragrance note.', 'error');
    }
  };

  const remove = async (id) => {
    try {
      await apiClient.delete(`/admin/fragrance-notes/${id}`);
      notify('Fragrance note dihapus.', 'info');
      load();
    } catch (err) {
      notify(err.response?.data?.message || 'Note masih digunakan produk.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-charcoal">CRUD Fragrance Notes</h1>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={submit} className="lg:col-span-4 bg-ivory-card border border-hairline p-5 space-y-3 text-xs">
          <h2 className="font-display text-2xl">{editing ? 'Edit Note' : 'Tambah Fragrance Note'}</h2>
          <input required placeholder="Nama Note (mis. Calabrian Bergamot)" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
          <select value={form.default_layer} onChange={(e) => setForm({ ...form, default_layer: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory">
            <option value="top">Top Note</option>
            <option value="middle">Middle Note</option>
            <option value="base">Base Note</option>
          </select>
          <input required placeholder="Keluarga Aroma (Citrus, Woody, Floral...)" value={form.aroma_family} onChange={(e) => setForm({ ...form, aroma_family: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
          <textarea rows={2} placeholder="Deskripsi" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
          <div className="flex gap-2">
            <button type="submit" className="px-5 py-2 bg-obsidian text-ivory uppercase tracking-wider">Simpan</button>
            {editing && <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 border border-hairline">Batal</button>}
          </div>
        </form>

        <div className="lg:col-span-8 bg-ivory-card border border-hairline overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-ivory border-b border-hairline text-[10px] uppercase text-taupe">
              <tr>
                <th className="p-3.5">Note</th>
                <th className="p-3.5">Layer</th>
                <th className="p-3.5">Rumpun</th>
                <th className="p-3.5">Produk</th>
                <th className="p-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {notes.map((n) => (
                <tr key={n.id}>
                  <td className="p-3.5 font-semibold">{n.name}</td>
                  <td className="p-3.5 uppercase">{n.default_layer}</td>
                  <td className="p-3.5">{n.aroma_family}</td>
                  <td className="p-3.5 font-mono">{n.products_count}</td>
                  <td className="p-3.5 text-right space-x-2">
                    <button type="button" onClick={() => { setEditing(n); setForm({ name: n.name, default_layer: n.default_layer, aroma_family: n.aroma_family, description: n.description || '' }); }} className="p-1.5 border border-hairline">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button type="button" onClick={() => remove(n.id)} className="p-1.5 border border-hairline text-burgundy">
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

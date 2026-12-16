import { useEffect, useState } from 'react';
import apiClient from '../../api/client';
import { useNotification } from '../../context/NotificationContext';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState([]);
  const { notify } = useNotification();

  useEffect(() => {
    apiClient.get('/admin/settings').then((res) => setSettings(res.data.data || []));
  }, []);

  const updateVal = (key, value) => {
    setSettings((prev) => prev.map((s) => (s.key === key ? { ...s, value } : s)));
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      await apiClient.put('/admin/settings', {
        settings: settings.map((s) => ({ key: s.key, value: s.value })),
      });
      notify('Pengaturan toko berhasil disimpan.', 'success');
    } catch {
      notify('Gagal menyimpan pengaturan.', 'error');
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <h1 className="font-display text-4xl text-charcoal">Pengaturan Toko HALVOR</h1>
      <form onSubmit={submit} className="bg-ivory-card border border-hairline p-6 space-y-4 text-xs">
        {settings.map((s) => (
          <div key={s.key} className="grid grid-cols-1 sm:grid-cols-3 gap-2 items-center border-b border-hairline/60 pb-3">
            <div>
              <p className="font-semibold text-charcoal">{s.key}</p>
              <p className="text-[11px] text-taupe">{s.description}</p>
            </div>
            <div className="sm:col-span-2">
              <input
                value={s.value || ''}
                onChange={(e) => updateVal(s.key, e.target.value)}
                className="w-full px-3 py-2 border border-hairline bg-ivory"
              />
            </div>
          </div>
        ))}
        <button type="submit" className="px-6 py-2.5 bg-obsidian text-ivory uppercase tracking-wider">
          Simpan Semua Pengaturan
        </button>
      </form>
    </div>
  );
}

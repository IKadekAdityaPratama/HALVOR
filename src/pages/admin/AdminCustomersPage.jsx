import { useEffect, useState } from 'react';
import apiClient from '../../api/client';
import { formatDate } from '../../utils/formatters';
import { useNotification } from '../../context/NotificationContext';

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState([]);
  const { notify } = useNotification();

  const load = () => apiClient.get('/admin/customers').then((res) => setCustomers(res.data.data || []));
  useEffect(() => { load(); }, []);

  const toggleActive = async (id) => {
    const { data } = await apiClient.patch(`/admin/customers/${id}/toggle-active`);
    notify(data.message, 'info');
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-charcoal">Manajemen Pelanggan</h1>
      <div className="bg-ivory-card border border-hairline overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-ivory border-b border-hairline text-[10px] uppercase text-taupe">
            <tr>
              <th className="p-3.5">Nama</th>
              <th className="p-3.5">Email & Telepon</th>
              <th className="p-3.5">Pesanan</th>
              <th className="p-3.5">Formula</th>
              <th className="p-3.5">Konsultasi</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {customers.map((c) => (
              <tr key={c.id}>
                <td className="p-3.5">
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-[10px] text-taupe">Bergabung {formatDate(c.created_at)}</p>
                </td>
                <td className="p-3.5">
                  <p>{c.email}</p>
                  <p className="text-taupe">{c.phone || '-'}</p>
                </td>
                <td className="p-3.5 font-mono">{c.orders_count}</td>
                <td className="p-3.5 font-mono">{c.custom_formulas_count}</td>
                <td className="p-3.5 font-mono">{c.ai_consultations_count}</td>
                <td className="p-3.5">{c.is_active ? 'Aktif' : 'Nonaktif'}</td>
                <td className="p-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => toggleActive(c.id)}
                    className="px-3 py-1.5 border border-charcoal text-[11px] uppercase tracking-wider hover:bg-charcoal hover:text-ivory"
                  >
                    {c.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

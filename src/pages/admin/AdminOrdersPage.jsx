import { useEffect, useState } from 'react';
import { Truck, X } from 'lucide-react';
import apiClient from '../../api/client';
import { formatDate, formatIDR } from '../../utils/formatters';
import { StatusBadge } from '../../components/common/Badge';
import { useNotification } from '../../context/NotificationContext';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [editingShip, setEditingShip] = useState(null);
  const [shipForm, setShipForm] = useState({
    courier_name: 'JNE',
    service_type: 'REG',
    tracking_number: '',
    status: 'shipped',
    notes: '',
  });
  const { notify } = useNotification();

  const load = () => apiClient.get('/admin/orders').then((res) => setOrders(res.data.data || []));
  useEffect(() => { load(); }, []);

  const updateOrderStatus = async (orderId, order_status) => {
    await apiClient.patch(`/admin/orders/${orderId}/status`, { order_status });
    notify('Status pesanan diperbarui.', 'success');
    load();
  };

  const openShipment = (o) => {
    setEditingShip(o);
    setShipForm({
      courier_name: o.shipment?.courier_name || 'JNE',
      service_type: o.shipment?.service_type || 'REG',
      tracking_number: o.shipment?.tracking_number || '',
      status: o.shipment?.status || 'shipped',
      notes: o.shipment?.notes || '',
    });
  };

  const saveShipment = async (e) => {
    e.preventDefault();
    try {
      await apiClient.put(`/admin/orders/${editingShip.id}/shipment`, shipForm);
      notify('Data pengiriman & resi diperbarui.', 'success');
      setEditingShip(null);
      load();
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal memperbarui pengiriman.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-hover">Fulfillment</p>
        <h1 className="font-display text-4xl text-charcoal">Manajemen Pesanan & Pengiriman</h1>
      </div>

      <div className="bg-ivory-card border border-hairline overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-ivory border-b border-hairline text-[10px] uppercase text-taupe">
            <tr>
              <th className="p-3.5">Order</th>
              <th className="p-3.5">Pelanggan</th>
              <th className="p-3.5">Tipe</th>
              <th className="p-3.5">Total</th>
              <th className="p-3.5">Bayar</th>
              <th className="p-3.5">Status Order</th>
              <th className="p-3.5">Resi</th>
              <th className="p-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="p-3.5">
                  <p className="font-mono font-semibold">{o.order_number}</p>
                  <p className="text-[10px] text-taupe">{formatDate(o.created_at)}</p>
                </td>
                <td className="p-3.5">{o.user?.name}</td>
                <td className="p-3.5 uppercase">{o.order_type}</td>
                <td className="p-3.5 font-mono">{formatIDR(o.total_amount)}</td>
                <td className="p-3.5"><StatusBadge status={o.payment_status} /></td>
                <td className="p-3.5">
                  <select
                    value={o.order_status}
                    onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                    className="px-2 py-1 border border-hairline bg-ivory text-xs"
                  >
                    <option value="pending_payment">pending_payment</option>
                    <option value="payment_verified">payment_verified</option>
                    <option value="processing">processing</option>
                    <option value="shipped">shipped</option>
                    <option value="completed">completed</option>
                    <option value="cancelled">cancelled</option>
                  </select>
                </td>
                <td className="p-3.5 font-mono text-[11px]">{o.shipment?.tracking_number || '-'}</td>
                <td className="p-3.5 text-right">
                  <button
                    type="button"
                    onClick={() => openShipment(o)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 border border-charcoal text-[11px] uppercase tracking-wider hover:bg-charcoal hover:text-ivory"
                  >
                    <Truck className="w-3.5 h-3.5" /> Resi
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editingShip && (
        <div className="fixed inset-0 z-50 bg-obsidian/70 flex items-center justify-center p-4">
          <form onSubmit={saveShipment} className="bg-ivory-card border border-champagne max-w-md w-full p-6 space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-hairline pb-3">
              <h2 className="font-display text-2xl">Pengiriman {editingShip.order_number}</h2>
              <button type="button" onClick={() => setEditingShip(null)}><X className="w-5 h-5" /></button>
            </div>
            <input required placeholder="Kurir" value={shipForm.courier_name} onChange={(e) => setShipForm({ ...shipForm, courier_name: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
            <input placeholder="Layanan (REG/YES)" value={shipForm.service_type} onChange={(e) => setShipForm({ ...shipForm, service_type: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory" />
            <input placeholder="Nomor Resi" value={shipForm.tracking_number} onChange={(e) => setShipForm({ ...shipForm, tracking_number: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory font-mono" />
            <select value={shipForm.status} onChange={(e) => setShipForm({ ...shipForm, status: e.target.value })} className="w-full px-3 py-2 border border-hairline bg-ivory">
              <option value="pending">Pending</option>
              <option value="packed">Packed</option>
              <option value="shipped">Shipped</option>
              <option value="in_transit">In Transit</option>
              <option value="delivered">Delivered</option>
            </select>
            <button type="submit" className="w-full py-2.5 bg-obsidian text-ivory uppercase tracking-wider">Simpan Pengiriman</button>
          </form>
        </div>
      )}
    </div>
  );
}

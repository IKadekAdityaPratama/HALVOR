import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import apiClient from '../../api/client';
import { formatDate, formatIDR } from '../../utils/formatters';
import { StatusBadge } from '../../components/common/Badge';
import { useNotification } from '../../context/NotificationContext';

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [filterStatus, setFilterStatus] = useState('');
  const { notify } = useNotification();

  const load = () => {
    apiClient
      .get('/admin/payments', { params: { status: filterStatus || undefined } })
      .then((res) => setPayments(res.data.data || []));
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterStatus]);

  const handleVerify = async (paymentId, approve) => {
    let reason = '';
    if (!approve) {
      reason = window.prompt('Masukkan alasan penolakan pembayaran:', 'Bukti transfer tidak terbaca / nominal tidak sesuai');
      if (reason === null) return;
    }

    try {
      const { data } = await apiClient.post(`/admin/payments/${paymentId}/verify`, {
        approve,
        rejection_reason: reason || null,
      });
      notify(data.message, 'success');
      load();
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal memverifikasi pembayaran.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-hover">Finance & Settlement</p>
        <h1 className="font-display text-4xl text-charcoal">Verifikasi Pembayaran</h1>
      </div>

      <div className="flex gap-2">
        {[
          { v: '', l: 'Semua' },
          { v: 'pending_verification', l: 'Menunggu Verifikasi' },
          { v: 'verified', l: 'Terverifikasi' },
          { v: 'rejected', l: 'Ditolak' },
        ].map((t) => (
          <button
            key={t.v || 'all'}
            type="button"
            onClick={() => setFilterStatus(t.v)}
            className={`px-4 py-2 text-xs uppercase tracking-wider border ${
              filterStatus === t.v ? 'bg-charcoal text-ivory border-charcoal' : 'bg-ivory-card border-hairline'
            }`}
          >
            {t.l}
          </button>
        ))}
      </div>

      <div className="bg-ivory-card border border-hairline overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-ivory border-b border-hairline text-[10px] uppercase text-taupe">
            <tr>
              <th className="p-3.5">Order</th>
              <th className="p-3.5">Pelanggan</th>
              <th className="p-3.5">Metode / Pengirim</th>
              <th className="p-3.5">Nominal</th>
              <th className="p-3.5">Bukti</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline">
            {payments.map((p) => (
              <tr key={p.id}>
                <td className="p-3.5 font-mono font-semibold">{p.order?.order_number}</td>
                <td className="p-3.5">
                  <p>{p.order?.user?.name}</p>
                  <p className="text-[10px] text-taupe">{formatDate(p.paid_at || p.created_at)}</p>
                </td>
                <td className="p-3.5">
                  <p className="uppercase">{p.payment_method}</p>
                  <p className="text-[11px] text-taupe">{p.bank_name} · {p.account_name || '-'}</p>
                </td>
                <td className="p-3.5 font-mono font-semibold">{formatIDR(p.amount)}</td>
                <td className="p-3.5">
                  {p.proof_image_url ? (
                    p.proof_image_url.startsWith('/storage/') ? (
                      <a href={p.proof_image_url} target="_blank" rel="noreferrer" className="underline text-champagne-hover">
                        Lihat Gambar
                      </a>
                    ) : (
                      <span className="font-mono text-[11px]">{p.proof_image_url}</span>
                    )
                  ) : (
                    <span className="text-taupe">Belum diunggah</span>
                  )}
                </td>
                <td className="p-3.5"><StatusBadge status={p.status} /></td>
                <td className="p-3.5 text-right space-x-2">
                  {p.status !== 'verified' && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleVerify(p.id, true)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-sage text-ivory text-[11px] uppercase tracking-wider"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Setujui
                      </button>
                      <button
                        type="button"
                        onClick={() => handleVerify(p.id, false)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 border border-burgundy text-burgundy text-[11px] uppercase tracking-wider"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Tolak
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

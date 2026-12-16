export function formatIDR(value) {
  const num = Number(value || 0);
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(num);
}

export function formatDate(isoString) {
  if (!isoString) return '-';
  return new Date(isoString).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function productTypeLabel(type) {
  return type === 'fragrance_oil' ? 'Bibit Parfum Murni' : 'Parfum Jadi';
}

export function statusBadgeMeta(status) {
  const map = {
    unpaid: { label: 'Belum Dibayar', tone: 'ochre' },
    pending_payment: { label: 'Menunggu Pembayaran', tone: 'ochre' },
    pending: { label: 'Menunggu', tone: 'ochre' },
    pending_verification: { label: 'Menunggu Verifikasi', tone: 'ochre' },
    paid: { label: 'Lunas', tone: 'sage' },
    verified: { label: 'Terverifikasi', tone: 'sage' },
    payment_verified: { label: 'Pembayaran Terverifikasi', tone: 'sage' },
    processing: { label: 'Diproses', tone: 'gold' },
    shipped: { label: 'Dikirim', tone: 'gold' },
    in_transit: { label: 'Dalam Pengiriman', tone: 'gold' },
    delivered: { label: 'Terkirim', tone: 'sage' },
    completed: { label: 'Selesai', tone: 'sage' },
    rejected: { label: 'Ditolak', tone: 'burgundy' },
    cancelled: { label: 'Dibatalkan', tone: 'burgundy' },
    pending_review: { label: 'Menunggu Review Formula', tone: 'ochre' },
    approved: { label: 'Formula Disetujui', tone: 'sage' },
    awaiting_approval: { label: 'Menunggu Persetujuan', tone: 'ochre' },
    confirmed_reserved: { label: 'Dikonfirmasi (Stok Direservasi)', tone: 'gold' },
    in_production: { label: 'Dalam Produksi', tone: 'gold' },
    quality_check: { label: 'Quality Control', tone: 'gold' },
    ready_to_ship: { label: 'Siap Dikirim', tone: 'sage' },
  };
  return map[status] || { label: status || '-', tone: 'neutral' };
}

import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, CreditCard, Truck, Plus } from 'lucide-react';
import apiClient from '../../api/client';
import { useCartStore } from '../../store/useCartStore';
import { useNotification } from '../../context/NotificationContext';
import { formatIDR } from '../../utils/formatters';

export default function CheckoutPage() {
  const { cart, fetchCart } = useCartStore();
  const [addresses, setAddresses] = useState([]);
  const [storeInfo, setStoreInfo] = useState(null);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('bank_transfer');
  const [courierName, setCourierName] = useState('JNE');
  const [customerNotes, setCustomerNotes] = useState('');
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [newAddr, setNewAddr] = useState({
    label: 'Rumah',
    recipient_name: '',
    recipient_phone: '',
    province: '',
    city: '',
    district: '',
    postal_code: '',
    street_address: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const { notify } = useNotification();
  const navigate = useNavigate();

  const loadData = async () => {
    const [addrRes, infoRes] = await Promise.all([
      apiClient.get('/addresses'),
      apiClient.get('/store-info'),
    ]);
    const list = addrRes.data.data || [];
    setAddresses(list);
    setStoreInfo(infoRes.data);
    const def = list.find((a) => a.is_default) || list[0];
    if (def) setSelectedAddressId(String(def.id));
    if (list.length === 0) setShowNewAddress(true);
  };

  useEffect(() => {
    loadData().catch(() => notify('Gagal memuat data checkout.', 'error'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    try {
      const { data } = await apiClient.post('/addresses', { ...newAddr, is_default: true });
      notify('Alamat pengiriman ditambahkan.', 'success');
      setShowNewAddress(false);
      await loadData();
      setSelectedAddressId(String(data.data.id));
    } catch (err) {
      notify(err.response?.data?.message || 'Gagal menyimpan alamat.', 'error');
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      notify('Pilih atau tambahkan alamat pengiriman terlebih dahulu.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const { data } = await apiClient.post('/checkout', {
        address_id: Number(selectedAddressId),
        payment_method: paymentMethod,
        courier_name: courierName,
        service_type: 'REG',
        customer_notes: customerNotes,
      });
      await fetchCart();
      notify(`Pesanan ${data.data.order_number} berhasil dibuat! Silakan unggah bukti pembayaran.`, 'success');
      navigate(`/my-orders?highlight=${data.data.order_number}`);
    } catch (err) {
      notify(err.response?.data?.message || 'Checkout gagal.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const shippingCost = Number(storeInfo?.default_shipping_cost || 25000);
  const total = Number(cart.subtotal || 0) + shippingCost;

  if (cart.items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-4xl">Keranjang Kosong</h1>
        <p className="text-xs text-taupe">Tambahkan produk atau formula custom terlebih dahulu sebelum checkout.</p>
        <Link to="/shop" className="inline-block px-6 py-2.5 bg-obsidian text-ivory text-xs uppercase tracking-wider">
          Kembali ke Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-hairline pb-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-champagne-hover">Final Step</p>
        <h1 className="font-display text-4xl sm:text-5xl text-charcoal mt-1">Checkout & Pembayaran</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Address Section */}
          <div className="bg-ivory-card border border-hairline p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <h2 className="font-display text-2xl inline-flex items-center gap-2">
                <MapPin className="w-5 h-5 text-champagne" /> Alamat Pengiriman
              </h2>
              <button
                type="button"
                onClick={() => setShowNewAddress((v) => !v)}
                className="text-xs uppercase tracking-wider text-champagne-hover inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> {showNewAddress ? 'Tutup Form' : 'Alamat Baru'}
              </button>
            </div>

            {addresses.length > 0 && (
              <div className="space-y-3">
                {addresses.map((addr) => (
                  <label
                    key={addr.id}
                    className={`block p-4 border cursor-pointer transition-colors ${
                      String(addr.id) === selectedAddressId ? 'border-champagne bg-champagne/10' : 'border-hairline bg-ivory'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="address"
                        checked={String(addr.id) === selectedAddressId}
                        onChange={() => setSelectedAddressId(String(addr.id))}
                        className="mt-1"
                      />
                      <div className="text-xs space-y-1">
                        <p className="font-semibold text-charcoal">
                          {addr.label} — {addr.recipient_name} ({addr.recipient_phone})
                        </p>
                        <p className="text-taupe">
                          {addr.street_address}, {addr.district}, {addr.city}, {addr.province} {addr.postal_code}
                        </p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            )}

            {showNewAddress && (
              <form onSubmit={handleSaveAddress} className="border-t border-hairline pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <input required placeholder="Label (Rumah/Kantor)" value={newAddr.label} onChange={(e) => setNewAddr({ ...newAddr, label: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory" />
                <input required placeholder="Nama Penerima" value={newAddr.recipient_name} onChange={(e) => setNewAddr({ ...newAddr, recipient_name: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory" />
                <input required placeholder="Telepon Penerima" value={newAddr.recipient_phone} onChange={(e) => setNewAddr({ ...newAddr, recipient_phone: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory" />
                <input required placeholder="Provinsi" value={newAddr.province} onChange={(e) => setNewAddr({ ...newAddr, province: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory" />
                <input required placeholder="Kota/Kabupaten" value={newAddr.city} onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory" />
                <input required placeholder="Kecamatan" value={newAddr.district} onChange={(e) => setNewAddr({ ...newAddr, district: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory" />
                <input required placeholder="Kode Pos" value={newAddr.postal_code} onChange={(e) => setNewAddr({ ...newAddr, postal_code: e.target.value })} className="px-3 py-2 border border-hairline bg-ivory" />
                <input required placeholder="Alamat Lengkap" value={newAddr.street_address} onChange={(e) => setNewAddr({ ...newAddr, street_address: e.target.value })} className="sm:col-span-2 px-3 py-2 border border-hairline bg-ivory" />
                <button type="submit" className="sm:col-span-2 py-2.5 bg-charcoal text-ivory uppercase tracking-wider">
                  Simpan Alamat
                </button>
              </form>
            )}
          </div>

          {/* Courier & Payment */}
          <div className="bg-ivory-card border border-hairline p-6 space-y-5">
            <h2 className="font-display text-2xl inline-flex items-center gap-2 border-b border-hairline pb-3 w-full">
              <Truck className="w-5 h-5 text-champagne" /> Pengiriman & Metode Pembayaran
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1">Kurir</label>
                <select
                  value={courierName}
                  onChange={(e) => setCourierName(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-ivory border border-hairline"
                >
                  {(storeInfo?.couriers || ['JNE', 'SiCepat', 'J&T Express']).map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1">Metode Pembayaran</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-ivory border border-hairline"
                >
                  <option value="bank_transfer">Transfer Bank (BCA / Mandiri)</option>
                  <option value="qris">QRIS HALVOR Atelier</option>
                </select>
              </div>
            </div>

            {storeInfo?.payment_accounts && (
              <div className="bg-ivory border border-hairline p-4 text-xs space-y-1">
                <p className="font-semibold uppercase tracking-wider text-[10px] text-champagne-hover inline-flex items-center gap-1">
                  <CreditCard className="w-3.5 h-3.5" /> Rekening Tujuan Pembayaran
                </p>
                <p>BCA: <span className="font-mono">{storeInfo.payment_accounts.bca}</span></p>
                <p>Mandiri: <span className="font-mono">{storeInfo.payment_accounts.mandiri}</span></p>
                <p>QRIS Merchant: <span className="font-mono">{storeInfo.payment_accounts.qris_merchant}</span></p>
              </div>
            )}

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-taupe mb-1">Catatan Pesanan (Opsional)</label>
              <textarea
                rows={2}
                value={customerNotes}
                onChange={(e) => setCustomerNotes(e.target.value)}
                placeholder="Misal: Sertakan kartu ucapan / label botol khusus"
                className="w-full px-3 py-2 text-sm bg-ivory border border-hairline"
              />
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-5 bg-ivory-card border border-hairline p-6 space-y-5">
          <h2 className="font-display text-2xl border-b border-hairline pb-3">Ringkasan Pesanan</h2>
          <div className="space-y-3 text-xs max-h-72 overflow-y-auto">
            {cart.items.map((item) => (
              <div key={item.id} className="flex justify-between gap-2 pb-2 border-b border-hairline/60">
                <div>
                  <p className="font-medium text-charcoal">
                    {item.item_type === 'custom_formula' ? item.custom_formula?.name : item.product?.name}
                  </p>
                  <p className="text-taupe">
                    {item.quantity}x · {item.item_type === 'custom_formula' ? `${item.concentration_label} ${item.volume_ml}ml` : 'Produk Katalog'}
                  </p>
                </div>
                <span className="font-mono">{formatIDR(Number(item.unit_price) * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs pt-2">
            <div className="flex justify-between">
              <span className="text-taupe">Subtotal</span>
              <span className="font-mono">{formatIDR(cart.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-taupe">Ongkos Kirim ({courierName})</span>
              <span className="font-mono">{formatIDR(shippingCost)}</span>
            </div>
            <div className="flex justify-between text-base font-semibold pt-3 border-t border-hairline">
              <span>Total Tagihan</span>
              <span className="font-mono">{formatIDR(total)}</span>
            </div>
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={handlePlaceOrder}
            className="w-full py-3.5 bg-obsidian text-ivory text-xs uppercase tracking-[0.2em] hover:bg-champagne hover:text-obsidian transition-colors disabled:opacity-50"
          >
            {submitting ? 'Membuat Pesanan...' : 'Buat Pesanan Sekarang'}
          </button>
        </div>
      </div>
    </div>
  );
}

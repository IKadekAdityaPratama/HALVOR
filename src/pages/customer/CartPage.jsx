import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, Info, FlaskConical, ArrowRight } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { useHalvorStore } from '../../store/useHalvorStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useNotification } from '../../context/NotificationContext';
import { formatIDR } from '../../utils/formatters';
import ProductImage from '../../components/common/ProductImage';

export default function CartPage() {
  const { cart, updateQuantity, removeItem, clearCart } = useCartStore();
  const { placeSimulatedOrder } = useHalvorStore();
  const { user } = useAuthStore();
  const { notify } = useNotification();
  const navigate = useNavigate();

  const handleRemove = (itemId, name) => {
    removeItem(itemId);
    notify(`${name} dihapus dari keranjang.`, 'info');
  };

  const handleSimulateOrder = () => {
    const order = placeSimulatedOrder(cart.items, user?.name || 'Pelanggan HALVOR');
    clearCart();
    notify(`Simulasi pesanan ${order.order_number} dibuat (stok belum dikurangi).`, 'success');
    navigate('/my-orders');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="border-b border-neutral-200 pb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B3E] font-semibold">
            Shopping Bag
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-neutral-950 mt-1">
            Keranjang Belanja
          </h1>
        </div>
        {cart.items.length > 0 && (
          <button
            type="button"
            onClick={() => {
              clearCart();
              notify('Keranjang dikosongkan.', 'info');
            }}
            className="text-xs uppercase tracking-[0.18em] text-neutral-500 hover:text-neutral-950 underline"
          >
            Kosongkan Keranjang
          </button>
        )}
      </div>

      {cart.items.length === 0 ? (
        <div className="border border-neutral-200 bg-[#FAF9F7] p-14 sm:p-20 text-center space-y-4">
          <ShoppingBag className="w-8 h-8 text-neutral-400 mx-auto" strokeWidth={1.5} />
          <h2 className="font-display text-3xl text-neutral-950">Keranjang Anda Kosong</h2>
          <p className="text-sm text-neutral-500 max-w-md mx-auto">
            Tambahkan parfum lokal favorit Anda atau racik parfum personal di Custom Perfume Lab.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/shop"
              className="px-7 py-3 bg-neutral-950 text-white text-xs uppercase tracking-[0.2em] hover:bg-[#C6A464] hover:text-neutral-950 transition-colors"
            >
              Jelajahi Katalog
            </Link>
            <Link
              to="/lab"
              className="px-7 py-3 border border-neutral-950 text-xs uppercase tracking-[0.2em] hover:bg-neutral-950 hover:text-white transition-colors"
            >
              Buka Custom Lab
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            {cart.items.map((item) => {
              const isCustom = item.item_type === 'custom_formula';
              const p = item.product;
              const title = isCustom ? item.custom_formula?.name : p?.name;

              return (
                <div
                  key={item.id}
                  className="bg-white border border-neutral-200 p-4 sm:p-5 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    {isCustom ? (
                      <div className="w-24 h-28 bg-neutral-950 text-[#C6A464] flex flex-col items-center justify-center border border-neutral-200 shrink-0 gap-1">
                        <FlaskConical className="w-6 h-6" />
                        <span className="text-[9px] uppercase tracking-widest">Custom</span>
                      </div>
                    ) : (
                      <Link to={`/products/${p?.slug}`} className="shrink-0">
                        <ProductImage
                          src={p?.image_url}
                          fallbackSrc={p?.fallback_image_url}
                          alt={title}
                          containerClassName="w-24 h-28 bg-[#FAF9F7] border border-neutral-100"
                          className="p-2"
                        />
                      </Link>
                    )}

                    <div className="space-y-1">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A7B3E] font-semibold">
                        {isCustom ? 'Bespoke Custom Lab' : p?.brand}
                      </p>
                      <h3 className="font-display text-2xl text-neutral-950">{title}</h3>
                      <p className="text-xs text-neutral-500">
                        {isCustom
                          ? `${item.concentration_label} · ${item.volume_ml} ml`
                          : `${p?.concentration} · ${p?.volume_ml} ml`}
                      </p>
                      <p className="font-mono text-xs text-neutral-700 pt-0.5">
                        {formatIDR(item.unit_price)} / item
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 self-end sm:self-center">
                    <div className="inline-flex items-center border border-neutral-300 bg-white">
                      <button
                        type="button"
                        aria-label="Kurangi"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 hover:bg-neutral-100"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-4 font-mono text-xs font-medium">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Tambah"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 hover:bg-neutral-100"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="font-mono text-sm font-semibold text-neutral-950 w-28 text-right">
                      {formatIDR(Number(item.unit_price) * item.quantity)}
                    </p>

                    <button
                      type="button"
                      aria-label="Hapus item"
                      onClick={() => handleRemove(item.id, title)}
                      className="p-1.5 text-neutral-400 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="lg:col-span-4 bg-[#FAF9F7] border border-neutral-200 p-6 space-y-5">
            <h2 className="font-display text-2xl text-neutral-950 border-b border-neutral-200 pb-3">
              Ringkasan Belanja
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-neutral-600">
                <span>Total Item</span>
                <span className="font-mono">{cart.total_items}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-neutral-950 pt-3 border-t border-neutral-200">
                <span>Total Harga</span>
                <span className="font-mono">{formatIDR(cart.subtotal)}</span>
              </div>
            </div>

            <div className="border border-neutral-300 bg-white p-4 flex items-start gap-3 text-xs text-neutral-600 leading-relaxed">
              <Info className="w-4 h-4 text-[#9A7B3E] shrink-0 mt-0.5" />
              <p>
                <strong>Simulasi Frontend:</strong> Pembayaran belum terintegrasi dengan payment gateway. Anda dapat membuat pesanan simulasi untuk menguji alur produksi Custom Perfume di halaman Pesanan &amp; Admin.
              </p>
            </div>

            <button
              type="button"
              onClick={handleSimulateOrder}
              className="w-full py-3.5 bg-neutral-950 text-white text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#C6A464] hover:text-neutral-950 transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Buat Pesanan (Simulasi)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}

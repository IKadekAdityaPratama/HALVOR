import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '../../data/products';
import { formatIDR } from '../../utils/formatters';
import ProductImage from '../../components/common/ProductImage';
import NotesPyramid from '../../components/product/NotesPyramid';
import ProductCard from '../../components/product/ProductCard';
import { useCartStore } from '../../store/useCartStore';
import { useNotification } from '../../context/NotificationContext';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const related = getRelatedProducts(product, 4);
  const [qty, setQty] = useState(1);

  const { addProduct } = useCartStore();
  const { notify } = useNotification();

  useEffect(() => {
    setQty(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
        <h1 className="font-display text-4xl text-neutral-950">Produk Tidak Ditemukan</h1>
        <p className="text-sm text-neutral-500">
          Parfum yang Anda cari tidak tersedia di katalog HALVOR.
        </p>
        <Link
          to="/shop"
          className="inline-block px-7 py-3 bg-neutral-950 text-white text-xs uppercase tracking-[0.2em]"
        >
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const handleAdd = () => {
    addProduct(product, qty);
    notify(`${qty}× ${product.name} ditambahkan ke keranjang.`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-20">
      <div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-neutral-500 hover:text-neutral-950 mb-8 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Katalog
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Product Image */}
          <div className="lg:col-span-6 border border-neutral-200 bg-[#FAF9F7]">
            <ProductImage
              src={product.image_url}
              fallbackSrc={product.fallback_image_url}
              alt={`${product.brand} - ${product.name}`}
              containerClassName="aspect-[4/4.3] bg-[#FAF9F7]"
              className="p-8"
            />
          </div>

          {/* Details */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2.5 border-b border-neutral-200 pb-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 bg-neutral-950 text-white text-[10px] uppercase tracking-[0.2em]">
                  {product.brand}
                </span>
                <span className="px-2.5 py-1 border border-neutral-300 text-neutral-700 text-[10px] uppercase tracking-[0.18em]">
                  {product.category?.name}
                </span>
                <span className="px-2.5 py-1 border border-[#C6A464]/60 bg-[#FAF9F7] text-[#9A7B3E] text-[10px] uppercase tracking-[0.18em]">
                  {product.origin}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl text-neutral-950 pt-2">
                {product.name}
              </h1>

              <p className="text-xs uppercase tracking-[0.18em] text-neutral-500">
                {product.concentration} · {product.volume_ml} ml · {product.gender_target} · Intensitas {product.intensity}
              </p>

              <p className="font-mono text-2xl font-semibold text-neutral-950 pt-2">
                {formatIDR(product.price)}
              </p>
            </div>

            <p className="text-sm text-neutral-700 leading-relaxed">{product.description}</p>

            {/* Purchase Controls */}
            <div className="border border-neutral-200 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-emerald-800 font-medium">
                  <CheckCircle2 className="w-4 h-4" /> Tersedia ({product.stock} unit)
                </span>
                <span className="font-mono text-[11px] text-neutral-400">SKU: {product.sku}</span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center border border-neutral-300 bg-white">
                  <button
                    type="button"
                    aria-label="Kurangi jumlah"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="p-3 text-neutral-700 hover:bg-neutral-100"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-5 font-mono text-sm font-medium">{qty}</span>
                  <button
                    type="button"
                    aria-label="Tambah jumlah"
                    onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                    className="p-3 text-neutral-700 hover:bg-neutral-100"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-neutral-950 text-white text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#C6A464] hover:text-neutral-950 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Tambah ke Keranjang</span>
                </button>
              </div>
            </div>

            <NotesPyramid productNotes={product.product_notes} />
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="border-t border-neutral-200 pt-14">
        <div className="mb-8">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B3E] font-semibold">
            Rekomendasi Lainnya
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-neutral-950 mt-1">
            Produk Terkait
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onAddToCart={(p) => {
                addProduct(p, 1);
                notify(`${p.name} ditambahkan ke keranjang.`, 'success');
              }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

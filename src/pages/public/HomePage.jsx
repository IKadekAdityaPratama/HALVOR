import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles, FlaskConical, PackageCheck } from 'lucide-react';
import { BRANDS, HERO_IMAGE, PRODUCTS, FALLBACK_IMAGE } from '../../data/products';
import ProductCard from '../../components/product/ProductCard';
import { useCartStore } from '../../store/useCartStore';
import { useNotification } from '../../context/NotificationContext';

export default function HomePage() {
  const { addProduct } = useCartStore();
  const { notify } = useNotification();
  const featured = PRODUCTS.filter((p) => p.is_featured).slice(0, 4);

  const handleAdd = (product) => {
    addProduct(product, 1);
    notify(`${product.name} ditambahkan ke keranjang.`, 'success');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-neutral-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A464]">
              AI-Powered Indonesian Perfume E-Commerce
            </p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-normal leading-[1.04] tracking-tight text-white">
              Discover Your <span className="italic text-[#C6A464]">Signature Scent</span>
            </h1>
            <p className="text-base text-neutral-300 max-w-xl leading-relaxed">
              HALVOR menghadirkan kurasi parfum merek lokal Indonesia terbaik yang dilengkapi <strong>AI Aroma Consultant</strong> dan <strong>Custom Perfume Lab</strong> untuk meracik komposisi aroma personal Anda.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-white text-neutral-950 text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#C6A464] transition-colors"
              >
                <span>Jelajahi Koleksi</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/consultant"
                className="inline-flex items-center gap-2 px-6 py-4 bg-[#C6A464] text-neutral-950 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-white transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>AI Consultant</span>
              </Link>
              <Link
                to="/lab"
                className="inline-flex items-center gap-2 px-6 py-4 border border-neutral-600 text-neutral-200 text-xs uppercase tracking-[0.18em] hover:border-white hover:text-white transition-colors"
              >
                <FlaskConical className="w-4 h-4" />
                <span>Custom Lab</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/4.5] overflow-hidden border border-neutral-800 bg-neutral-900">
              <img
                src={HERO_IMAGE}
                alt="Koleksi Parfum Pilihan HALVOR"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/75 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6A464]">
                  HALVOR Signature Collection
                </p>
                <p className="font-display text-2xl text-white mt-1">
                  Fresh · Bloom · Noir (50 ml EDP)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI & Custom Lab Experience Highlight */}
      <section className="border-b border-neutral-200 bg-[#FAF9F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            to="/consultant"
            className="group bg-white border border-neutral-200 p-7 hover:border-neutral-950 transition-colors flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#9A7B3E] font-semibold">
                <Sparkles className="w-3.5 h-3.5" /> Fitur Unggulan 01
              </span>
              <h2 className="font-display text-3xl text-neutral-950">AI Aroma Consultant</h2>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Konsultasikan preferensi aroma (Floral, Woody, Fresh, Sweet, Citrus, Oriental), intensitas, dan budget Anda untuk mendapatkan rekomendasi produk HALVOR yang paling sesuai.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-neutral-950 group-hover:text-[#9A7B3E]">
              Mulai Konsultasi <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>

          <Link
            to="/lab"
            className="group bg-white border border-neutral-200 p-7 hover:border-neutral-950 transition-colors flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#9A7B3E] font-semibold">
                <FlaskConical className="w-3.5 h-3.5" /> Fitur Unggulan 02
              </span>
              <h2 className="font-display text-3xl text-neutral-950">Custom Perfume Lab</h2>
              <p className="text-xs text-neutral-600 leading-relaxed">
                Racik sendiri komposisi parfum Anda hingga tepat 100%, hitung takaran konsentrat &amp; pelarut otomatis, lihat estimasi karakter aroma, dan simpan ke My Formulas.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-neutral-950 group-hover:text-[#9A7B3E]">
              Masuk Custom Lab <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-neutral-200 pb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B3E] font-semibold">
              Pilihan Editor
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-neutral-950 mt-1">
              Produk Unggulan
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-900 hover:text-[#9A7B3E] transition-colors"
          >
            <span>Lihat Semua ({PRODUCTS.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAdd} />
          ))}
        </div>
      </section>

      {/* Brand Showcase */}
      <section className="bg-[#FAF9F7] border-y border-neutral-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B3E] font-semibold">
              Rumah Parfum Lokal
            </p>
            <h2 className="font-display text-4xl sm:text-5xl text-neutral-950">
              Koleksi Merek Pilihan
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {BRANDS.map((brand) => {
              const count = PRODUCTS.filter((p) => p.brand === brand.slug).length;
              return (
                <Link
                  key={brand.slug}
                  to={`/shop?brand=${encodeURIComponent(brand.slug)}`}
                  className="group bg-white border border-neutral-200 p-7 flex flex-col justify-between hover:border-neutral-950 transition-colors"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                      {count} Produk
                    </p>
                    <h3 className="font-display text-3xl text-neutral-950 mt-2 group-hover:text-[#9A7B3E] transition-colors">
                      {brand.name}
                    </h3>
                    <p className="text-xs text-neutral-500 mt-3 leading-relaxed">
                      {brand.tagline}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-neutral-900">
                    Lihat Koleksi <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* HALVOR Advantages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-2.5">
            <ShieldCheck className="w-5 h-5 text-[#9A7B3E]" strokeWidth={1.6} />
            <h3 className="font-display text-2xl text-neutral-950">100% Original</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Seluruh produk bersumber dari jalur resmi merek parfum lokal Indonesia terpercaya.
            </p>
          </div>
          <div className="space-y-2.5">
            <Sparkles className="w-5 h-5 text-[#9A7B3E]" strokeWidth={1.6} />
            <h3 className="font-display text-2xl text-neutral-950">AI Aroma Consultant</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Rekomendasi personal berdasarkan preferensi notes, karakter, dan anggaran.
            </p>
          </div>
          <div className="space-y-2.5">
            <FlaskConical className="w-5 h-5 text-[#9A7B3E]" strokeWidth={1.6} />
            <h3 className="font-display text-2xl text-neutral-950">Custom Perfume Lab</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Simulasi formula 100% dengan validasi batas aman dan penyimpanan lokal.
            </p>
          </div>
          <div className="space-y-2.5">
            <PackageCheck className="w-5 h-5 text-[#9A7B3E]" strokeWidth={1.6} />
            <h3 className="font-display text-2xl text-neutral-950">Kontrol Produksi</h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Stok bahan tidak berkurang selama simulasi hingga disetujui di Dashboard Admin.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

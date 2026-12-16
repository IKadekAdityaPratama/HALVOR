import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { BRANDS, CATEGORIES, PRODUCTS } from '../../data/products';
import ProductCard from '../../components/product/ProductCard';
import { useCartStore } from '../../store/useCartStore';
import { useNotification } from '../../context/NotificationContext';

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addProduct } = useCartStore();
  const { notify } = useNotification();

  const q = searchParams.get('q') || '';
  const brand = searchParams.get('brand') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || 'featured';

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const resetFilters = () => setSearchParams({});

  const filteredProducts = useMemo(() => {
    const keyword = q.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (brand && p.brand !== brand) return false;
      if (category && p.category_slug !== category) return false;
      if (keyword) {
        const hay = `${p.name} ${p.brand} ${p.scent_character} ${p.description} ${p.product_notes
          .map((n) => n.fragrance_note?.name)
          .join(' ')}`.toLowerCase();
        if (!hay.includes(keyword)) return false;
      }
      return true;
    });

    list = [...list];
    if (sort === 'price_asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'name_asc') list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => Number(b.is_featured) - Number(a.is_featured));

    return list;
  }, [q, brand, category, sort]);

  const handleAddToCart = (product) => {
    addProduct(product, 1);
    notify(`${product.name} ditambahkan ke keranjang.`, 'success');
  };

  const hasActiveFilters = Boolean(q || brand || category || sort !== 'featured');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      {/* Page Header */}
      <div className="border-b border-neutral-200 pb-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B3E] font-semibold">
            HALVOR Collection
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-neutral-950 mt-1">
            Katalog Parfum Lokal
          </h1>
          <p className="text-sm text-neutral-500 mt-2">
            Temukan pilihan parfum original dari Mykonos, HMNS, Saff &amp; Co., dan Kahf.
          </p>
        </div>
        <p className="text-xs text-neutral-500 font-mono">
          {filteredProducts.length} / {PRODUCTS.length} produk
        </p>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-[#FAF9F7] border border-neutral-200 p-4 sm:p-5 mb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
        <div className="lg:col-span-4">
          <label className="block text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
            Cari Produk atau Aroma
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={q}
              onChange={(e) => updateParam('q', e.target.value)}
              placeholder="Contoh: Pink Beach, HMNS, Cedarwood..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-neutral-300 focus:border-neutral-950 outline-none"
            />
          </div>
        </div>

        <div className="lg:col-span-2">
          <label className="block text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
            Merek
          </label>
          <select
            value={brand}
            onChange={(e) => updateParam('brand', e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 focus:border-neutral-950 outline-none"
          >
            <option value="">Semua Merek</option>
            {BRANDS.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-3">
          <label className="block text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
            Kategori Aroma
          </label>
          <select
            value={category}
            onChange={(e) => updateParam('category', e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 focus:border-neutral-950 outline-none"
          >
            <option value="">Semua Kategori</option>
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div className="lg:col-span-2">
          <label className="block text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
            Urutkan
          </label>
          <select
            value={sort}
            onChange={(e) => updateParam('sort', e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 focus:border-neutral-950 outline-none"
          >
            <option value="featured">Unggulan</option>
            <option value="price_asc">Harga Terendah</option>
            <option value="price_desc">Harga Tertinggi</option>
            <option value="name_asc">Nama A–Z</option>
          </select>
        </div>

        <div className="lg:col-span-1 flex justify-end">
          <button
            type="button"
            disabled={!hasActiveFilters}
            onClick={resetFilters}
            className="w-full py-2 px-3 border border-neutral-300 bg-white text-xs text-neutral-700 hover:border-neutral-950 disabled:opacity-40 inline-flex items-center justify-center gap-1"
            title="Reset Filter"
          >
            <X className="w-3.5 h-3.5" />
            <span className="lg:hidden">Reset</span>
          </button>
        </div>
      </div>

      {/* Results */}
      {filteredProducts.length === 0 ? (
        <div className="border border-neutral-200 bg-[#FAF9F7] p-14 text-center space-y-4">
          <SlidersHorizontal className="w-7 h-7 text-neutral-400 mx-auto" />
          <h2 className="font-display text-3xl text-neutral-950">Produk tidak ditemukan</h2>
          <p className="text-sm text-neutral-500 max-w-md mx-auto">
            Tidak ada parfum yang cocok dengan pencarian atau filter yang dipilih. Coba gunakan kata kunci lain.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-6 py-2.5 bg-neutral-950 text-white text-xs uppercase tracking-[0.18em] hover:bg-[#C6A464] hover:text-neutral-950 transition-colors"
          >
            Tampilkan Semua Produk
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
          ))}
        </div>
      )}
    </div>
  );
}

import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRANDS, HERO_IMAGE, FALLBACK_IMAGE } from '../../data/products';

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-20">
      {/* Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#9A7B3E] font-semibold">
            Tentang Kami
          </p>
          <h1 className="font-display text-5xl sm:text-6xl text-neutral-950 leading-[1.08]">
            Mengkurasi Karakter Aroma <span className="italic">Lokal Indonesia</span>
          </h1>
          <p className="text-sm text-neutral-600 leading-relaxed">
            HALVOR hadir sebagai ruang kurasi parfum online yang memudahkan Anda mengenal, membandingkan, dan memilih parfum dari merek lokal Indonesia berkualitas. Kami percaya setiap individu memiliki karakter aroma tersendiri yang layak ditemukan tanpa kebingungan informasi.
          </p>
          <p className="text-sm text-neutral-600 leading-relaxed">
            Melalui tampilan yang minimalis dan informasi komposisi notes yang transparan, HALVOR menyajikan koleksi pilihan dari rumah parfum lokal seperti Mykonos, HMNS, Saff &amp; Co., dan Kahf dalam satu pengalaman belanja yang tenang dan rapi.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3.2] overflow-hidden border border-neutral-200 bg-neutral-100">
            <img
              src={HERO_IMAGE}
              alt="HALVOR Fragrance Curation"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-y border-neutral-200 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-2">
          <p className="font-mono text-xs text-[#9A7B3E]">01</p>
          <h2 className="font-display text-3xl text-neutral-950">Keaslian Produk</h2>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Fokus pada produk asli dari merek parfum lokal terpercaya sehingga pelanggan memperoleh kualitas aroma sesuai standar pembuatnya.
          </p>
        </div>
        <div className="space-y-2">
          <p className="font-mono text-xs text-[#9A7B3E]">02</p>
          <h2 className="font-display text-3xl text-neutral-950">Transparansi Aroma</h2>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Setiap halaman produk memuat karakter aroma, konsentrasi, volume, serta rincian Top, Middle, dan Base notes yang mudah dipahami.
          </p>
        </div>
        <div className="space-y-2">
          <p className="font-mono text-xs text-[#9A7B3E]">03</p>
          <h2 className="font-display text-3xl text-neutral-950">Estetika Sederhana</h2>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Antarmuka modern dengan fokus pada kenyamanan navigasi, keterbacaan tipografi, dan kejelasan foto produk di berbagai ukuran layar.
          </p>
        </div>
      </section>

      {/* Curated Brands */}
      <section className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B3E] font-semibold">
              Brand Partner
            </p>
            <h2 className="font-display text-4xl text-neutral-950 mt-1">
              Merek Lokal dalam Katalog
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-neutral-950 hover:text-[#9A7B3E]"
          >
            Buka Katalog <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BRANDS.map((b) => (
            <Link
              key={b.slug}
              to={`/shop?brand=${encodeURIComponent(b.slug)}`}
              className="border border-neutral-200 bg-[#FAF9F7] p-6 hover:border-neutral-950 transition-colors"
            >
              <h3 className="font-display text-2xl text-neutral-950">{b.name}</h3>
              <p className="text-xs text-neutral-500 mt-2 leading-relaxed">{b.tagline}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShoppingBag, ArrowRight, FlaskConical } from 'lucide-react';
import { formatIDR } from '../../utils/formatters';
import { useCartStore } from '../../store/useCartStore';
import { useHalvorStore, runLocalAiConsultation } from '../../store/useHalvorStore';
import { useNotification } from '../../context/NotificationContext';
import ProductImage from '../../components/common/ProductImage';

export default function ConsultantPage() {
  const [form, setForm] = useState({
    preferred_aroma: '',
    scent_character: '',
    usage_occasion: '',
    intensity_preference: 'moderate',
    budget_max: '',
    user_prompt: '',
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const { addProduct } = useCartStore();
  const { addConsultation } = useHalvorStore();
  const { notify } = useNotification();

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const consultation = runLocalAiConsultation(form);
      addConsultation(consultation);
      setResult(consultation);
      setLoading(false);
      notify('Rekomendasi AI Perfume Consultant siap ditampilkan.', 'success');
    }, 350);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div className="border-b border-neutral-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B3E] font-semibold inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> AI Olfactory Advisor
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-neutral-950 mt-1">
            AI Perfume Consultant
          </h1>
          <p className="text-sm text-neutral-500 mt-2 max-w-2xl">
            Ceritakan preferensi aroma, situasi pemakaian, intensitas, dan anggaran Anda. Sistem akan merekomendasikan produk nyata dari katalog parfum lokal HALVOR beserta alasan dan piramida notes-nya.
          </p>
        </div>
        <Link
          to="/consultations"
          className="text-xs uppercase tracking-[0.18em] text-neutral-800 underline hover:text-[#9A7B3E]"
        >
          Riwayat Konsultasi
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form onSubmit={submit} className="lg:col-span-5 bg-[#FAF9F7] border border-neutral-200 p-6 space-y-4">
          <h2 className="font-display text-2xl text-neutral-950 border-b border-neutral-200 pb-3">
            Profil Preferensi Aroma
          </h2>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
              Pilih / Tulis Preferensi Aroma
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {['Floral', 'Woody', 'Fresh', 'Sweet', 'Citrus', 'Oriental'].map((tag) => {
                const active = form.preferred_aroma.toLowerCase().includes(tag.toLowerCase());
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      const list = form.preferred_aroma
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean);
                      const next = active
                        ? list.filter((x) => x.toLowerCase() !== tag.toLowerCase())
                        : [...list, tag];
                      setForm({ ...form, preferred_aroma: next.join(', ') });
                    }}
                    className={`px-2.5 py-1 text-[11px] border transition-colors ${
                      active
                        ? 'bg-neutral-950 text-white border-neutral-950'
                        : 'bg-white text-neutral-700 border-neutral-300 hover:border-neutral-950'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={form.preferred_aroma}
              onChange={(e) => setForm({ ...form, preferred_aroma: e.target.value })}
              placeholder="Contoh: Citrus, Vanilla, Rose, Woody, Oriental"
              className="w-full px-3 py-2.5 text-sm bg-white border border-neutral-300 focus:border-neutral-950 outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
                Karakter Parfum
              </label>
              <input
                type="text"
                value={form.scent_character}
                onChange={(e) => setForm({ ...form, scent_character: e.target.value })}
                placeholder="Segar, Manis, Maskulin..."
                className="w-full px-3 py-2.5 text-sm bg-white border border-neutral-300 focus:border-neutral-950 outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
                Situasi Pemakaian
              </label>
              <input
                type="text"
                value={form.usage_occasion}
                onChange={(e) => setForm({ ...form, usage_occasion: e.target.value })}
                placeholder="Kantor, Kuliah, Dinner"
                className="w-full px-3 py-2.5 text-sm bg-white border border-neutral-300 focus:border-neutral-950 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
                Intensitas
              </label>
              <select
                value={form.intensity_preference}
                onChange={(e) => setForm({ ...form, intensity_preference: e.target.value })}
                className="w-full px-3 py-2.5 text-sm bg-white border border-neutral-300 focus:border-neutral-950 outline-none"
              >
                <option value="light">Light (Lembut)</option>
                <option value="moderate">Moderate (Seimbang)</option>
                <option value="strong">Strong (Tegas)</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
                Budget Maks (IDR)
              </label>
              <input
                type="number"
                value={form.budget_max}
                onChange={(e) => setForm({ ...form, budget_max: e.target.value })}
                placeholder="350000"
                className="w-full px-3 py-2.5 text-sm bg-white border border-neutral-300 focus:border-neutral-950 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
              Ceritakan Keinginan Anda *
            </label>
            <textarea
              required
              rows={4}
              value={form.user_prompt}
              onChange={(e) => setForm({ ...form, user_prompt: e.target.value })}
              placeholder="Saya mencari parfum lokal segar untuk kuliah siang hari namun tetap elegan saat hangout sore..."
              className="w-full px-3 py-2.5 text-sm bg-white border border-neutral-300 focus:border-neutral-950 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-neutral-950 text-white text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#C6A464] hover:text-neutral-950 transition-colors inline-flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>{loading ? 'Menganalisis...' : 'Dapatkan Rekomendasi AI'}</span>
          </button>
          <p className="text-[11px] text-neutral-500 text-center">
            <strong>Mode Simulasi Lokal:</strong> Karena berjalan statis di GitHub Pages tanpa backend Laravel/Gemini API key, rekomendasi dihitung secara lokal dari katalog nyata HALVOR.
          </p>
        </form>

        <div className="lg:col-span-7 space-y-6">
          {!result ? (
            <div className="border border-neutral-200 bg-white p-12 text-center space-y-3">
              <Sparkles className="w-8 h-8 text-[#C6A464] mx-auto" />
              <h3 className="font-display text-3xl text-neutral-950">
                Temukan Parfum Lokal yang Cocok untuk Anda
              </h3>
              <p className="text-xs text-neutral-500 max-w-md mx-auto leading-relaxed">
                Seluruh rekomendasi AI hanya merujuk pada produk asli yang tersedia di katalog HALVOR dan otomatis tersimpan ke Riwayat Konsultasi tanpa mengurangi stok.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-neutral-950 text-white p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#C6A464]">
                    {result.recommended_notes_json?.recommended_aroma_family}
                  </span>
                  <span className="text-[10px] font-mono text-neutral-400">{result.ai_model}</span>
                </div>
                <h2 className="font-display text-3xl">{result.title}</h2>
                <p className="text-sm text-neutral-300 leading-relaxed">{result.ai_response}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-neutral-800 text-xs">
                  <div>
                    <p className="uppercase tracking-wider text-[#C6A464] text-[10px] mb-1">Top Notes</p>
                    <p className="text-neutral-300">{result.recommended_notes_json?.top_notes}</p>
                  </div>
                  <div>
                    <p className="uppercase tracking-wider text-[#C6A464] text-[10px] mb-1">Middle Notes</p>
                    <p className="text-neutral-300">{result.recommended_notes_json?.middle_notes}</p>
                  </div>
                  <div>
                    <p className="uppercase tracking-wider text-[#C6A464] text-[10px] mb-1">Base Notes</p>
                    <p className="text-neutral-300">{result.recommended_notes_json?.base_notes}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-2xl text-neutral-950">Rekomendasi Produk Nyata</h3>
                {result.recommendations.map((rec) => {
                  const p = rec.product;
                  return (
                    <div
                      key={rec.id}
                      className="bg-white border border-neutral-200 p-5 flex flex-col sm:flex-row gap-5 items-start"
                    >
                      <ProductImage
                        src={p.image_url}
                        fallbackSrc={p.fallback_image_url}
                        alt={p.name}
                        containerClassName="w-28 h-32 bg-[#FAF9F7] border border-neutral-100 shrink-0"
                        className="p-2"
                      />
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[#9A7B3E] font-semibold">
                              Match {rec.match_score}% · {p.brand}
                            </p>
                            <Link
                              to={`/products/${p.slug}`}
                              className="font-display text-2xl text-neutral-950 hover:text-neutral-600"
                            >
                              {p.name}
                            </Link>
                          </div>
                          <p className="font-mono text-sm font-semibold">{formatIDR(p.price)}</p>
                        </div>
                        <p className="text-xs text-neutral-600 leading-relaxed">{rec.reason}</p>
                        <div className="flex flex-wrap gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => {
                              addProduct(p, 1);
                              notify(`${p.name} ditambahkan ke keranjang.`, 'success');
                            }}
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-neutral-950 text-white text-[11px] uppercase tracking-wider hover:bg-[#C6A464] hover:text-neutral-950 transition-colors"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" /> Tambah ke Keranjang
                          </button>
                          <Link
                            to={`/products/${p.slug}`}
                            className="inline-flex items-center gap-1.5 px-4 py-2 border border-neutral-300 text-[11px] uppercase tracking-wider hover:border-neutral-950"
                          >
                            Detail <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border border-neutral-200 bg-[#FAF9F7] p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-900">
                    Ingin meracik aroma personal Anda sendiri?
                  </p>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Coba simulasi formula 100% di Custom Perfume Lab.
                  </p>
                </div>
                <Link
                  to="/lab"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-950 text-white text-xs uppercase tracking-wider"
                >
                  <FlaskConical className="w-4 h-4" /> Buka Custom Lab
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { Link, useNavigate } from 'react-router-dom';
import { FlaskConical, Trash2, ShoppingBag, Sparkles, Pencil } from 'lucide-react';
import { useHalvorStore } from '../../store/useHalvorStore';
import { useCartStore } from '../../store/useCartStore';
import { useNotification } from '../../context/NotificationContext';
import { formatDate, formatIDR } from '../../utils/formatters';

export default function MyFormulasPage() {
  const { formulas, deleteFormula } = useHalvorStore();
  const { addCustomFormula } = useCartStore();
  const { notify } = useNotification();
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="border-b border-neutral-200 pb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B3E] font-semibold">
            Digital Archive
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-neutral-950 mt-1">My Formulas</h1>
          <p className="text-xs text-neutral-500 mt-1">
            Formula tersimpan di browser Anda (`localStorage`). Menyimpan formula tidak mengurangi stok bahan.
          </p>
        </div>
        <Link to="/lab" className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-950 text-white text-xs uppercase tracking-wider">
          <FlaskConical className="w-4 h-4" /> Racik Baru
        </Link>
      </div>

      {formulas.length === 0 ? (
        <div className="border border-neutral-200 bg-[#FAF9F7] p-14 text-center space-y-4">
          <FlaskConical className="w-8 h-8 text-[#C6A464] mx-auto" />
          <h2 className="font-display text-3xl">Belum Ada Formula Tersimpan</h2>
          <p className="text-xs text-neutral-500">Kunjungi Custom Perfume Lab untuk menyimpan formula racikan pribadi Anda.</p>
          <Link to="/lab" className="inline-block px-6 py-2.5 bg-neutral-950 text-white text-xs uppercase tracking-wider">
            Buka Custom Lab
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {formulas.map((f) => (
            <div key={f.id} className="bg-white border border-neutral-200 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <p className="text-[10px] font-mono text-neutral-500">
                      {f.concentration_label} · {f.default_volume_ml} ml
                    </p>
                    <h3 className="font-display text-3xl text-neutral-950">{f.name}</h3>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 text-[10px] uppercase tracking-wider border ${
                      f.is_valid_formulation
                        ? 'border-emerald-700/30 bg-emerald-50 text-emerald-800'
                        : 'border-red-700/30 bg-red-50 text-red-800'
                    }`}
                  >
                    {f.is_valid_formulation ? 'Valid Lab' : 'Perlu Revisi'}
                  </span>
                </div>

                {f.predicted_scent_character && (
                  <p className="text-xs text-[#9A7B3E] inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> {f.predicted_scent_character}
                  </p>
                )}

                <div className="flex flex-wrap gap-2">
                  {(f.items || []).map((i) => (
                    <span key={i.ingredient_id} className="px-2.5 py-1 bg-[#FAF9F7] border border-neutral-200 text-xs font-mono">
                      {i.name}: {i.percentage}%
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-neutral-200 pt-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-base font-semibold">{formatIDR(f.estimated_price)}</p>
                  <p className="text-[10px] text-neutral-400">{formatDate(f.updated_at)}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('/lab', { state: { formula: f } })}
                    className="inline-flex items-center gap-1 px-3 py-2 border border-neutral-300 text-xs uppercase tracking-wider hover:border-neutral-950"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    disabled={!f.is_valid_formulation}
                    onClick={() => {
                      addCustomFormula(f, f.concentration_label, f.default_volume_ml, f.estimated_price, 1);
                      notify(`${f.name} ditambahkan ke keranjang.`, 'success');
                      navigate('/cart');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-neutral-950 text-white text-xs uppercase tracking-wider disabled:opacity-40"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Pesan Fisik
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteFormula(f.id);
                      notify('Formula dihapus.', 'info');
                    }}
                    className="p-2 border border-neutral-300 text-neutral-500 hover:text-red-700 hover:border-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

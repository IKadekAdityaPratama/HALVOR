import { Link } from 'react-router-dom';
import { Sparkles, FlaskConical } from 'lucide-react';
import { useHalvorStore } from '../../store/useHalvorStore';
import { formatDate, formatIDR } from '../../utils/formatters';

export default function ConsultationHistoryPage() {
  const { consultations } = useHalvorStore();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="border-b border-neutral-200 pb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B3E] font-semibold">
            Olfactory Archive
          </p>
          <h1 className="font-display text-4xl text-neutral-950 mt-1">Riwayat Konsultasi AI</h1>
        </div>
        <Link to="/consultant" className="px-5 py-2.5 bg-neutral-950 text-white text-xs uppercase tracking-wider">
          Konsultasi Baru
        </Link>
      </div>

      {consultations.length === 0 ? (
        <div className="border border-neutral-200 bg-[#FAF9F7] p-12 text-center text-sm text-neutral-500">
          Belum ada riwayat konsultasi AI.
        </div>
      ) : (
        <div className="space-y-5">
          {consultations.map((c) => (
            <div key={c.id} className="bg-white border border-neutral-200 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
                <div className="flex items-center gap-2">
                  {c.session_type === 'custom_lab_assistant' ? (
                    <FlaskConical className="w-4 h-4 text-[#9A7B3E]" />
                  ) : (
                    <Sparkles className="w-4 h-4 text-[#9A7B3E]" />
                  )}
                  <h2 className="font-display text-2xl text-neutral-950">{c.title}</h2>
                </div>
                <span className="text-xs text-neutral-400">{formatDate(c.created_at)}</span>
              </div>
              <p className="text-xs text-neutral-600">
                <strong className="text-neutral-900">Permintaan:</strong> {c.user_prompt}
              </p>
              <p className="text-xs text-neutral-800 bg-[#FAF9F7] border border-neutral-200 p-3.5 leading-relaxed">
                {c.ai_response}
              </p>
              {c.recommendations?.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {c.recommendations.map((rec) => (
                    <Link
                      key={rec.id}
                      to={`/products/${rec.product?.slug}`}
                      className="border border-neutral-200 bg-[#FAF9F7] p-3 hover:border-neutral-950 transition-colors"
                    >
                      <p className="text-[10px] uppercase tracking-wider text-[#9A7B3E]">Match {rec.match_score}%</p>
                      <p className="font-display text-lg text-neutral-950">{rec.product?.name}</p>
                      <p className="font-mono text-xs text-neutral-500">{formatIDR(rec.product?.price)}</p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

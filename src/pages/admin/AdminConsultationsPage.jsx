import { useEffect, useState } from 'react';
import apiClient from '../../api/client';
import { formatDate } from '../../utils/formatters';
import { ToneBadge } from '../../components/common/Badge';

export default function AdminConsultationsPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    apiClient.get('/admin/consultations').then((res) => setItems(res.data.data || []));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl text-charcoal">Riwayat Konsultasi AI Pelanggan</h1>
      <div className="space-y-4">
        {items.map((c) => (
          <div key={c.id} className="bg-ivory-card border border-hairline p-5 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2">
              <div>
                <p className="font-semibold text-sm text-charcoal">{c.title || 'Sesi AI'}</p>
                <p className="text-taupe">{c.user?.name} ({c.user?.email}) · {formatDate(c.created_at)}</p>
              </div>
              <div className="flex gap-2 items-center">
                <ToneBadge tone="gold">{c.session_type}</ToneBadge>
                <span className="font-mono text-[10px] text-taupe">{c.ai_model}</span>
              </div>
            </div>
            <p><strong>Prompt:</strong> {c.user_prompt}</p>
            <p className="bg-ivory p-3 border border-hairline text-charcoal/90">{c.ai_response}</p>
            {c.recommendations?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {c.recommendations.map((r) => (
                  <span key={r.id} className="px-2.5 py-1 border border-champagne/40 bg-ivory text-[11px]">
                    {r.product?.name} ({r.match_score}%)
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

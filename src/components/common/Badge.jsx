import { statusBadgeMeta } from '../../utils/formatters';

const TONES = {
  sage: 'border-sage/30 bg-sage/10 text-sage',
  ochre: 'border-ochre/30 bg-ochre/10 text-ochre',
  burgundy: 'border-burgundy/30 bg-burgundy/10 text-burgundy',
  gold: 'border-champagne/50 bg-champagne/15 text-charcoal',
  neutral: 'border-hairline bg-ivory text-taupe',
};

export function StatusBadge({ status, labelOverride }) {
  const meta = statusBadgeMeta(status);
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider border ${
        TONES[meta.tone] || TONES.neutral
      }`}
    >
      {labelOverride || meta.label}
    </span>
  );
}

export function ToneBadge({ tone = 'gold', children }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider border ${
        TONES[tone] || TONES.neutral
      }`}
    >
      {children}
    </span>
  );
}

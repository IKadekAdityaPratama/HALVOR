export const LAB_CONCENTRATIONS = {
  EDT: 10,
  EDP: 20,
  Extrait: 30,
};

export const LAB_VOLUMES = [30, 50, 100];
export const LAB_PACKAGING_FEE = 45000;
export const SOLVENT_PRICE_PER_ML = 500;

export const SOLVENT_INGREDIENT = {
  id: 99,
  code: 'ING-SLV-99',
  name: 'Perfumer Alcohol 96% (Denatured)',
  slug: 'perfumer-alcohol-96',
  ingredient_type: 'solvent',
  default_note_layer: 'none',
  aroma_profile: 'Neutral Cosmetic Grade Carrier',
  unit: 'ml',
  stock: 25000,
  reserved_stock: 0,
  price_per_ml: 500,
};

export const INITIAL_INGREDIENTS = [
  {
    id: 1, code: 'ING-BRG-01', name: 'Bergamot', slug: 'bergamot',
    ingredient_type: 'aroma_concentrate', default_note_layer: 'top',
    aroma_profile: 'Sparkling Citrus, Crisp, Slightly Floral',
    unit: 'ml', stock: 2500, reserved_stock: 0, max_usage_percent: 15, max_concentrate_share_percent: 50, price_per_ml: 14000,
  },
  {
    id: 2, code: 'ING-YUZ-02', name: 'Yuzu', slug: 'yuzu',
    ingredient_type: 'aroma_concentrate', default_note_layer: 'top',
    aroma_profile: 'Zesty Mandarin-Grapefruit, Bright, Clean',
    unit: 'ml', stock: 1800, reserved_stock: 0, max_usage_percent: 12, max_concentrate_share_percent: 40, price_per_ml: 16500,
  },
  {
    id: 3, code: 'ING-NER-03', name: 'Neroli', slug: 'neroli',
    ingredient_type: 'aroma_concentrate', default_note_layer: 'top',
    aroma_profile: 'Honeyed Orange Blossom, Fresh, Green',
    unit: 'ml', stock: 1500, reserved_stock: 0, max_usage_percent: 12, max_concentrate_share_percent: 40, price_per_ml: 19000,
  },
  {
    id: 4, code: 'ING-CRD-04', name: 'Cardamom', slug: 'cardamom',
    ingredient_type: 'aroma_concentrate', default_note_layer: 'top',
    aroma_profile: 'Aromatic Warm Spice, Crisp, Inviting',
    unit: 'ml', stock: 1200, reserved_stock: 0, max_usage_percent: 9, max_concentrate_share_percent: 30, price_per_ml: 18000,
  },
  {
    id: 5, code: 'ING-LAV-05', name: 'Lavender', slug: 'lavender',
    ingredient_type: 'aroma_concentrate', default_note_layer: 'middle',
    aroma_profile: 'Aromatic Herbal, Clean, Calming',
    unit: 'ml', stock: 2200, reserved_stock: 0, max_usage_percent: 18, max_concentrate_share_percent: 50, price_per_ml: 13500,
  },
  {
    id: 6, code: 'ING-ROS-06', name: 'Damask Rose', slug: 'damask-rose',
    ingredient_type: 'aroma_concentrate', default_note_layer: 'middle',
    aroma_profile: 'Velvety Floral, Honeyed, Deep',
    unit: 'ml', stock: 1400, reserved_stock: 0, max_usage_percent: 15, max_concentrate_share_percent: 45, price_per_ml: 24000,
  },
  {
    id: 7, code: 'ING-JAS-07', name: 'Jasmine Sambac', slug: 'jasmine-sambac',
    ingredient_type: 'aroma_concentrate', default_note_layer: 'middle',
    aroma_profile: 'Lush White Floral, Creamy, Sensual',
    unit: 'ml', stock: 1600, reserved_stock: 0, max_usage_percent: 12, max_concentrate_share_percent: 40, price_per_ml: 22000,
  },
  {
    id: 8, code: 'ING-WHT-08', name: 'White Tea', slug: 'white-tea',
    ingredient_type: 'aroma_concentrate', default_note_layer: 'middle',
    aroma_profile: 'Serene Tea Leaf, Airy, Subtle',
    unit: 'ml', stock: 1900, reserved_stock: 0, max_usage_percent: 20, max_concentrate_share_percent: 55, price_per_ml: 15000,
  },
  {
    id: 9, code: 'ING-CED-09', name: 'Cedarwood', slug: 'cedarwood',
    ingredient_type: 'aroma_concentrate', default_note_layer: 'base',
    aroma_profile: 'Dry Noble Wood, Structured, Crisp',
    unit: 'ml', stock: 2800, reserved_stock: 0, max_usage_percent: 20, max_concentrate_share_percent: 55, price_per_ml: 14500,
  },
  {
    id: 10, code: 'ING-SND-10', name: 'Sandalwood', slug: 'sandalwood',
    ingredient_type: 'aroma_concentrate', default_note_layer: 'base',
    aroma_profile: 'Creamy Milky Wood, Smooth, Meditative',
    unit: 'ml', stock: 1700, reserved_stock: 0, max_usage_percent: 18, max_concentrate_share_percent: 50, price_per_ml: 21000,
  },
  {
    id: 11, code: 'ING-VET-11', name: 'Vetiver', slug: 'vetiver',
    ingredient_type: 'aroma_concentrate', default_note_layer: 'base',
    aroma_profile: 'Earthy Rooty Wood, Smoky Green',
    unit: 'ml', stock: 1500, reserved_stock: 0, max_usage_percent: 15, max_concentrate_share_percent: 45, price_per_ml: 18500,
  },
  {
    id: 12, code: 'ING-OUD-12', name: 'Smoked Oud Accord', slug: 'smoked-oud-accord',
    ingredient_type: 'aroma_concentrate', default_note_layer: 'base',
    aroma_profile: 'Dark Resinous Wood, Smoky, Opulent',
    unit: 'ml', stock: 900, reserved_stock: 0, max_usage_percent: 10, max_concentrate_share_percent: 30, price_per_ml: 32000,
  },
  {
    id: 13, code: 'ING-MSK-13', name: 'Musk', slug: 'musk',
    ingredient_type: 'fixative', default_note_layer: 'base',
    aroma_profile: 'Clean Skin Musk, Powdery, Fixative',
    unit: 'ml', stock: 3000, reserved_stock: 0, max_usage_percent: 20, max_concentrate_share_percent: 50, price_per_ml: 13000,
  },
  {
    id: 14, code: 'ING-AMB-14', name: 'Golden Amber', slug: 'golden-amber',
    ingredient_type: 'aroma_concentrate', default_note_layer: 'base',
    aroma_profile: 'Warm Resin, Balsamic, Golden',
    unit: 'ml', stock: 1800, reserved_stock: 0, max_usage_percent: 15, max_concentrate_share_percent: 45, price_per_ml: 17500,
  },
  {
    id: 15, code: 'ING-VAN-15', name: 'Madagascar Vanilla', slug: 'madagascar-vanilla',
    ingredient_type: 'aroma_concentrate', default_note_layer: 'base',
    aroma_profile: 'Dark Creamy Vanilla, Warm, Smooth',
    unit: 'ml', stock: 1600, reserved_stock: 0, max_usage_percent: 15, max_concentrate_share_percent: 40, price_per_ml: 19500,
  },
];

export const SAFETY_DISCLAIMER =
  'Prediksi aroma ini dihasilkan oleh sistem AI/simulasi untuk eksplorasi kreatif. Hasil ini tidak menyatakan kelayakan produksi akhir tanpa validasi teknis formulasi dan persetujuan Perfumer/Admin HALVOR.';

/**
 * Pure client-side formula validation & volume/price calculation (ZERO stock mutation).
 */
export function simulateFormula(items, concentrationLabel = 'EDP', volumeMl = 50, ingredientsCatalog = INITIAL_INGREDIENTS) {
  const targetPct = LAB_CONCENTRATIONS[concentrationLabel] || 20;
  const byId = new Map(ingredientsCatalog.map((i) => [i.id, i]));
  const errors = [];

  if (items.length < 2 || items.length > 8) {
    errors.push('Jumlah bahan aromatik harus antara 2 sampai 8 bahan.');
  }

  const concentrateMl = Number((volumeMl * (targetPct / 100)).toFixed(2));
  const solventMl = Number((volumeMl - concentrateMl).toFixed(2));

  let totalPct = 0;
  let concentrateCost = 0;
  const breakdown = [];

  for (const row of items) {
    const ing = byId.get(row.ingredient_id);
    const pct = Number(row.percentage || 0);
    totalPct += pct;
    if (!ing) {
      errors.push(`Bahan ID ${row.ingredient_id} tidak ditemukan.`);
      continue;
    }
    if (pct <= 0 || pct > 100) {
      errors.push(`Persentase ${ing.name} harus antara 1% hingga 100%.`);
    }
    if (pct > ing.max_concentrate_share_percent) {
      errors.push(
        `${ing.name} melebihi batas porsi konsentrat (${pct}% > maks ${ing.max_concentrate_share_percent}%).`
      );
    }
    const finalPct = Number(((pct / 100) * targetPct).toFixed(2));
    if (finalPct > ing.max_usage_percent) {
      errors.push(
        `${ing.name} pada konsentrasi ${concentrationLabel} (${finalPct}% final) melebihi batas aman ${ing.max_usage_percent}%.`
      );
    }
    const mlNeeded = Number((concentrateMl * (pct / 100)).toFixed(2));
    const cost = mlNeeded * ing.price_per_ml;
    concentrateCost += cost;

    breakdown.push({
      ingredient_id: ing.id,
      name: ing.name,
      note_layer: row.note_layer || ing.default_note_layer,
      aroma_profile: ing.aroma_profile,
      percentage: pct,
      final_bottle_percent: finalPct,
      required_ml_per_bottle: mlNeeded,
      price_per_ml: ing.price_per_ml,
    });
  }

  totalPct = Number(totalPct.toFixed(2));
  if (Math.abs(totalPct - 100) > 0.05) {
    errors.push(`Total komposisi konsentrat harus tepat 100% (saat ini: ${totalPct}%).`);
  }

  const solventCost = solventMl * SOLVENT_PRICE_PER_ML;
  const estimatedPrice = Math.ceil((concentrateCost + solventCost + LAB_PACKAGING_FEE) / 1000) * 1000;

  return {
    is_valid: errors.length === 0,
    errors,
    total_percentage: totalPct,
    concentration_label: concentrationLabel,
    target_concentration_percent: targetPct,
    volume_ml: volumeMl,
    concentrate_ml: concentrateMl,
    solvent_ml: solventMl,
    estimated_price: estimatedPrice,
    items: breakdown,
  };
}

export function generateLocalFormulaEvaluation(formulaName, analysis) {
  const byLayer = { top: [], middle: [], base: [] };
  for (const item of analysis.items || []) {
    if (byLayer[item.note_layer]) {
      byLayer[item.note_layer].push(`${item.name} (${item.percentage}%)`);
    }
  }

  const profiles = (analysis.items || []).map((i) => i.aroma_profile.toLowerCase()).join(' ');
  const traits = [];
  if (profiles.includes('citrus')) traits.push('Fresh Citrus');
  if (profiles.includes('herbal') || profiles.includes('floral')) traits.push('Aromatic Floral');
  if (profiles.includes('wood')) traits.push('Woody');
  if (profiles.includes('musk') || profiles.includes('amber')) traits.push('Warm Musky');

  const longevityMap = {
    EDT: '4 – 6 Jam (Light to Moderate)',
    EDP: '7 – 9 Jam (Long Lasting)',
    Extrait: '10 – 14 Jam (Intense Reserve)',
  };

  return {
    id: Date.now(),
    formula_name: formulaName,
    predicted_character: traits.slice(0, 3).join(' · ') || 'Balanced Niche Accord',
    top_notes_summary: byLayer.top.length
      ? `Pembukaan diperkirakan menampilkan ${byLayer.top.join(', ')} dengan kesan awal yang bersih dan hidup.`
      : 'Tidak ada top note dominan; pembukaan terasa langsung menyatu ke inti aroma.',
    middle_notes_summary: byLayer.middle.length
      ? `Pada fase inti (30–180 menit), karakter berkembang menuju ${byLayer.middle.join(', ')}.`
      : 'Transisi langsung ke karakter hangat pada base notes.',
    base_notes_summary: byLayer.base.length
      ? `Dry-down akhir ditopang oleh ${byLayer.base.join(', ')} untuk jejak aroma elegan di kulit.`
      : 'Daya tahan akhir akan cenderung lebih ringan karena minim base note/fixative.',
    longevity_prediction: longevityMap[analysis.concentration_label] || '6 – 8 Jam',
    sillage_prediction: analysis.concentration_label === 'Extrait' ? 'Strong Projection' : 'Moderate Refined Trail',
    ai_evaluation_notes: analysis.is_valid
      ? 'Komposisi memiliki keseimbangan piramida aroma yang baik dan lolos validasi aturan sistem. Tetap diperlukan pengecekan Admin/Perfumer sebelum produksi fisik.'
      : 'Komposisi saat ini masih memiliki catatan validasi aturan (pastikan total tepat 100% dan tidak melewati batas aman bahan).',
    technical_safety_disclaimer: SAFETY_DISCLAIMER,
    ai_model: 'halvor-client-ai-engine',
    created_at: new Date().toISOString(),
  };
}

export function generateLocalLabSuggestion(userPrompt, ingredientsCatalog = INITIAL_INGREDIENTS) {
  const prompt = (userPrompt || '').toLowerCase();
  const findBySlug = (slug) => ingredientsCatalog.find((i) => i.slug === slug) || ingredientsCatalog[0];

  if (prompt.includes('oud') || prompt.includes('malam') || prompt.includes('amber') || prompt.includes('hangat')) {
    return {
      formula_name: 'Nocturne Amber Atelier',
      predicted_character: 'Warm Resinous Spiced Wood',
      explanation:
        'Kombinasi Cardamom (20%), Damask Rose (25%), Golden Amber (30%), dan Smoked Oud Accord (25%) menghadirkan karakter malam yang hangat dan mewah.',
      items: [
        { ingredient_id: findBySlug('cardamom').id, note_layer: 'top', percentage: 20 },
        { ingredient_id: findBySlug('damask-rose').id, note_layer: 'middle', percentage: 25 },
        { ingredient_id: findBySlug('golden-amber').id, note_layer: 'base', percentage: 30 },
        { ingredient_id: findBySlug('smoked-oud-accord').id, note_layer: 'base', percentage: 25 },
      ],
    };
  }
  if (prompt.includes('manis') || prompt.includes('vanilla') || prompt.includes('bunga') || prompt.includes('floral')) {
    return {
      formula_name: 'Velours Blossom Blend',
      predicted_character: 'Soft Floral Creamy Vanilla',
      explanation:
        'Neroli (25%) membuka aroma cerah yang disambut Damask Rose (25%) dan Jasmine Sambac (20%), ditutup hangat oleh Madagascar Vanilla (15%) dan Musk (15%).',
      items: [
        { ingredient_id: findBySlug('neroli').id, note_layer: 'top', percentage: 25 },
        { ingredient_id: findBySlug('damask-rose').id, note_layer: 'middle', percentage: 25 },
        { ingredient_id: findBySlug('jasmine-sambac').id, note_layer: 'middle', percentage: 20 },
        { ingredient_id: findBySlug('madagascar-vanilla').id, note_layer: 'base', percentage: 15 },
        { ingredient_id: findBySlug('musk').id, note_layer: 'base', percentage: 15 },
      ],
    };
  }

  return {
    formula_name: 'Signature Citrus Fougère',
    predicted_character: 'Fresh Aromatic Woody Musk',
    explanation:
      'Bergamot (30%) memberikan kesegaran awal, Lavender (25%) membentuk hati aromatik yang bersih, Cedarwood (25%) memberi struktur kayu, dan Musk (20%) memperpanjang daya tahan.',
    items: [
      { ingredient_id: findBySlug('bergamot').id, note_layer: 'top', percentage: 30 },
      { ingredient_id: findBySlug('lavender').id, note_layer: 'middle', percentage: 25 },
      { ingredient_id: findBySlug('cedarwood').id, note_layer: 'base', percentage: 25 },
      { ingredient_id: findBySlug('musk').id, note_layer: 'base', percentage: 20 },
    ],
  };
}

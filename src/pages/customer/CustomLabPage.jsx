import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FlaskConical,
  Sparkles,
  Plus,
  Trash2,
  Save,
  ShieldAlert,
  CheckCircle2,
  ShoppingBag,
  Scale,
} from 'lucide-react';
import {
  LAB_CONCENTRATIONS,
  LAB_VOLUMES,
  SOLVENT_INGREDIENT,
  simulateFormula,
  generateLocalFormulaEvaluation,
  generateLocalLabSuggestion,
} from '../../data/labData';
import { useHalvorStore } from '../../store/useHalvorStore';
import { useCartStore } from '../../store/useCartStore';
import { useNotification } from '../../context/NotificationContext';
import { formatIDR } from '../../utils/formatters';

export default function CustomLabPage() {
  const { ingredients, saveFormula, addConsultation } = useHalvorStore();
  const { addCustomFormula } = useCartStore();
  const { notify } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();

  const [formulaId, setFormulaId] = useState(null);
  const [formulaName, setFormulaName] = useState('Signature Atelier No. 01');
  const [concentrationLabel, setConcentrationLabel] = useState('EDP');
  const [volumeMl, setVolumeMl] = useState(50);
  const [items, setItems] = useState([
    { ingredient_id: 1, name: 'Bergamot', note_layer: 'top', percentage: 30 },
    { ingredient_id: 5, name: 'Lavender', note_layer: 'middle', percentage: 25 },
    { ingredient_id: 9, name: 'Cedarwood', note_layer: 'base', percentage: 25 },
    { ingredient_id: 13, name: 'Musk', note_layer: 'base', percentage: 20 },
  ]);

  useEffect(() => {
    const incoming = location.state?.formula;
    if (incoming) {
      setFormulaId(incoming.id);
      setFormulaName(incoming.name);
      setConcentrationLabel(incoming.concentration_label || 'EDP');
      setVolumeMl(incoming.default_volume_ml || 50);
      setItems(incoming.items || []);
    }
  }, [location.state]);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiExplain, setAiExplain] = useState('');
  const [evaluation, setEvaluation] = useState(null);

  const analysis = useMemo(
    () => simulateFormula(items, concentrationLabel, volumeMl, ingredients),
    [items, concentrationLabel, volumeMl, ingredients]
  );

  const totalPct = analysis.total_percentage;

  const addIngredient = (ing) => {
    if (items.some((i) => i.ingredient_id === ing.id)) return;
    const rem = Math.max(5, Math.min(20, Math.round(100 - totalPct)));
    setItems([
      ...items,
      {
        ingredient_id: ing.id,
        name: ing.name,
        note_layer: ing.default_note_layer,
        percentage: rem,
      },
    ]);
  };

  const updatePct = (id, pct) => {
    setItems(items.map((i) => (i.ingredient_id === id ? { ...i, percentage: Number(pct) } : i)));
  };

  const removeIngredient = (id) => {
    setItems(items.filter((i) => i.ingredient_id !== id));
  };

  const handleAutoNormalize = () => {
    if (items.length === 0 || totalPct <= 0) return;
    let running = 0;
    const normalized = items.map((item, idx) => {
      if (idx === items.length - 1) {
        return { ...item, percentage: Math.max(1, Math.round((100 - running) * 100) / 100) };
      }
      const nextPct = Math.max(1, Math.round((Number(item.percentage) / totalPct) * 100));
      running += nextPct;
      return { ...item, percentage: nextPct };
    });
    setItems(normalized);
  };

  const handleAiAssist = (e) => {
    e.preventDefault();
    const suggestion = generateLocalLabSuggestion(aiPrompt, ingredients);
    setFormulaId(null);
    setFormulaName(suggestion.formula_name);
    setAiExplain(suggestion.explanation);
    setItems(
      suggestion.items.map((it) => {
        const ing = ingredients.find((x) => x.id === it.ingredient_id);
        return { ...it, name: ing?.name || 'Bahan' };
      })
    );
    setEvaluation(null);
    addConsultation({
      id: Date.now(),
      session_type: 'custom_lab_assistant',
      title: suggestion.formula_name,
      user_prompt: aiPrompt,
      ai_response: suggestion.explanation,
      ai_model: 'halvor-client-ai-engine',
      recommendations: [],
      created_at: new Date().toISOString(),
    });
    notify('AI Lab Assistant menyarankan kombinasi bahan baru (100%).', 'success');
  };

  const handleSave = () => {
    const { saved } = saveFormula({
      id: formulaId,
      name: formulaName,
      concentration_label: concentrationLabel,
      default_volume_ml: volumeMl,
      items,
      predicted_scent_character: evaluation?.predicted_character || '',
    });
    setFormulaId(saved.id);
    notify('Formula tersimpan di My Formulas (stok bahan tidak berkurang).', 'success');
    return saved;
  };

  const handleEvaluate = () => {
    const evalResult = generateLocalFormulaEvaluation(formulaName, analysis);
    setEvaluation(evalResult);
    notify('Prediksi karakter aroma & evaluasi selesai.', 'success');
  };

  const handleOrder = () => {
    if (!analysis.is_valid) {
      notify('Perbaiki aturan formulasi terlebih dahulu (total harus 100% & patuhi batas aman).', 'error');
      return;
    }
    const saved = handleSave();
    addCustomFormula(saved, concentrationLabel, volumeMl, analysis.estimated_price, 1);
    notify('Formula ditambahkan ke keranjang (stok belum berkurang).', 'success');
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="border-b border-neutral-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7B3E] font-semibold inline-flex items-center gap-1.5">
            <FlaskConical className="w-3.5 h-3.5" /> Bespoke Formulation Studio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-neutral-950 mt-1">
            Custom Perfume Lab
          </h1>
          <p className="text-xs text-neutral-500 mt-2">
            Simulasi, perubahan komposisi, dan penyimpanan formula <strong>tidak mengurangi stok bahan</strong> hingga pesanan disetujui produksi oleh Admin.
          </p>
        </div>
        <Link
          to="/my-formulas"
          className="px-5 py-2.5 border border-neutral-300 text-xs uppercase tracking-[0.18em] hover:border-neutral-950"
        >
          My Formulas
        </Link>
      </div>

      {/* AI Lab Assistant */}
      <form onSubmit={handleAiAssist} className="bg-neutral-950 text-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[#C6A464]">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs uppercase tracking-[0.2em]">AI Formulation Assistant</span>
          </div>
          <span className="text-[11px] text-neutral-400">
            Minta rekomendasi kombinasi bahan otomatis (total tepat 100%).
          </span>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            required
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            placeholder="Contoh: Buatkan aroma malam yang hangat dengan oud, amber, dan sentuhan mawar..."
            className="flex-1 px-4 py-2.5 text-sm bg-neutral-900 border border-neutral-700 text-white placeholder:text-neutral-500 focus:border-[#C6A464] outline-none"
          />
          <button
            type="submit"
            className="px-6 py-2.5 bg-[#C6A464] text-neutral-950 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-white transition-colors shrink-0"
          >
            Sarankan Formula
          </button>
        </div>
        {aiExplain && (
          <p className="text-xs text-neutral-200 bg-neutral-900 border-l-2 border-[#C6A464] px-4 py-2.5">
            {aiExplain}
          </p>
        )}
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Ingredient Picker */}
        <div className="lg:col-span-4 bg-[#FAF9F7] border border-neutral-200 p-5 space-y-4 max-h-[760px] overflow-y-auto">
          <div className="border-b border-neutral-200 pb-3">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A7B3E] font-semibold">
              Perpustakaan Bahan
            </p>
            <h2 className="font-display text-2xl text-neutral-950">Pilih Konsentrat Aroma</h2>
          </div>

          {['top', 'middle', 'base'].map((layer) => (
            <div key={layer} className="space-y-2">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500 pt-2">
                {layer} notes
              </p>
              {ingredients
                .filter((i) => i.default_note_layer === layer)
                .map((ing) => {
                  const selected = items.some((x) => x.ingredient_id === ing.id);
                  return (
                    <div
                      key={ing.id}
                      className={`p-3 border flex items-start justify-between gap-2 ${
                        selected ? 'border-[#C6A464] bg-[#C6A464]/10' : 'border-neutral-200 bg-white'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-neutral-900">{ing.name}</p>
                        <p className="text-[11px] text-neutral-500">{ing.aroma_profile}</p>
                        <p className="text-[10px] font-mono text-neutral-400 mt-1">
                          Maks final {ing.max_usage_percent}% · {formatIDR(ing.price_per_ml)}/ml
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={selected}
                        onClick={() => addIngredient(ing)}
                        className="p-1.5 border border-neutral-900 hover:bg-neutral-950 hover:text-white disabled:opacity-30"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
            </div>
          ))}
        </div>

        {/* Formula Composer */}
        <div className="lg:col-span-5 bg-white border border-neutral-200 p-6 space-y-5">
          <div className="border-b border-neutral-200 pb-3 flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A7B3E] font-semibold">
                Simulasi Formula
              </p>
              <h2 className="font-display text-2xl text-neutral-950">Komposisi 100%</h2>
            </div>
            <span
              className={`font-mono text-sm font-bold px-2.5 py-1 border ${
                Math.abs(totalPct - 100) <= 0.05
                  ? 'border-emerald-700 text-emerald-800 bg-emerald-50'
                  : 'border-red-700 text-red-700 bg-red-50'
              }`}
            >
              {totalPct}%
            </span>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              value={formulaName}
              onChange={(e) => setFormulaName(e.target.value)}
              placeholder="Nama Formula"
              className="w-full px-3 py-2 text-sm border border-neutral-300 focus:border-neutral-950 outline-none"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={concentrationLabel}
                onChange={(e) => setConcentrationLabel(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-neutral-300 bg-white outline-none"
              >
                {Object.entries(LAB_CONCENTRATIONS).map(([lbl, pct]) => (
                  <option key={lbl} value={lbl}>
                    {lbl} ({pct}% Konsentrat)
                  </option>
                ))}
              </select>
              <select
                value={volumeMl}
                onChange={(e) => setVolumeMl(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm border border-neutral-300 bg-white outline-none"
              >
                {LAB_VOLUMES.map((v) => (
                  <option key={v} value={v}>
                    {v} ml
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.ingredient_id} className="p-3.5 bg-[#FAF9F7] border border-neutral-200 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-sm font-semibold text-neutral-900">{item.name}</span>
                    <span className="ml-2 text-[10px] uppercase tracking-widest text-[#9A7B3E]">
                      {item.note_layer}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={item.percentage}
                      onChange={(e) => updatePct(item.ingredient_id, e.target.value)}
                      className="w-16 px-2 py-1 text-right font-mono text-xs border border-neutral-300 bg-white"
                    />
                    <span className="font-mono text-xs text-neutral-500">%</span>
                    <button type="button" onClick={() => removeIngredient(item.ingredient_id)} className="text-neutral-400 hover:text-red-700">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={item.percentage}
                  onChange={(e) => updatePct(item.ingredient_id, e.target.value)}
                  className="w-full accent-neutral-950"
                />
              </div>
            ))}
          </div>

          {items.length > 0 && Math.abs(totalPct - 100) > 0.05 && (
            <button
              type="button"
              onClick={handleAutoNormalize}
              className="w-full py-2 border border-[#C6A464] text-xs uppercase tracking-wider hover:bg-[#C6A464]/15 inline-flex items-center justify-center gap-1.5"
            >
              <Scale className="w-3.5 h-3.5" /> Seimbangkan Otomatis ke 100%
            </button>
          )}

          <div className="bg-[#FAF9F7] border border-neutral-200 p-4 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-neutral-500">Konsentrat ({analysis.target_concentration_percent}%):</span>
              <span className="font-mono font-semibold">{analysis.concentrate_ml} ml</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Pelarut ({SOLVENT_INGREDIENT.name}):</span>
              <span className="font-mono font-semibold">{analysis.solvent_ml} ml</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-neutral-200 font-semibold text-neutral-950">
              <span>Estimasi Harga ({volumeMl} ml):</span>
              <span className="font-mono">{formatIDR(analysis.estimated_price)}</span>
            </div>
          </div>

          <div
            className={`p-4 border text-xs space-y-1.5 ${
              analysis.is_valid
                ? 'border-emerald-700/30 bg-emerald-50 text-emerald-900'
                : 'border-red-700/30 bg-red-50 text-red-900'
            }`}
          >
            <div className="flex items-center gap-2 font-semibold uppercase tracking-wider">
              {analysis.is_valid ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> Validasi Aturan Formulasi Lolos
                </>
              ) : (
                <>
                  <ShieldAlert className="w-4 h-4" /> Perlu Penyesuaian Formulasi
                </>
              )}
            </div>
            {!analysis.is_valid && (
              <ul className="list-disc pl-5 space-y-1">
                {analysis.errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleSave}
              className="py-3 border border-neutral-950 text-xs uppercase tracking-wider hover:bg-neutral-950 hover:text-white transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" /> Simpan Formula
            </button>
            <button
              type="button"
              onClick={handleEvaluate}
              className="py-3 bg-[#C6A464] text-neutral-950 text-xs font-semibold uppercase tracking-wider hover:bg-neutral-950 hover:text-white transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" /> Evaluasi AI
            </button>
          </div>

          <button
            type="button"
            disabled={!analysis.is_valid}
            onClick={handleOrder}
            className="w-full py-3.5 bg-neutral-950 text-white text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#C6A464] hover:text-neutral-950 transition-colors disabled:opacity-40 inline-flex items-center justify-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" /> Pesan Parfum Fisik (Ke Keranjang)
          </button>
        </div>

        {/* AI Evaluation */}
        <div className="lg:col-span-3 bg-white border border-neutral-200 p-5 space-y-4">
          <div className="border-b border-neutral-200 pb-3">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#9A7B3E] font-semibold">
              Prediksi Aroma
            </p>
            <h2 className="font-display text-2xl text-neutral-950">Evaluasi AI</h2>
          </div>

          {!evaluation ? (
            <p className="text-xs text-neutral-500 leading-relaxed">
              Klik <strong className="text-neutral-900">Evaluasi AI</strong> untuk melihat prediksi karakter aroma, estimasi ketahanan, sillage, dan evolusi top/middle/base notes dari formula Anda.
            </p>
          ) : (
            <div className="space-y-4 text-xs">
              <div className="bg-neutral-950 text-white p-4 space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-[#C6A464]">Karakter Aroma</p>
                <p className="font-display text-2xl">{evaluation.predicted_character}</p>
                <p className="text-[11px] text-neutral-300">
                  {evaluation.longevity_prediction} · {evaluation.sillage_prediction}
                </p>
              </div>
              <div className="space-y-2">
                <p><strong>Top:</strong> {evaluation.top_notes_summary}</p>
                <p><strong>Middle:</strong> {evaluation.middle_notes_summary}</p>
                <p><strong>Base:</strong> {evaluation.base_notes_summary}</p>
              </div>
              <p className="text-neutral-700 border-t border-neutral-200 pt-3">{evaluation.ai_evaluation_notes}</p>
              <div className="p-3 bg-amber-50 border border-amber-200 text-amber-900 text-[11px] leading-relaxed">
                {evaluation.technical_safety_disclaimer}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

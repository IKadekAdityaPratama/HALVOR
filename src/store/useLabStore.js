import { create } from 'zustand';

export const useLabStore = create((set) => ({
  editingFormulaId: null,
  formulaName: 'Signature Atelier No. 01',
  description: '',
  concentrationLabel: 'EDP',
  volumeMl: 50,
  items: [], // [{ ingredient_id, name, note_layer, percentage, aroma_profile, max_concentrate_share_percent, max_usage_percent }]
  aiConsultationId: null,
  predictedCharacter: '',

  setMeta: (patch) => set((state) => ({ ...state, ...patch })),

  loadFormula: (formula) =>
    set({
      editingFormulaId: formula.id,
      formulaName: formula.name,
      description: formula.description || '',
      concentrationLabel: formula.concentration_label || 'EDP',
      volumeMl: formula.default_volume_ml || 50,
      aiConsultationId: formula.ai_consultation_id || null,
      predictedCharacter: formula.predicted_scent_character || '',
      items: (formula.items || []).map((i) => ({
        ingredient_id: i.ingredient_id,
        name: i.ingredient?.name || i.name,
        note_layer: i.note_layer,
        percentage: Number(i.percentage),
        aroma_profile: i.ingredient?.aroma_profile || '',
        max_concentrate_share_percent: Number(i.ingredient?.max_concentrate_share_percent || 100),
        max_usage_percent: Number(i.ingredient?.max_usage_percent || 100),
      })),
    }),

  applyAiSuggestion: (suggestion, ingredientsCatalog, consultationId = null) => {
    const byId = new Map(ingredientsCatalog.map((ing) => [ing.id, ing]));
    const mapped = (suggestion.items || []).map((item) => {
      const ing = byId.get(item.ingredient_id);
      return {
        ingredient_id: item.ingredient_id,
        name: ing?.name || item.name,
        note_layer: item.note_layer,
        percentage: Number(item.percentage),
        aroma_profile: ing?.aroma_profile || '',
        max_concentrate_share_percent: Number(ing?.max_concentrate_share_percent || 100),
        max_usage_percent: Number(ing?.max_usage_percent || 100),
      };
    });

    set({
      editingFormulaId: null,
      formulaName: suggestion.formula_name || 'AI Bespoke Blend',
      predictedCharacter: suggestion.predicted_character || '',
      aiConsultationId: consultationId,
      items: mapped,
    });
  },

  addIngredient: (ing) =>
    set((state) => {
      if (state.items.some((x) => x.ingredient_id === ing.id)) return state;
      const currentSum = state.items.reduce((acc, x) => acc + Number(x.percentage), 0);
      const remaining = Math.max(5, Math.min(25, Math.round(100 - currentSum)));
      return {
        items: [
          ...state.items,
          {
            ingredient_id: ing.id,
            name: ing.name,
            note_layer: ing.default_note_layer === 'none' ? 'middle' : ing.default_note_layer,
            percentage: remaining,
            aroma_profile: ing.aroma_profile,
            max_concentrate_share_percent: Number(ing.max_concentrate_share_percent),
            max_usage_percent: Number(ing.max_usage_percent),
          },
        ],
      };
    }),

  updateItem: (ingredientId, patch) =>
    set((state) => ({
      items: state.items.map((x) => (x.ingredient_id === ingredientId ? { ...x, ...patch } : x)),
    })),

  removeIngredient: (ingredientId) =>
    set((state) => ({
      items: state.items.filter((x) => x.ingredient_id !== ingredientId),
    })),

  resetLab: () =>
    set({
      editingFormulaId: null,
      formulaName: 'Signature Atelier No. 01',
      description: '',
      concentrationLabel: 'EDP',
      volumeMl: 50,
      items: [],
      aiConsultationId: null,
      predictedCharacter: '',
    }),
}));

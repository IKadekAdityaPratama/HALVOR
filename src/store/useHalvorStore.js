import { create } from 'zustand';
import { PRODUCTS } from '../data/products';
import { INITIAL_INGREDIENTS, simulateFormula } from '../data/labData';

const KEYS = {
  formulas: 'halvor_formulas_v1',
  consultations: 'halvor_consultations_v1',
  orders: 'halvor_orders_v1',
  ingredients: 'halvor_ingredients_v1',
  movements: 'halvor_stock_movements_v1',
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

export function runLocalAiConsultation(input) {
  const keywords = [
    input.preferred_aroma,
    input.scent_character,
    input.usage_occasion,
    input.user_prompt,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  const budgetMax = input.budget_max ? Number(input.budget_max) : null;
  const targetIntensity = (input.intensity_preference || '').toLowerCase();

  const scored = PRODUCTS.map((p) => {
    let score = 68;
    const hay = `${p.name} ${p.brand} ${p.scent_character} ${p.description} ${p.category?.name} ${p.product_notes
      .map((n) => n.fragrance_note?.name)
      .join(' ')}`.toLowerCase();

    keywords
      .split(/[\s,;]+/)
      .filter((t) => t.length >= 3)
      .forEach((tok) => {
        if (hay.includes(tok)) score += 8;
      });

    if (targetIntensity && p.intensity.toLowerCase() === targetIntensity) {
      score += 10;
    }
    if (budgetMax !== null) {
      score += p.price <= budgetMax ? 10 : -15;
    }

    return { product: p, match_score: Math.max(58, Math.min(98, score)) };
  })
    .sort((a, b) => b.match_score - a.match_score)
    .slice(0, 3);

  const top = scored[0]?.product || PRODUCTS[0];
  const noteNames = (layer) =>
    top.product_notes
      .filter((n) => n.note_layer === layer)
      .map((n) => n.fragrance_note?.name)
      .join(', ') || 'Komposisi seimbang';

  const label = input.scent_character || input.preferred_aroma || 'Modern Local Signature';

  return {
    id: Date.now(),
    session_type: 'perfume_consultant',
    title: `Rekomendasi ${label}`,
    preferred_aroma: input.preferred_aroma || '',
    scent_character: input.scent_character || '',
    usage_occasion: input.usage_occasion || '',
    user_prompt: input.user_prompt,
    ai_response: `Berdasarkan preferensi Anda untuk nuansa ${label} dan kebutuhan ${
      input.usage_occasion || 'pemakaian harian maupun acara khusus'
    }, berikut pilihan parfum lokal original yang benar-benar tersedia di katalog HALVOR dengan kecocokan karakter dan rentang harga terbaik.`,
    recommended_notes_json: {
      recommended_aroma_family: top.category?.name || top.scent_character,
      top_notes: `Pembukaan aroma disarankan menonjolkan ${noteNames('top')}.`,
      middle_notes: `Bagian tengah dibangun oleh ${noteNames('middle')} agar seimbang sepanjang hari.`,
      base_notes: `Penutup aroma ditopang oleh ${noteNames('base')} untuk daya tahan yang nyaman.`,
    },
    recommendations: scored.map((r, idx) => ({
      id: Date.now() + idx + 1,
      product_id: r.product.id,
      product: r.product,
      match_score: r.match_score,
      reason: `${r.product.brand} ${r.product.name} cocok karena karakter ${r.product.scent_character} (${r.product.concentration}, intensitas ${r.product.intensity}) dengan harga Rp ${r.product.price.toLocaleString('id-ID')}.`,
    })),
    ai_model: 'halvor-client-ai-engine',
    created_at: new Date().toISOString(),
  };
}

export const useHalvorStore = create((set, get) => ({
  ingredients: readJson(KEYS.ingredients, INITIAL_INGREDIENTS),
  formulas: readJson(KEYS.formulas, []),
  consultations: readJson(KEYS.consultations, []),
  orders: readJson(KEYS.orders, []),
  stockMovements: readJson(KEYS.movements, []),

  addConsultation: (record) => {
    const next = [record, ...get().consultations];
    writeJson(KEYS.consultations, next);
    set({ consultations: next });
    return record;
  },

  saveFormula: (formulaPayload) => {
    const ingredients = get().ingredients;
    const analysis = simulateFormula(
      formulaPayload.items,
      formulaPayload.concentration_label,
      formulaPayload.volume_ml,
      ingredients
    );

    const existingList = get().formulas;
    const now = new Date().toISOString();

    let saved;
    let next;
    if (formulaPayload.id) {
      saved = {
        ...formulaPayload,
        total_percentage: analysis.total_percentage,
        is_valid_formulation: analysis.is_valid,
        estimated_price: analysis.estimated_price,
        analysis,
        updated_at: now,
      };
      next = existingList.map((f) => (f.id === formulaPayload.id ? saved : f));
    } else {
      saved = {
        ...formulaPayload,
        id: Date.now(),
        total_percentage: analysis.total_percentage,
        is_valid_formulation: analysis.is_valid,
        estimated_price: analysis.estimated_price,
        analysis,
        created_at: now,
        updated_at: now,
      };
      next = [saved, ...existingList];
    }

    writeJson(KEYS.formulas, next);
    set({ formulas: next });
    return { saved, analysis };
  },

  deleteFormula: (id) => {
    const next = get().formulas.filter((f) => f.id !== id);
    writeJson(KEYS.formulas, next);
    set({ formulas: next });
  },

  placeSimulatedOrder: (cartItems, customerName = 'Pelanggan HALVOR') => {
    const now = new Date().toISOString();
    const orderNumber = `HLV-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
    const regularItems = cartItems.filter((i) => i.item_type !== 'custom_formula');
    const customItems = cartItems.filter((i) => i.item_type === 'custom_formula');

    const subtotal = cartItems.reduce((s, i) => s + Number(i.unit_price) * i.quantity, 0);
    const orderType = regularItems.length && customItems.length ? 'mixed' : customItems.length ? 'custom' : 'regular';

    const customOrders = customItems.map((ci, idx) => {
      const formula = ci.custom_formula;
      const analysis = simulateFormula(
        formula.items,
        ci.concentration_label || formula.concentration_label,
        ci.volume_ml || formula.default_volume_ml,
        get().ingredients
      );

      return {
        id: Date.now() + idx + 1,
        custom_order_number: `CST-${Math.floor(10000 + Math.random() * 90000)}`,
        formula_name: formula.name,
        concentration_label: analysis.concentration_label,
        concentration_percent: analysis.target_concentration_percent,
        volume_ml: analysis.volume_ml,
        quantity: ci.quantity,
        total_price: Number(ci.unit_price) * ci.quantity,
        approval_status: 'pending_review',
        production_status: 'awaiting_approval',
        materials: analysis.items.map((m) => ({
          ingredient_id: m.ingredient_id,
          name: m.name,
          required_ml: Number((m.required_ml_per_bottle * ci.quantity).toFixed(2)),
          stock_status: 'pending',
        })),
      };
    });

    // IMPORTANT: Zero stock deduction on order creation!
    const newOrder = {
      id: Date.now(),
      order_number: orderNumber,
      customer_name: customerName,
      order_type: orderType,
      subtotal,
      total_amount: subtotal,
      payment_status: 'pending_verification',
      order_status: 'pending_payment',
      items: regularItems.map((ri) => ({
        product_name: ri.product?.name,
        brand: ri.product?.brand,
        quantity: ri.quantity,
        subtotal: Number(ri.unit_price) * ri.quantity,
      })),
      custom_orders: customOrders,
      created_at: now,
    };

    const nextOrders = [newOrder, ...get().orders];
    writeJson(KEYS.orders, nextOrders);
    set({ orders: nextOrders });
    return newOrder;
  },

  approveAndReserveCustomOrder: (orderId, customOrderId) => {
    const orders = get().orders;
    const ingredients = [...get().ingredients];
    const movements = [...get().stockMovements];

    const order = orders.find((o) => o.id === orderId);
    const co = order?.custom_orders.find((c) => c.id === customOrderId);
    if (!co || co.production_status !== 'awaiting_approval') return false;

    for (const mat of co.materials) {
      const idx = ingredients.findIndex((i) => i.id === mat.ingredient_id);
      if (idx === -1) continue;
      const ing = ingredients[idx];
      const available = ing.stock - ing.reserved_stock;
      if (available < mat.required_ml) {
        throw new Error(`Stok tersedia ${ing.name} tidak mencukupi (${available} ml < ${mat.required_ml} ml).`);
      }
    }

    const now = new Date().toISOString();
    for (const mat of co.materials) {
      const idx = ingredients.findIndex((i) => i.id === mat.ingredient_id);
      const ing = ingredients[idx];
      const beforeRes = ing.reserved_stock;
      const afterRes = Number((beforeRes + mat.required_ml).toFixed(2));
      ingredients[idx] = { ...ing, reserved_stock: afterRes };
      movements.unshift({
        id: Date.now() + Math.random(),
        item_name: ing.name,
        movement_type: 'reserve',
        quantity_change: 0,
        stock_before: ing.stock,
        stock_after: ing.stock,
        reserved_before: beforeRes,
        reserved_after: afterRes,
        notes: `Reservasi untuk ${co.custom_order_number}`,
        created_at: now,
      });
    }

    const nextOrders = orders.map((o) =>
      o.id !== orderId
        ? o
        : {
            ...o,
            custom_orders: o.custom_orders.map((c) =>
              c.id !== customOrderId
                ? c
                : {
                    ...c,
                    approval_status: 'approved',
                    production_status: 'confirmed_reserved',
                    materials: c.materials.map((m) => ({ ...m, stock_status: 'reserved' })),
                  }
            ),
          }
    );

    writeJson(KEYS.ingredients, ingredients);
    writeJson(KEYS.movements, movements);
    writeJson(KEYS.orders, nextOrders);
    set({ ingredients, stockMovements: movements, orders: nextOrders });
    return true;
  },

  startProductionAndDeduct: (orderId, customOrderId) => {
    const orders = get().orders;
    const ingredients = [...get().ingredients];
    const movements = [...get().stockMovements];

    const order = orders.find((o) => o.id === orderId);
    const co = order?.custom_orders.find((c) => c.id === customOrderId);
    if (!co || co.production_status !== 'confirmed_reserved') return false;

    const now = new Date().toISOString();
    for (const mat of co.materials) {
      const idx = ingredients.findIndex((i) => i.id === mat.ingredient_id);
      if (idx === -1) continue;
      const ing = ingredients[idx];
      const beforeStock = ing.stock;
      const afterStock = Number((beforeStock - mat.required_ml).toFixed(2));
      const beforeRes = ing.reserved_stock;
      const afterRes = Math.max(0, Number((beforeRes - mat.required_ml).toFixed(2)));
      ingredients[idx] = { ...ing, stock: afterStock, reserved_stock: afterRes };
      movements.unshift({
        id: Date.now() + Math.random(),
        item_name: ing.name,
        movement_type: 'deduct_production',
        quantity_change: -mat.required_ml,
        stock_before: beforeStock,
        stock_after: afterStock,
        reserved_before: beforeRes,
        reserved_after: afterRes,
        notes: `Pengurangan aktual saat produksi ${co.custom_order_number}`,
        created_at: now,
      });
    }

    const nextOrders = orders.map((o) =>
      o.id !== orderId
        ? o
        : {
            ...o,
            custom_orders: o.custom_orders.map((c) =>
              c.id !== customOrderId
                ? c
                : {
                    ...c,
                    production_status: 'in_production',
                    materials: c.materials.map((m) => ({ ...m, stock_status: 'deducted' })),
                  }
            ),
          }
    );

    writeJson(KEYS.ingredients, ingredients);
    writeJson(KEYS.movements, movements);
    writeJson(KEYS.orders, nextOrders);
    set({ ingredients, stockMovements: movements, orders: nextOrders });
    return true;
  },

  advanceProductionStage: (orderId, customOrderId, nextStatus) => {
    const nextOrders = get().orders.map((o) =>
      o.id !== orderId
        ? o
        : {
            ...o,
            custom_orders: o.custom_orders.map((c) =>
              c.id !== customOrderId ? c : { ...c, production_status: nextStatus }
            ),
          }
    );
    writeJson(KEYS.orders, nextOrders);
    set({ orders: nextOrders });
  },

  restockIngredient: (ingredientId, amount) => {
    const ingredients = [...get().ingredients];
    const movements = [...get().stockMovements];
    const idx = ingredients.findIndex((i) => i.id === ingredientId);
    if (idx === -1 || amount <= 0) return;

    const ing = ingredients[idx];
    const before = ing.stock;
    const after = Number((before + amount).toFixed(2));
    ingredients[idx] = { ...ing, stock: after };
    movements.unshift({
      id: Date.now(),
      item_name: ing.name,
      movement_type: 'restock',
      quantity_change: amount,
      stock_before: before,
      stock_after: after,
      reserved_before: ing.reserved_stock,
      reserved_after: ing.reserved_stock,
      notes: 'Restock bahan oleh Admin',
      created_at: new Date().toISOString(),
    });

    writeJson(KEYS.ingredients, ingredients);
    writeJson(KEYS.movements, movements);
    set({ ingredients, stockMovements: movements });
  },
}));

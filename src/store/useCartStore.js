import { create } from 'zustand';
import { PRODUCTS } from '../data/products';

const STORAGE_KEY = 'halvor_cart_v3';

function computeSummary(items) {
  const total_items = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + Number(item.unit_price) * item.quantity, 0);
  return { items, total_items, subtotal };
}

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return computeSummary([]);
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return computeSummary([]);

    const hydrated = parsed
      .map((row) => {
        if (row.item_type === 'custom_formula' && row.custom_formula) {
          return {
            id: row.id,
            item_type: 'custom_formula',
            custom_formula_id: row.custom_formula.id,
            custom_formula: row.custom_formula,
            concentration_label: row.concentration_label,
            volume_ml: row.volume_ml,
            quantity: Math.max(1, Number(row.quantity) || 1),
            unit_price: Number(row.unit_price) || 0,
          };
        }

        const product = PRODUCTS.find((p) => p.id === row.product_id);
        if (!product) return null;
        return {
          id: `prod-${product.id}`,
          item_type: 'product',
          product_id: product.id,
          quantity: Math.max(1, Number(row.quantity) || 1),
          unit_price: product.price,
          product,
        };
      })
      .filter(Boolean);

    return computeSummary(hydrated);
  } catch {
    return computeSummary([]);
  }
}

function persist(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage errors
  }
}

export const useCartStore = create((set, get) => ({
  cart: loadCartFromStorage(),

  addProduct: (productOrId, quantity = 1) => {
    const product =
      typeof productOrId === 'object'
        ? productOrId
        : PRODUCTS.find((p) => p.id === productOrId);
    if (!product) return false;

    const currentItems = get().cart.items;
    const itemId = `prod-${product.id}`;
    const existing = currentItems.find((i) => i.id === itemId);

    const nextItems = existing
      ? currentItems.map((i) =>
          i.id === itemId
            ? { ...i, quantity: Math.min(product.stock || 99, i.quantity + quantity), product }
            : i
        )
      : [
          ...currentItems,
          {
            id: itemId,
            item_type: 'product',
            product_id: product.id,
            quantity: Math.max(1, Math.min(product.stock || 99, quantity)),
            unit_price: product.price,
            product,
          },
        ];

    persist(nextItems);
    set({ cart: computeSummary(nextItems) });
    return true;
  },

  addCustomFormula: (formula, concentrationLabel, volumeMl, unitPrice, quantity = 1) => {
    const itemId = `custom-${formula.id}-${concentrationLabel}-${volumeMl}`;
    const currentItems = get().cart.items;
    const existing = currentItems.find((i) => i.id === itemId);

    const nextItems = existing
      ? currentItems.map((i) =>
          i.id === itemId ? { ...i, quantity: i.quantity + quantity, unit_price: unitPrice } : i
        )
      : [
          ...currentItems,
          {
            id: itemId,
            item_type: 'custom_formula',
            custom_formula_id: formula.id,
            custom_formula: formula,
            concentration_label: concentrationLabel,
            volume_ml: volumeMl,
            quantity,
            unit_price: unitPrice,
          },
        ];

    persist(nextItems);
    set({ cart: computeSummary(nextItems) });
    return true;
  },

  updateQuantity: (itemId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(itemId);
      return;
    }
    const nextItems = get().cart.items.map((i) => {
      if (i.id !== itemId) return i;
      const maxStock = i.item_type === 'product' ? i.product?.stock || 99 : 20;
      return { ...i, quantity: Math.min(maxStock, quantity) };
    });
    persist(nextItems);
    set({ cart: computeSummary(nextItems) });
  },

  removeItem: (itemId) => {
    const nextItems = get().cart.items.filter((i) => i.id !== itemId);
    persist(nextItems);
    set({ cart: computeSummary(nextItems) });
  },

  clearCart: () => {
    persist([]);
    set({ cart: computeSummary([]) });
  },
}));

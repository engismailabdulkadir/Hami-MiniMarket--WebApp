// js/storage.js
const STORAGE_KEY = "hamiMiniMarketCart";

export function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { items: [] };
    }
    const data = JSON.parse(raw);
    if (!data.items || !Array.isArray(data.items)) {
      return { items: [] };
    }
    return data;
  } catch (err) {
    console.error("Error loading cart from localStorage:", err);
    return { items: [] };
  }
}

export function saveCart(cart) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (err) {
    console.error("Error saving cart:", err);
  }
}

// js/cart.js
import { loadCart, saveCart } from "./storage.js";

export const TAX_RATE = 0.05; // 5%

let cart = loadCart(); // { items: [ { id, name, price, qty } ] }

function persist() {
  saveCart(cart);
}

// Return current cart object
export function getCart() {
  return cart;
}

// Total number of items (for counter)
export function getItemCount() {
  return cart.items.reduce((sum, item) => sum + item.qty, 0);
}

// Totals (subtotal, tax, total)
export function getTotals() {
  const subtotal = cart.items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;
  return { subtotal, tax, total };
}

// Add item to cart
export function addToCart(product) {
  const existing = cart.items.find((i) => i.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.items.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
    });
  }
  persist();
}

// Remove item from cart
export function removeFromCart(id) {
  cart.items = cart.items.filter((item) => item.id !== id);
  persist();
}

// Update quantity
export function updateQuantity(id, qty) {
  const item = cart.items.find((i) => i.id === id);
  if (!item) return;
  item.qty = qty < 1 ? 1 : qty;
  persist();
}

// Clear entire cart
export function clearCart() {
  cart.items = [];
  persist();
}

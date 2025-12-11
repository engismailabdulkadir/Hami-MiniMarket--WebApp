// js/catalog-page.js
import { products } from "./products.js";
import {
  addToCart,
  getCart,
  getTotals,
  getItemCount,
  clearCart,
} from "./cart.js";

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const priceFilter = document.getElementById("priceFilter");
  const grid = document.getElementById("catalogGrid");

  const toggleCartBtn = document.getElementById("toggleCartBtn");
  const cartPanel = document.getElementById("cartPanel");
  const cartItemsDiv = document.getElementById("cartItems");
  const cartTotalSpan = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");

  const miniCartCount = document.getElementById("miniCartCount");
  const navCartCount = document.getElementById("navCartCount");

  // Filter & render products
  function applyFilters() {
    const searchTerm = (searchInput.value || "").toLowerCase().trim();
    const categoryValue = categoryFilter.value;
    const priceValue = priceFilter.value;

    let filtered = [...products];

    // Search by name
    if (searchTerm) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchTerm)
      );
    }

    // Category filter
    if (categoryValue !== "all") {
      filtered = filtered.filter((p) => p.category === categoryValue);
    }

    // Price filter
    if (priceValue !== "all") {
      const maxPrice = parseFloat(priceValue);
      filtered = filtered.filter((p) => p.price <= maxPrice);
    }

    renderProducts(filtered);
  }

  function renderProducts(list) {
    grid.innerHTML = "";
    if (!list.length) {
      grid.innerHTML = "<p>No products match your search/filter.</p>";
      return;
    }

    list.forEach((product) => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" />
        <h3 class="product-name">${product.name}</h3>
        <div class="product-meta">
          <span class="product-category">${product.category}</span>
          <span class="product-unit">${product.unit}</span>
        </div>
        <div class="product-price">$${product.price.toFixed(2)}</div>
        <button class="add-to-cart-btn" data-id="${product.id}">
          Add to Cart
        </button>
      `;

      const btn = card.querySelector(".add-to-cart-btn");
      btn.addEventListener("click", () => {
        addToCart(product);
        updateCartUI();
      });

      grid.appendChild(card);
    });
  }

  // Cart UI
  function updateCartUI() {
    const cart = getCart();

    // Update cart items list
    cartItemsDiv.innerHTML = "";
    if (!cart.items.length) {
      cartItemsDiv.innerHTML =
        '<p class="cart-empty">Your cart is empty.</p>';
    } else {
      cart.items.forEach((item) => {
        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
          <div>
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-qty">Qty: ${item.qty}</div>
          </div>
          <div class="cart-item-subtotal">
            $${(item.price * item.qty).toFixed(2)}
          </div>
        `;
        cartItemsDiv.appendChild(row);
      });
    }

    // Update total
    const totals = getTotals();
    cartTotalSpan.textContent = `$${totals.total.toFixed(2)}`;

    // Update counters
    const count = getItemCount();
    if (miniCartCount) miniCartCount.textContent = count;
    if (navCartCount) navCartCount.textContent = count;
  }

  // Toggle mini cart panel
  if (toggleCartBtn && cartPanel) {
    toggleCartBtn.addEventListener("click", () => {
      cartPanel.classList.toggle("open");
    });
  }

  // Clear cart
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      clearCart();
      updateCartUI();
    });
  }

  // Events for filters
  if (searchInput) searchInput.addEventListener("input", applyFilters);
  if (categoryFilter) categoryFilter.addEventListener("change", applyFilters);
  if (priceFilter) priceFilter.addEventListener("change", applyFilters);

  // Initial load
  applyFilters();
  updateCartUI();
});

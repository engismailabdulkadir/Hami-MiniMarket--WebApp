// js/order-page.js
import {
  getCart,
  getTotals,
  getItemCount,
  updateQuantity,
  removeFromCart,
  clearCart,
} from "./cart.js";

document.addEventListener("DOMContentLoaded", () => {
  const orderTable = document.getElementById("orderTable");
  const orderItemsBody = document.getElementById("orderItems");
  const orderEmpty = document.getElementById("orderEmpty");

  const subtotalSpan = document.getElementById("orderSubtotal");
  const taxSpan = document.getElementById("orderTax");
  const totalSpan = document.getElementById("orderTotal");
  const confirmBtn = document.getElementById("confirmOrderBtn");
  const navCartCount = document.getElementById("navCartCount");

  function renderOrder() {
    const cart = getCart();

    // Update nav counter
    if (navCartCount) {
      navCartCount.textContent = getItemCount();
    }

    // If empty
    if (!cart.items.length) {
      if (orderTable) orderTable.style.display = "none";
      if (orderEmpty) orderEmpty.style.display = "block";

      subtotalSpan.textContent = "$0.00";
      taxSpan.textContent = "$0.00";
      totalSpan.textContent = "$0.00";
      return;
    }

    // Not empty
    if (orderTable) orderTable.style.display = "table";
    if (orderEmpty) orderEmpty.style.display = "none";

    // Build rows
    orderItemsBody.innerHTML = "";
    cart.items.forEach((item) => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${item.name}</td>
        <td>
          <input
            type="number"
            min="1"
            value="${item.qty}"
            class="qty-input"
            data-id="${item.id}"
          />
        </td>
        <td class="price">$${item.price.toFixed(2)}</td>
        <td class="subtotal">$${(item.price * item.qty).toFixed(2)}</td>
        <td>
          <button class="remove-btn" data-id="${item.id}">
            Remove
          </button>
        </td>
      `;

      orderItemsBody.appendChild(tr);
    });

    // Totals
    const totals = getTotals();
    subtotalSpan.textContent = `$${totals.subtotal.toFixed(2)}`;
    taxSpan.textContent = `$${totals.tax.toFixed(2)}`;
    totalSpan.textContent = `$${totals.total.toFixed(2)}`;
  }

  // Event delegation for qty change + remove
  orderItemsBody.addEventListener("input", (e) => {
    const target = e.target;
    if (target.classList.contains("qty-input")) {
      const id = target.dataset.id;
      let qty = parseInt(target.value, 10);
      if (isNaN(qty) || qty < 1) qty = 1;
      target.value = qty;
      updateQuantity(id, qty);
      renderOrder();
    }
  });

  orderItemsBody.addEventListener("click", (e) => {
    const target = e.target;
    if (target.classList.contains("remove-btn")) {
      const id = target.dataset.id;
      removeFromCart(id);
      renderOrder();
    }
  });

  // Confirm order
  if (confirmBtn) {
    confirmBtn.addEventListener("click", () => {
      const cart = getCart();
      if (!cart.items.length) {
        alert("Your cart is empty.");
        return;
      }

      alert("Thank you! Your order has been confirmed.");
      clearCart();
      renderOrder();
    });
  }

  // Initial render
  renderOrder();
});

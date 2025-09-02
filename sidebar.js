document.addEventListener("DOMContentLoaded", () => {
  // LocalStorage Cart Handling
  function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  }

  function saveCart(items) {
    localStorage.setItem("cart", JSON.stringify(items));
  }

  function addToCart(name, price, image) {
    let items = getCart();
    let existing = items.find(i => i.name === name);

    if (existing) {
      existing.quantity += 1;
    } else {
      items.push({ name, price, quantity: 1, image });
    }

    saveCart(items);
    return items;
  }

  function updateCart(name, quantity) {
    let items = getCart();
    let item = items.find(i => i.name === name);

    if (item) {
      if (quantity <= 0) {
        items = items.filter(i => i.name !== name);
      } else {
        item.quantity = quantity;
      }
    }

    saveCart(items);
    return items;
  }

  function removeFromCart(name) {
    let items = getCart().filter(i => i.name !== name);
    saveCart(items);
    return items;
  }

  // Rendering Sidebar Cart
  function renderCart(items) {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";
    let total = 0;

    items.forEach((item) => {
      const li = document.createElement("li");

      // Product image
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name;
      img.className = "cart-img";

      const nameSpan = document.createElement("span");
      nameSpan.textContent = item.name + " ";

      const qtySpan = document.createElement("span");
      qtySpan.textContent = `${item.quantity} × $${item.price}`;

      const incBtn = document.createElement("button");
      incBtn.textContent = "+";

      const decBtn = document.createElement("button");
      decBtn.textContent = "-";

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "❌";

      // Button actions
      incBtn.addEventListener("click", () => {
        renderCart(updateCart(item.name, item.quantity + 1));
      });

      decBtn.addEventListener("click", () => {
        renderCart(updateCart(item.name, item.quantity - 1));
      });

      removeBtn.addEventListener("click", () => {
        renderCart(removeFromCart(item.name));
      });

      li.appendChild(img);
      li.appendChild(nameSpan);
      li.appendChild(qtySpan);
      li.appendChild(incBtn);
      li.appendChild(decBtn);
      li.appendChild(removeBtn);

      cartItems.appendChild(li);

      // Update total price
      total += item.quantity * parseFloat(item.price);
    });

    cartTotal.textContent = total.toFixed(2);
  }

  // Sidebar Open/Close
  function openCart() {
    document.getElementById("cart-sidebar").classList.add("open");
    renderCart(getCart());
  }

  function closeCart() {
    document.getElementById("cart-sidebar").classList.remove("open");
  }

  document.getElementById("close-cart").addEventListener("click", closeCart);

  // Open button (your `.bc` button opens it)
  document.querySelector(".bc").addEventListener("click", openCart);

  // Attach Add-to-Cart Buttons
  document.querySelectorAll("[class^='card']").forEach((card) => {
    const btn = card.querySelector(".add");
    const name = card.querySelector(".name").textContent.trim();
    const price = parseFloat(
      card.querySelector(".price").textContent.replace("$", "").trim()
    );
    const image = card.querySelector("img").src; // get image from card

    btn.addEventListener("click", () => {
      renderCart(addToCart(name, price, image));
      openCart();
    });
  });

  // Load cart on page load
  renderCart(getCart());
});

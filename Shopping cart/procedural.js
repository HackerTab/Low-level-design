let cart = [];

function addItem(name, quantity, price) {
  if (!name || quantity <= 0 || price < 0) {
    console.log("Invalid item data.");
    return;
  }

  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.quantity += quantity;
    existing.price = price;
  } else {
    cart.push({ name, quantity, price });
  }
}

function removeItem(name) {
  cart = cart.filter((item) => item.name !== name);
}

function clearCart() {
  cart = [];
}

function viewCart() {
  if (cart.length === 0) {
    console.log("Cart is empty.");
    return;
  }

  let total = 0;
  for (const item of cart) {
    const subtotal = item.quantity * item.price;
    total += subtotal;
    console.log(`${item.name} (x${item.quantity}) - ${subtotal.toFixed(2)} TND`);
  }
  console.log(`Total: ${total.toFixed(2)} TND`);
}

// Example behavior
addItem("Apple", 2, 1.5);
addItem("Orange", 3, 2.0);
viewCart();
removeItem("Apple");
viewCart();
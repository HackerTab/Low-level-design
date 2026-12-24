const ShoppingCartModule = (() => {
  let items = [];

  function findIndexByName(name) {
    return items.findIndex((item) => item.name === name);
  }

  function addItem(name, quantity, price) {
    if (!name || quantity <= 0 || price < 0) {
      return false;
    }

    const index = findIndexByName(name);
    if (index !== -1) {
      items[index].quantity += quantity;
      items[index].price = price;
    } else {
      items.push({ name, quantity, price });
    }
    return true;
  }

  function removeItem(name) {
    items = items.filter((item) => item.name !== name);
  }

  function clearCart() {
    items = [];
  }

  function getTotal() {
    return items.reduce((sum, item) => sum + item.quantity * item.price, 0);
  }

  function viewCart() {
    if (items.length === 0) {
      console.log("Cart is empty.");
      return;
    }

    for (const item of items) {
      const subtotal = item.quantity * item.price;
      console.log(`${item.name} (x${item.quantity}) - ${subtotal.toFixed(2)} TND`);
    }
    console.log(`Total: ${getTotal().toFixed(2)} TND`);
  }

  return {
    addItem,
    removeItem,
    clearCart,
    viewCart,
    getTotal,
  };
})();

// Example behavior
ShoppingCartModule.addItem("Apple", 2, 1.5);
ShoppingCartModule.addItem("Orange", 3, 2.0);
ShoppingCartModule.viewCart();
ShoppingCartModule.removeItem("Apple");
ShoppingCartModule.viewCart();
export class CartItem {
  constructor(product, quantity = 1) {
    if (!product) {
      throw new Error("CartItem requires a product");
    }
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new Error("Quantity must be a positive integer");
    }

    this.product = product;
    this.quantity = quantity;
  }

  getSubtotal() {
    return this.product.price * this.quantity;
  }
}
import { CartItem } from "../models/CartItem.js";
import { NoDiscountStrategy } from "../strategies/DiscountStrategy.js";

export class ShoppingCart {
  constructor({ taxRate = 0.1, discountStrategy = new NoDiscountStrategy() } = {}) {
    this.taxRate = taxRate;
    this.discountStrategy = discountStrategy;
    this.items = new Map();
  }

  addProduct(product, quantity = 1) {
    const existing = this.items.get(product.id);
    const nextQuantity = existing ? existing.quantity + quantity : quantity;
    this.items.set(product.id, new CartItem(product, nextQuantity));
  }

  removeProduct(productId) {
    this.items.delete(productId);
  }

  setDiscountStrategy(strategy) {
    this.discountStrategy = strategy;
  }

  getSubtotal() {
    let subtotal = 0;
    for (const item of this.items.values()) {
      subtotal += item.getSubtotal();
    }
    return subtotal;
  }

  getDiscount() {
    return this.discountStrategy.calculateDiscount(this.getSubtotal());
  }

  getTax() {
    const taxable = Math.max(0, this.getSubtotal() - this.getDiscount());
    return taxable * this.taxRate;
  }

  getTotal() {
    const discounted = Math.max(0, this.getSubtotal() - this.getDiscount());
    return discounted + this.getTax();
  }
}
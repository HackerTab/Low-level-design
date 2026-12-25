export class DiscountStrategy {
  calculateDiscount(_subtotal) {
    return 0;
  }
}

export class NoDiscountStrategy extends DiscountStrategy {}

export class PercentageDiscountStrategy extends DiscountStrategy {
  constructor(rate) {
    super();
    if (typeof rate !== "number" || rate < 0 || rate > 1) {
      throw new Error("Percentage discount rate must be between 0 and 1");
    }
    this.rate = rate;
  }

  calculateDiscount(subtotal) {
    return subtotal * this.rate;
  }
}

export class FixedAmountDiscountStrategy extends DiscountStrategy {
  constructor(amount) {
    super();
    if (typeof amount !== "number" || amount < 0) {
      throw new Error("Fixed discount amount must be non-negative");
    }
    this.amount = amount;
  }

  calculateDiscount(subtotal) {
    return Math.min(subtotal, this.amount);
  }
}
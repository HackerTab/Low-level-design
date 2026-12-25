import { Product } from "./Product.js";

export class ProductBuilder {
  constructor(id, name, price) {
    this.state = {
      id,
      name,
      price,
      currency: "USD",
      tags: [],
      warrantyMonths: 0,
    };
  }

  withCurrency(currency) {
    this.state.currency = currency;
    return this;
  }

  withTags(tags) {
    this.state.tags = [...tags];
    return this;
  }

  withWarrantyMonths(months) {
    this.state.warrantyMonths = months;
    return this;
  }

  build() {
    return new Product(this.state);
  }
}
export class Product {
  constructor({ id, name, price, currency = "USD", tags = [], warrantyMonths = 0 }) {
    if (!id || !name) {
      throw new Error("Product requires id and name");
    }
    if (typeof price !== "number" || Number.isNaN(price) || price < 0) {
      throw new Error("Product price must be a non-negative number");
    }

    this.id = id;
    this.name = name;
    this.price = price;
    this.currency = currency;
    this.tags = [...tags];
    this.warrantyMonths = warrantyMonths;
  }

  setPrice(newPrice, priceDropSubject = null) {
    if (typeof newPrice !== "number" || Number.isNaN(newPrice) || newPrice < 0) {
      throw new Error("Price must be a non-negative number");
    }

    const previousPrice = this.price;
    this.price = newPrice;

    if (newPrice < previousPrice && priceDropSubject) {
      priceDropSubject.notify({
        product: this,
        previousPrice,
        newPrice,
      });
    }
  }
}
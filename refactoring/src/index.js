import { ProductBuilder } from "./models/ProductBuilder.js";
import { ShoppingCart } from "./cart/ShoppingCart.js";
import { PercentageDiscountStrategy } from "./strategies/DiscountStrategy.js";
import { PriceDropSubject } from "./observers/PriceDropSubject.js";

const priceAlerts = new PriceDropSubject();
priceAlerts.subscribe(({ product, previousPrice, newPrice }) => {
  console.log(`Price drop on ${product.name}: $${previousPrice} -> $${newPrice}`);
});

const headphones = new ProductBuilder("p-1", "Studio Headphones", 200)
  .withTags(["audio", "wireless"])
  .withWarrantyMonths(24)
  .build();

const cart = new ShoppingCart({
  taxRate: 0.1,
  discountStrategy: new PercentageDiscountStrategy(0.15),
});

cart.addProduct(headphones, 1);
console.log("Cart total before drop:", cart.getTotal().toFixed(2));

headphones.setPrice(160, priceAlerts);
console.log("Cart total after drop:", cart.getTotal().toFixed(2));
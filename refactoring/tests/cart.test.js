import test from "node:test";
import assert from "node:assert/strict";
import { ProductBuilder } from "../src/models/ProductBuilder.js";
import { ShoppingCart } from "../src/cart/ShoppingCart.js";
import {
  FixedAmountDiscountStrategy,
  PercentageDiscountStrategy,
} from "../src/strategies/DiscountStrategy.js";
import { PriceDropSubject } from "../src/observers/PriceDropSubject.js";

test("Builder creates product with optional fields and validation", () => {
  const book = new ProductBuilder("b-1", "Clean Code", 40)
    .withTags(["software"])
    .withWarrantyMonths(0)
    .build();

  assert.equal(book.price, 40);
  assert.deepEqual(book.tags, ["software"]);
  assert.throws(() => new ProductBuilder("bad", "Item", -5).build());
});

test("Strategy calculates percentage and fixed discounts without clamping below zero", () => {
  const item = new ProductBuilder("p-1", "Mouse", 100).build();
  const cart = new ShoppingCart({
    taxRate: 0.1,
    discountStrategy: new PercentageDiscountStrategy(0.2),
  });
  cart.addProduct(item, 1);

  // Subtotal 100 - 20% (20) = 80; tax 10% (8) => 88
  assert.equal(cart.getTotal(), 88);

  cart.setDiscountStrategy(new FixedAmountDiscountStrategy(500));
  assert.equal(cart.getTotal(), 0);
});

test("Observer notifies only on price decreases and supports unsubscribe", () => {
  const subject = new PriceDropSubject();
  const events = [];
  const unsubscribe = subject.subscribe((e) => events.push(e.newPrice));

  const item = new ProductBuilder("p-2", "Keyboard", 120).build();
  item.setPrice(150, subject); // increase -> no alert
  item.setPrice(90, subject);  // drop -> alert

  assert.deepEqual(events, [90]);

  unsubscribe();
  item.setPrice(70, subject);
  assert.deepEqual(events, [90]);
});
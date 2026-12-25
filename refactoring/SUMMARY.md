
# Refactoring Summary Report

1. Code Smells & Changes Made

- God function / long method (`src/legacy/cartLegacy.js`):Mixed item storage, discount `if/else` chains, tax math, and console alerts in one place.
- Tight coupling: Price changes directly printed notifications instead of decoupling publishers from subscribers.
- Telescoping / unclear construction: Product fields (tags, warranty, stock) had no validation or optional defaults.
- Dead code & poor naming: Removed unused `tmpPromo` and `debugFlag`; renamed ambiguous variables to domain terms.

 2 Clean Code Principles

- Single Responsibility: `CartItem` holds quantity/item pairing, `ShoppingCart` manages items and totals, strategies compute discounts, and observers handle alerts.
Fail-fast validation: `ProductBuilder.build()` and `CartItem` reject negative prices or invalid quantities early.
Testability: Pure calculation methods and injected strategies allow deterministic unit tests.

3. Design Patterns Impact

Strategy (`DiscountStrategy`): Adding new discount rules (e.g., VIP tier, bundle) no longer modifies `ShoppingCart`.
Builder (`ProductBuilder`): Supports optional metadata cleanly without multi-argument constructors.
Observer (`PriceDropSubject`): Subscribers register/unsubscribe independently of `Product` and `ShoppingCart` internals.
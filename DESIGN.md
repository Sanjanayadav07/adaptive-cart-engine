# DESIGN.md

# Adaptive E-Commerce Cart Engine

## 1. Architecture Overview

The project follows a layered architecture to ensure separation of concerns and maintainability.

```text
Routes
   ↓
Controllers
   ↓
Services
   ↓
Models (MongoDB)
```

### Directory Structure

```text
src/
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── services/
├── validators/
└── app.js
```

### Responsibilities

* Routes: Define API endpoints.
* Controllers: Handle request and response logic.
* Services: Contain promotion and business logic.
* Models: MongoDB schema definitions.
* Validators: Request validation rules.
* Middlewares: Error handling and rate limiting.

---

# 2. Schema Design

## User

```js
{
  name: String,
  email: String
}
```

## Cart

```js
{
  userId: ObjectId,
  items: [
    {
      productId: String,
      name: String,
      category: String,
      price: Number,
      quantity: Number
    }
  ],
  expiresAt: Date
}
```

### Design Decisions

* One active cart per user.
* Cart items embedded within the cart document.
* Embedding reduces database queries and improves read performance.
* User-to-cart relationship is maintained using userId.

---

# 3. Multi-Tenant Strategy

Each cart is associated with a specific userId.

```js
Cart.findOne({ userId });
```

This ensures complete isolation between different users' carts and prevents cross-user data access.

---

# 4. Promotion Engine

The checkout endpoint calculates subtotal and applies tiered promotional discounts.

## Discount Rules

| Cart Value  | Discount |
| ----------- | -------- |
| < 1000      | 0%       |
| 1000 - 2999 | 5%       |
| 3000 - 4999 | 10%      |
| >= 5000     | 15%      |

### Diversity Bonus

If the cart contains products from 3 or more unique categories:

```text
Additional 5% discount
```

### Example

```text
Subtotal: ₹5000
Base Discount: 15%
Diversity Bonus: 5%

Total Discount = 20%
```

---

# 5. Validation Strategy

The application validates requests before persisting data.

Validation includes:

* Required fields
* Numeric price validation
* Positive quantity validation
* Empty payload rejection

Example:

```js
body("price").isNumeric()
body("quantity").isInt({ min: 1 })
```

Invalid requests return HTTP 400 responses.

---

# 6. Feature X

## Rate Limiting

Implemented using express-rate-limit.

```js
windowMs: 15 minutes
max: 100 requests
```

### Why It Was Added

Rate limiting protects the API from:

* Abuse
* Brute-force traffic
* Excessive automated requests

This is a common production-grade backend requirement.

---

# 7. Additional Production Features

### Cart Expiration

MongoDB TTL index automatically removes inactive carts.

```js
cartSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);
```

Benefits:

* Prevents stale data accumulation.
* Reduces database storage usage.

---

# 8. Error Handling

A centralized error middleware is used.

Benefits:

* Consistent error responses.
* Easier debugging.
* Cleaner controller code.

---

# 9. Edge Cases Considered

* Cart not found.
* Invalid product quantity.
* Negative prices.
* Duplicate item updates.
* Empty cart checkout.
* Multiple users accessing carts simultaneously.
* Expired carts.

---

# 10. Trade-Offs

### Embedded Items vs Separate Collection

Chosen: Embedded Items

Reason:

* Faster cart retrieval.
* Simpler data model.
* Suitable because cart sizes are typically small.

A separate collection could be preferred for extremely large carts but would increase query complexity.

---

# Conclusion

The system was designed with maintainability, scalability, and production-readiness in mind. The architecture separates concerns cleanly, validates input defensively, supports multiple users, and includes production-oriented enhancements such as rate limiting and cart expiration.

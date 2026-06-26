# Adaptive E-Commerce Cart Engine

A production-ready Shopping Cart microservice built using Node.js, Express, and MongoDB.

## Overview

This project implements a multi-tenant shopping cart system that supports:

* Multiple users and isolated carts
* Add/update cart items
* Dynamic promotional pricing engine
* Checkout summary generation
* Input validation
* Centralized error handling
* Rate limiting
* Automatic cart expiration using MongoDB TTL indexes

---

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* Express Validator
* Express Rate Limit
* Helmet
* Morgan
* Dotenv

---

## Project Structure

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

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd adaptive-cart-engine
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Run the application:

```bash
npm run dev
```

---

## API Endpoints

### Add or Update Item

```http
POST /api/cart/items
```

Request Body:

```json
{
  "userId": "685c12345678912345678901",
  "productId": "P100",
  "name": "Laptop",
  "category": "Electronics",
  "price": 50000,
  "quantity": 1
}
```

---

### Get Cart

```http
GET /api/cart/:userId
```

---

### Checkout Summary

```http
GET /api/cart/checkout/:userId
```

Example Response:

```json
{
  "subtotal": 50000,
  "discount": 7500,
  "finalAmount": 42500,
  "totalItems": 1,
  "categoryCount": 1
}
```

---

### Remove Item

```http
DELETE /api/cart/:userId/items/:productId
```

---

## MongoDB Schema

### User

```js
{
  name: String,
  email: String
}
```

### Cart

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

---

## Promotion Engine

### Tier-Based Discounts

| Cart Value     | Discount |
| -------------- | -------- |
| Less than 1000 | 0%       |
| 1000 - 2999    | 5%       |
| 3000 - 4999    | 10%      |
| 5000 and above | 15%      |

### Diversity Bonus

Additional 5% discount is applied when the cart contains products from 3 or more unique categories.

---

## Validation Strategy

The application validates incoming requests before data is persisted.

Validation includes:

* Required fields
* Numeric price validation
* Positive quantity validation
* Empty payload rejection

Invalid requests return HTTP 400 responses.

---

## Feature X

### Rate Limiting

Implemented using `express-rate-limit`.

Configuration:

```js
windowMs: 15 * 60 * 1000
max: 100
```

Benefits:

* Prevents abuse
* Protects API resources
* Improves reliability

---

## Additional Production Feature

### Cart Expiration (TTL)

Inactive carts automatically expire using MongoDB TTL indexes.

Benefits:

* Removes stale cart data
* Reduces database growth
* Simulates real-world e-commerce behavior

---

## Error Handling

Centralized error middleware is used to provide consistent API responses and simplify debugging.

---

## Assumptions

* Each user has one active cart.
* Product information is provided during item ingestion.
* Checkout calculations are performed on current cart state.
* Cart expiration is handled automatically by MongoDB TTL indexes.

---

## Author

Sanjana Yadav

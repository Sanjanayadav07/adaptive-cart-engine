const express = require("express");

const {
  addOrUpdateItem,
  checkoutSummary,
  removeItem,
  getCart,
} = require("../controllers/cart.controller");

const {
  addItemValidation,
} = require("../validators/cart.validator");

const validate = require(
  "../middlewares/validate.middleware"
);

const router = express.Router();

router.post(
  "/items",
  addItemValidation,
  validate,
  addOrUpdateItem
);

router.get("/:userId", getCart);

router.get(
  "/checkout/:userId",
  checkoutSummary
);

router.delete(
  "/:userId/items/:productId",
  removeItem
);

module.exports = router;
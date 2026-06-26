const { body } = require("express-validator");

exports.addItemValidation = [
  body("userId")
    .notEmpty()
    .withMessage("userId is required"),

  body("productId")
    .notEmpty()
    .withMessage("productId is required"),

  body("name")
    .notEmpty()
    .withMessage("name is required"),

  body("category")
    .notEmpty()
    .withMessage("category is required"),

  body("price")
    .isNumeric()
    .withMessage("Price must be a number"),

  body("quantity")
    .isInt({ min: 1 })
    .withMessage("Quantity must be greater than 0"),
];
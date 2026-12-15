
const { body, param } = require("express-validator");

const validateCreateToken = [
      // Validate business slug from URL params
  param("slug")
    .isString()
    .withMessage("Business slug must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Business slug is required")
    .bail()
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .withMessage("Invalid business slug"),

  // Validate customer name
  body("customerName")
    .exists().withMessage("Customer name is required")
    .bail()
    .isString().withMessage("Customer name must be a string")
    .bail()
    .trim()
    .notEmpty().withMessage("Customer name cannot be empty")
    .bail()
    .isLength({ min: 2, max: 60 })
    .withMessage("Customer name must be between 2 and 60 characters"),

  // Validate customer phone number
  body("customerPhone")
    .exists().withMessage("Customer phone is required")
    .bail()
    .isString().withMessage("Customer phone must be a string")
    .bail()
    .trim()
    .matches(/^[6-9]\d{9}$/)
    .withMessage("Please provide a valid 10-digit Indian mobile number"),
];

module.exports = validateCreateToken;

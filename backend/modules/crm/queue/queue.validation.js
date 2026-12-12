const { body } = require("express-validator");




const validateUpdateQueueStatus = [
  body("status")
    .isString()
    .withMessage("Status must be a string")
    .bail()
    .trim()
    .isIn(["running", "paused", "closed"])
    .withMessage("Invalid queue status")
];

module.exports = {validateUpdateQueueStatus}
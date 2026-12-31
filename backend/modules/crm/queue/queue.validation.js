const { body, query } = require("express-validator");




const validateUpdateQueueStatus = [
  body("status")
    .isString()
    .withMessage("Status must be a string")
    .bail()
    .trim()
    .isIn(["running", "paused", "closed"])
    .withMessage("Invalid queue status")
];
const GetQueuesValidation = [
  query('date')
    .optional()
    .trim()
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Date must be a valid date in YYYY-MM-DD format'),
  query('status')
    .optional()
    .isIn(['running', 'paused', 'closed'])
]

const GetQueueStatsValidation = [
  query('date')
    .optional()
    .trim()
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Date must be a valid date in YYYY-MM-DD format')
]

module.exports = {
  validateUpdateQueueStatus,
  GetQueuesValidation,
  GetQueueStatsValidation
}
const { query } = require('express-validator')

const GetTokensValidation = [
  query('date')
    .optional()
    .trim()
    .isDate({ format: 'YYYY-MM-DD', strictMode: true })
    .withMessage('Date must be a valid date in YYYY-MM-DD format'),
  query('page')
    .optional()
    .isInt({ min: 1 })
    .toInt(),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .toInt(),
  query('status')
    .optional()
    .isIn(['waiting', 'serving', 'completed', 'skipped', 'cancelled'])
]

module.exports = { GetTokensValidation }
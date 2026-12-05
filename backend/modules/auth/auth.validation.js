const { body } = require('express-validator');


const RegisterUserValidation = [
    body('username').notEmpty().withMessage('Username is required').isLength({ min: 6, max: 50 }).withMessage('Username must be between 6 and 50 characters long').trim().toLowerCase(),
    body('email').notEmpty().withMessage("Email is Required").isEmail().withMessage('Please provide a valid email address').normalizeEmail().trim().toLowerCase(),
    body('password').notEmpty().withMessage("Password is Required").isLength({ min: 6 }).withMessage('Password must be at least 6 characters long').isString().withMessage('Password must be a string'),
]
const LoginUserValidation = [
    body('email').notEmpty().withMessage("Email is Required").isEmail().withMessage('Please provide a valid email address').normalizeEmail().trim().toLowerCase(),
    body('password').notEmpty().withMessage("Password is Required").isLength({ min: 6 }).withMessage('Password must be at least 6 characters long').isString().withMessage('Password must be a string'),
]



module.exports = {
    RegisterUserValidation,
    LoginUserValidation,
}
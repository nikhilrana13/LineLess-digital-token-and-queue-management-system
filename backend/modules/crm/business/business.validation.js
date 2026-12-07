
const { body } = require('express-validator');

const validateBusiness = [

    // Business Name
    body('businessName')
        .trim()
        .notEmpty().withMessage('Business name is required')
        .isLength({ min: 6, max: 60 })
        .withMessage('Business name must be between 6 and 60 characters'),

    // Description
    body('description')
        .trim()
        .notEmpty().withMessage('Description is required')
        .isLength({ min: 20, max: 200 })
        .withMessage('Description must be between 20 and 200 characters'),

    // Category
    body('category')
        .trim()
        .notEmpty().withMessage('Category is required')
        .isIn([
            'clinic',
            'salon',
            'consultant',
            'legal',
            'repair_service',
            'automotive',
            'diagnostic_center',
            'veterinary',
            'wellness',
            'education',
            'government_service',
            'other'
        ])
        .withMessage('Invalid business category'),

    // Address
    body('address').isObject({ strict: true }).withMessage('Address must be an object'),

    body('address.street')
        .trim()
        .notEmpty().withMessage('Street is required'),

    body('address.landmark')
        .optional({ values: 'falsy' })
        .trim(),

    body('address.city')
        .trim()
        .notEmpty().withMessage('City is required'),

    body('address.state')
        .trim()
        .notEmpty().withMessage('State is required'),

    body('address.pincode')
        .trim()
        .notEmpty().withMessage('Pincode is required')
        .matches(/^[1-9][0-9]{5}$/)
        .withMessage('Enter a valid 6-digit Indian pincode'),

    body('address.country')
        .optional()
        .trim()
        .notEmpty().withMessage('Country cannot be empty'),

    // Contact Details
    body('contactDetails').isObject({ strict: true })
        .withMessage('Contact details must be an object'),

    body('contactDetails.phoneNumber')
        .trim()
        .notEmpty().withMessage('Phone number is required')
        .matches(/^[6-9]\d{9}$/)
        .withMessage('Enter a valid Indian mobile number'),

    body('contactDetails.email')
        .trim()
        .notEmpty().withMessage('Business email is required')
        .isEmail().withMessage('Enter a valid email address'),

    body('contactDetails.website')
        .optional({ values: 'falsy' })
        .trim()
        .isURL({ require_protocol: true })
        .withMessage('Enter a valid website URL'),

    // Social Media Links
    body('socialMediaLinks').optional().isObject({ strict: true })
        .withMessage('Social media links must be an object'),

    body('socialMediaLinks.facebook')
        .optional({ values: 'falsy' })
        .trim()
        .isURL({ require_protocol: true })
        .withMessage('Invalid Facebook URL'),

    body('socialMediaLinks.instagram')
        .optional({ values: 'falsy' })
        .trim()
        .isURL({ require_protocol: true })
        .withMessage('Invalid Instagram URL'),

    body('socialMediaLinks.twitter')
        .optional({ values: 'falsy' })
        .trim()
        .isURL({ require_protocol: true })
        .withMessage('Invalid Twitter URL'),

    // Timezone
    body('timezone')
        .optional()
        .trim()
        .notEmpty().withMessage('Timezone cannot be empty')
        .bail()
        .custom((value) => {
            try {
                new Intl.DateTimeFormat('en-US', { timeZone: value })
                return true
            } catch (error) {
                if (error instanceof RangeError) {
                    return false
                }
                throw error
            }
        })
        .withMessage('Timezone must be a valid IANA timezone'),

    // Business Timings
    body('openingTime')
        .trim()
        .notEmpty().withMessage('Opening time is required')
        .matches(/^([01]\d|2[0-3]):[0-5]\d$/)
        .withMessage('Opening time must be in HH:mm format'),

    body('closingTime')
        .trim()
        .notEmpty().withMessage('Closing time is required')
        .matches(/^([01]\d|2[0-3]):[0-5]\d$/)
        .withMessage('Closing time must be in HH:mm format'),

    // Average Service Time
    body('averageServiceTime')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Average service time must be at least 1 minute')
        .toInt(),

    // Maximum Daily Tokens
    body('maxDailyTokens')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Maximum daily tokens must be at least 1')
        .toInt(),

    // Booking Enabled
    body('bookingEnabled')
        .optional()
        .isBoolean()
        .withMessage('Booking enabled must be a boolean')
        .toBoolean(),

];

module.exports = { validateBusiness };

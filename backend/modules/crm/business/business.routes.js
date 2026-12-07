const express = require('express')
const IsAuthenticated = require('../../../middlewares/auth.middleware')
const { CreateBusinessProfile } = require('./business.controller')
const { validateBusiness } = require('./business.validation')

const router = express.Router()

router.post('/onboarding', IsAuthenticated, validateBusiness, CreateBusinessProfile)

module.exports = router
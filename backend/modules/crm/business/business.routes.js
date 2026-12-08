const express = require('express')
const IsAuthenticated = require('../../../middlewares/auth.middleware')
const { CreateBusinessProfile, UpdateBusinessProfile, UpdateBusinessSettings } = require('./business.controller')
const { validateBusiness, validateUpdateBusiness, validateUpdateBusinessSettings } = require('./business.validation')

const router = express.Router()

router.post('/onboarding', IsAuthenticated, validateBusiness, CreateBusinessProfile)
router.patch('/update-profile', IsAuthenticated, validateUpdateBusiness, UpdateBusinessProfile)
router.patch("/settings",IsAuthenticated,validateUpdateBusinessSettings,UpdateBusinessSettings)

module.exports = router
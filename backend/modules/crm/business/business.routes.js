const express = require('express')
const IsAuthenticated = require('../../../middlewares/auth.middleware')
const { CreateBusinessProfile, UpdateBusinessProfile, UpdateBusinessSettings, GetBusinessProfile } = require('./business.controller')
const { validateBusiness, validateUpdateBusiness, validateUpdateBusinessSettings } = require('./business.validation')

const router = express.Router()

router.post('/onboarding', IsAuthenticated, validateBusiness, CreateBusinessProfile)
router.patch('/update-profile', IsAuthenticated, validateUpdateBusiness, UpdateBusinessProfile)
router.patch("/settings",IsAuthenticated,validateUpdateBusinessSettings,UpdateBusinessSettings)
router.get("/details",IsAuthenticated,GetBusinessProfile)

module.exports = router
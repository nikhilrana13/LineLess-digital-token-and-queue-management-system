const express = require('express')
const IsAuthenticated = require('../../../middlewares/auth.middleware')
const { StartQueue } = require('./queue.controller')

const router = express.Router()

router.post('/start', IsAuthenticated, StartQueue)

module.exports = router

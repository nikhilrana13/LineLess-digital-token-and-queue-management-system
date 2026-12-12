const express = require('express')
const IsAuthenticated = require('../../../middlewares/auth.middleware')
const { StartQueue, GetCurrentQueue, UpdateQueueStatus } = require('./queue.controller')
const { validateUpdateQueueStatus } = require('./queue.validation')

const router = express.Router()

router.post('/start', IsAuthenticated, StartQueue)
router.get('/current',IsAuthenticated,GetCurrentQueue)
router.patch("/status-update",IsAuthenticated,validateUpdateQueueStatus,UpdateQueueStatus)
module.exports = router

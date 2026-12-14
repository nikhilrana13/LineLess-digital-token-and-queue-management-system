const express = require('express')
const IsAuthenticated = require('../../../middlewares/auth.middleware')
const { StartQueue, GetCurrentQueue, UpdateQueueStatus, GetQueueStats, CallNextToken } = require('./queue.controller')
const { validateUpdateQueueStatus } = require('./queue.validation')

const router = express.Router()

router.post('/start', IsAuthenticated, StartQueue)
router.get('/current',IsAuthenticated,GetCurrentQueue)
router.patch("/status-update",IsAuthenticated,validateUpdateQueueStatus,UpdateQueueStatus)
router.get("/stats",IsAuthenticated,GetQueueStats)
router.post('/call-next', IsAuthenticated, CallNextToken)
module.exports = router

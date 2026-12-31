const express = require('express')
const IsAuthenticated = require('../../../middlewares/auth.middleware')
const { StartQueue, GetCurrentQueue, UpdateQueueStatus, GetQueueStats, CallNextToken, GetAllQueue } = require('./queue.controller')
const {
  validateUpdateQueueStatus,
  GetQueuesValidation,
  GetQueueStatsValidation
} = require('./queue.validation')

const router = express.Router()

router.post('/start', IsAuthenticated, StartQueue)
router.get('/current',IsAuthenticated,GetCurrentQueue)
router.patch("/status-update",IsAuthenticated,validateUpdateQueueStatus,UpdateQueueStatus)
router.get("/stats",IsAuthenticated,GetQueueStatsValidation,GetQueueStats)
router.post('/call-next', IsAuthenticated, CallNextToken)
router.get("/all",IsAuthenticated,GetQueuesValidation,GetAllQueue)
module.exports = router

const mongoose = require('mongoose')
const { validationResult } = require('express-validator')
const Business = require('../business/business.model')
const User = require('../../../models/user.model')
const Queue = require('./queue.model')
const Response = require('../../../utils/responseHandler')
const { getQueueDateForTimezone } = require('./queue.utils')
const Token = require('../../token/crm/token.model')
const { getIo } = require('../../../config/socket.js')

// start Queue
const StartQueue = async (req, res) => {
  try {
    const ownerId = req.user && req.user.id
    if (!mongoose.isValidObjectId(ownerId)) {
      return Response(res, 401, 'Unauthorized: Invalid user identity')
    }
    // check owner exists or not
    const owner = await User.findById(ownerId).select('_id isActive')
    if (!owner) {
      return Response(res, 401, 'Unauthorized: User no longer exists')
    }
    if (!owner.isActive) {
      return Response(res, 403, 'Your account is inactive')
    }
    // check business exists or not
    const business = await Business.findOne({
      ownerId: owner._id
    }).select('_id businessActive timezone maxDailyTokens')
    if (!business) {
      return Response(res, 404, 'Business not found')
    }
    if (!business.businessActive) {
      return Response(res, 403, 'Business is not Active')
    }
    // create queue
    const queue = await Queue.create({
      businessId: business._id,
      queueDate: getQueueDateForTimezone(business.timezone),
      totalTokens: business.maxDailyTokens,
      status: 'running'
    })
    return Response(res, 201, 'Queue Started Successfully', { queue })
  } catch (error) {
    if (error && error.code === 11000) {
      return Response(res, 409, "Today's queue already exists")
    }
    console.error('Failed to Start Queue', error)
    return Response(res, 500, 'Internal server error')
  }
}
// get current queue
const GetCurrentQueue = async (req, res) => {
  try {
    const ownerId = req.user && req.user.id
    if (!mongoose.isValidObjectId(ownerId)) {
      return Response(res, 401, 'Unauthorized: Invalid user identity')
    }
    // check owner exists or not
    const owner = await User.findById(ownerId).select('_id isActive')
    if (!owner) {
      return Response(res, 401, 'Unauthorized: User no longer exists')
    }
    if (!owner.isActive) {
      return Response(res, 403, 'Your account is inactive')
    }
    // check business exists or not
    const business = await Business.findOne({
      ownerId: owner._id
    }).select('_id businessActive timezone maxDailyTokens')
    if (!business) {
      return Response(res, 404, 'Business not found')
    }
    // find todaydate
    const todayDate = getQueueDateForTimezone(business.timezone)

    const queue = await Queue.findOne({
      businessId: business._id,
      queueDate: todayDate
    })
    if (!queue) {
      return Response(res, 200, 'No Queue found Today')
    }
    return Response(res, 200, 'Queue found', { queue: queue })
  } catch (error) {
    console.error('Failed to get current queue', error)
    return Response(res, 500, 'Internal server error')
  }
}
// update today queue status
const UpdateQueueStatus = async (req, res) => {
  try {
    // Validate request
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return Response(res, 400, 'Validation Error', errors.array())
    }
    const ownerId = req.user && req.user.id
    const { status } = req.body
    // Validate owner ID
    if (!mongoose.isValidObjectId(ownerId)) {
      return Response(res, 401, 'Unauthorized: Invalid user identity')
    }
    // Check owner
    const owner = await User.findById(ownerId).select('_id isActive')

    if (!owner) {
      return Response(res, 401, 'Unauthorized: User no longer exists')
    }
    if (!owner.isActive) {
      return Response(res, 403, 'Your account is inactive')
    }
    // Find business
    const business = await Business.findOne({
      ownerId: owner._id
    }).select('_id businessActive timezone')

    if (!business) {
      return Response(res, 404, 'Business not found')
    }
    // Get today's queue date
    const todayDate = getQueueDateForTimezone(business.timezone)
    // Find today's queue
    const queue = await Queue.findOne({
      businessId: business._id,
      queueDate: todayDate
    })
    if (!queue) {
      return Response(res, 404, "Today's queue not found")
    }
    // Check current status
    const currentStatus = queue.status
    // Same status requested
    if (currentStatus === status) {
      return Response(res, 200, 'Queue is already in this status', {
        queue
      })
    }
    // Allowed status transitions
    const allowedTransitions = {
      running: ['paused', 'closed'],
      paused: ['running', 'closed'],
      closed: []
    }

    if (!allowedTransitions[currentStatus]?.includes(status)) {
      return Response(
        res,
        409,
        `Cannot change queue status from ${currentStatus} to ${status}`
      )
    }
    // Prevent resuming an inactive business
    if (status === 'running' && !business.businessActive) {
      return Response(res, 403, 'Business is not active')
    }
    // Prepare update
    const updateData = {
      status
    }
    if (status === 'closed') {
      updateData.closedAt = new Date()
    }
    // Atomic status update
    const updatedQueue = await Queue.findOneAndUpdate(
      {
        _id: queue._id,
        status: currentStatus
      },
      {
        $set: updateData
      },
      {
        new: true,
        runValidators: true
      }
    )
    // Handle concurrent status changes
    if (!updatedQueue) {
      const latestQueue = await Queue.findById(queue._id)

      if (latestQueue && latestQueue.status === status) {
        return Response(res, 200, 'Queue status already updated', {
          queue: latestQueue
        })
      }
      return Response(
        res,
        409,
        'Queue status was changed by another request. Please refresh.'
      )
    }
    // Emit socket event after successful update
    try {
      const io = getIo()
      // Owner CRM event
      io.to(`user-${ownerId}`).emit(
        status === 'closed' ? 'queue:closed' : 'queue:paused',
        status === 'closed'
          ? {
              queueStatus: updatedQueue.status,
              updatedAt: updatedQueue.updatedAt
            }
          : {
              isPaused: status === 'paused',
              updatedAt: updatedQueue.updatedAt
            }
      )
      // Public Queue event
      if (status === 'closed') {
        io.to(`queue-${queue._id}`).emit('public:queue-closed', {
          queueStatus: updatedQueue.status,
          updatedAt: updatedQueue.updatedAt
        })
      } else {
        io.to(`queue-${queue._id}`).emit('public:queue-paused', {
          isPaused: status === 'paused',
          queueStatus: updatedQueue.status,
          updatedAt: updatedQueue.updatedAt
        })
      }
    } catch (socketError) {
      console.error('Socket emission failed:', socketError)
    }
    return Response(res, 200, 'Queue status updated successfully', {
      queue: updatedQueue
    })
  } catch (error) {
    console.error('Failed to Update Queue Status', error)
    return Response(res, 500, 'Internal server error')
  }
}
// get queue stats
const GetQueueStats = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return Response(res, 400, 'Validation Error', errors.array())
    }
    const ownerId = req.user && req.user.id
    if (!mongoose.isValidObjectId(ownerId)) {
      return Response(res, 401, 'Unauthorized: Invalid user identity')
    }
    // check owner exists or not
    const owner = await User.findById(ownerId).select('_id isActive')
    if (!owner) {
      return Response(res, 401, 'Unauthorized: User no longer exists')
    }
    if (!owner.isActive) {
      return Response(res, 403, 'Your account is inactive')
    }
    // check business exists or not
    const business = await Business.findOne({
      ownerId: owner._id
    }).select('_id timezone')
    if (!business) {
      return Response(res, 404, 'Business not found')
    }
    const todayDate = getQueueDateForTimezone(business.timezone)
    const selectedDate = req.query.date || todayDate
    const queue = await Queue.findOne({
      businessId: business._id,
      queueDate: selectedDate
    })
    if (!queue) {
      return Response(res, 404, 'Queue not found')
    }
    // Use aggregation to fetch queue stats in a single query.
    const queueData = await Token.aggregate([
      {
        $match: {
          queueId: queue._id
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          waiting: {
            $sum: { $cond: [{ $eq: ['$status', 'waiting'] }, 1, 0] }
          },
          serving: {
            $sum: { $cond: [{ $eq: ['$status', 'serving'] }, 1, 0] }
          },
          completed: {
            $sum: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] }
          },
          skipped: {
            $sum: { $cond: [{ $eq: ['$status', 'skipped'] }, 1, 0] }
          },
          cancelled: {
            $sum: { $cond: [{ $eq: ['$status', 'cancelled'] }, 1, 0] }
          },
          currentTokenNumber: {
            $max: {
              $cond: [
                { $eq: ['$_id', queue.currentTokenId] },
                '$tokenNumber',
                null
              ]
            }
          }
        }
      },
      {
        $project: {
          _id: 0,
          total: 1,
          waiting: 1,
          serving: 1,
          completed: 1,
          skipped: 1,
          cancelled: 1,
          currentTokenNumber: 1
        }
      }
    ])
    const stats = queueData[0] || {
      total: 0,
      waiting: 0,
      serving: 0,
      completed: 0,
      skipped: 0,
      cancelled: 0,
      currentTokenNumber: null
    }
    stats.remainingTokens = Math.max(0, queue.totalTokens - stats.total)
    return Response(res, 200, 'Queue Stats', { stats: stats })
  } catch (error) {
    console.error('Failed to Get Queue Stats', error)
    return Response(res, 500, 'Internal server error')
  }
}
// Get all queue based on date
const GetAllQueue = async (req, res) => {
  try {
    // validation
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return Response(res, 400, 'Validation Error', errors.array())
    }
    const { date, status } = req.query

    const ownerId = req.user && req.user.id
    if (!mongoose.isValidObjectId(ownerId)) {
      return Response(res, 401, 'Unauthorized: Invalid user identity')
    }
    // check owner exists or not
    const owner = await User.findById(ownerId).select('_id isActive')
    if (!owner) {
      return Response(res, 401, 'Unauthorized: User no longer exists')
    }
    if (!owner.isActive) {
      return Response(res, 403, 'Your account is inactive')
    }
    // check business exists or not
    const business = await Business.findOne({
      ownerId: owner._id
    }).select('_id timezone')
    if (!business) {
      return Response(res, 404, 'Business not found')
    }
    // Get today's queue date
    const todayDate = getQueueDateForTimezone(business.timezone)
    let selectedDate = date || todayDate

    const filters = {
      businessId: business._id,
      queueDate: selectedDate
    }
    // status
    if (status) {
      filters.status = status
    }
    const queue = await Queue.findOne(filters).lean()
    if (!queue) {
      return Response(res, 404, 'Queue not found')
    }

    return Response(res, 200, 'Queues found', {
      queue
    })
  } catch (error) {
    console.error('Failed to Get Queue', error)
    return Response(res, 500, 'Internal server error')
  }
}
// call next token
const CallNextToken = async (req, res) => {
  try {
    const ownerId = req.user && req.user.id
    if (!mongoose.isValidObjectId(ownerId)) {
      return Response(res, 401, 'Unauthorized: Invalid user identity')
    }
    // check owner exists or not
    const owner = await User.findById(ownerId).select('_id isActive')
    if (!owner) {
      return Response(res, 401, 'Unauthorized: User no longer exists')
    }
    if (!owner.isActive) {
      return Response(res, 403, 'Your account is inactive')
    }
    // check business exists or not
    const business = await Business.findOne({
      ownerId: owner._id
    }).select('_id ownerId timezone')
    if (!business) {
      return Response(res, 404, 'Business not found')
    }
    // Get today's queue date
    const todayDate = getQueueDateForTimezone(business.timezone)
    // Find today's queue
    const queue = await Queue.findOne({
      businessId: business._id,
      queueDate: todayDate,
      status: 'running'
    })
    if (!queue) {
      return Response(res, 404, "Today's queue not found")
    }
    // Start MongoDB transaction to ensure all database operations succeed together or rollback completely
    const session = await mongoose.startSession()
    let nextToken = null
    let completedToken = null
    try {
      // Execute queue operations in transaction
      await session.withTransaction(async () => {
        nextToken = null
        completedToken = null
        // Verify queue is still running
        const activeQueue = await Queue.findOne({
          _id: queue._id,
          status: 'running'
        }).session(session)
        // Stop transaction if queue is inactive
        if (!activeQueue) {
          const error = new Error('Queue is no longer running')
          error.code = 'QUEUE_NOT_RUNNING'
          throw error
        }
        // Get current timestamp
        const now = new Date()
        // Find currently serving token
        const currentToken = await Token.findOne({
          queueId: queue._id,
          status: 'serving'
        })
          .session(session)
          .select('-trackingTokenHash')
        // Complete previous serving token
        if (currentToken) {
          currentToken.status = 'completed'
          currentToken.completedAt = now
          await currentToken.save({ session })
          completedToken = currentToken
        }
        // Find next waiting token in sequence
        nextToken = await Token.findOne({
          queueId: queue._id,
          status: 'waiting'
        })
          .sort({ tokenNumber: 1 })
          .select('-trackingTokenHash')
          .session(session)
        // Mark next token as serving
        if (nextToken) {
          nextToken.status = 'serving'
          nextToken.servingAt = now
          await nextToken.save({ session })
        }
        // Update current token and queue version atomically
        const queueUpdate = await Queue.updateOne(
          {
            _id: queue._id,
            status: 'running',
            currentTokenId: activeQueue.currentTokenId
          },
          {
            $set: {
              currentTokenId: nextToken?._id || null
            },
            $inc: {
              callVersion: 1
            }
          },
          { session }
        )
        // Validate queue update
        if (queueUpdate.matchedCount !== 1) {
          const error = new Error('Queue is no longer running')
          error.code = 'QUEUE_NOT_RUNNING'
          throw error
        }
      })
      // Emit event after successful transaction commit
      try {
        const io = getIo()
        const room = `user-${business.ownerId}`

        // Previous token completed
        if (completedToken) {
          const payload = {
            tokenNumber: completedToken.tokenNumber,
            status: 'completed',
            updatedAt: completedToken.updatedAt
          }
          io.to(room).emit('token:status-changed', payload)

          // Notify previous token's customer
          io.to(`token-${completedToken._id}`).emit(
            'public:token-updated',
            payload
          )
        }

        // Next token called
        if (nextToken) {
          const payload = {
            tokenNumber: nextToken.tokenNumber,
            status: 'serving',
            servingAt: nextToken.servingAt,
            updatedAt: nextToken.updatedAt
          }
          io.to(room).emit('token:called', {
            tokenNumber: nextToken.tokenNumber,
            calledAt: nextToken.servingAt
          })
          io.to(room).emit('token:status-changed', payload)
          // Notify next token's customer
          io.to(`token-${nextToken._id}`).emit('public:token-updated', payload)
        }
        // Public queue update
        const [nextWaitingToken, waitingCount, updatedQueue] =
          await Promise.all([
  
            // Next waiting token
            Token.findOne({
              queueId: queue._id,
              status: 'waiting'
            })
              .sort({ tokenNumber: 1 })
              .select('tokenNumber')
              .lean(),

            // Total waiting tokens
            Token.countDocuments({
              queueId: queue._id,
              status: 'waiting'
            }),

            // Latest queue data
            Queue.findById(queue._id)
              .select('currentTokenId totalTokens issuedTokens status')
              .lean()
          ])
        if (updatedQueue) {
          io.to(`queue-${queue._id}`).emit('public:queue-updated', {
            currentTokenNumber: nextToken?.tokenNumber || null,
            nextTokenNumber: nextWaitingToken?.tokenNumber || null,
            waitingCount,
            remainingTokens: Math.max(
              0,
              updatedQueue.totalTokens - updatedQueue.issuedTokens
            ),
            queueStatus: updatedQueue.status
          })
        }
      } catch (socketError) {
        console.error('Socket emission failed:', socketError)
      }
      // Send successful token response
      return Response(
        res,
        200,
        nextToken ? 'Next token called successfully' : 'No waiting tokens',
        { token: nextToken }
      )
    } finally {
      // End MongoDB session
      await session.endSession()
    }
  } catch (error) {
    // Handle inactive queue error
    if (error && error.code === 'QUEUE_NOT_RUNNING') {
      return Response(res, 409, 'Queue is no longer running')
    }
    console.error('Failed to Call Next Token', error)
    return Response(res, 500, 'Internal server error')
  }
}

module.exports = {
  StartQueue,
  GetCurrentQueue,
  UpdateQueueStatus,
  GetQueueStats,
  CallNextToken,
  GetAllQueue
}

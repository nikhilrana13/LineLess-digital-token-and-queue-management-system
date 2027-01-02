const mongoose = require('mongoose')
const { validationResult } = require('express-validator')
const Business = require('../../crm/business/business.model')
const Queue = require('../../crm/queue/queue.model')
const { getQueueDateForTimezone } = require('../../crm/queue/queue.utils')
const Token = require('../crm/token.model')
const Response = require('../../../utils/responseHandler')
const crypto = require('crypto')
const {getIo} = require('../../../config/socket')

// Create a token for the customer by checking customer details, finding the business, verifying booking availability, and finding today's queue. Generate a secure tracking token, start a database transaction, check queue capacity, and generate a token number. Save the customer token in the database, send token details to the customer, and close the database session.

const CreateAToken = async (req, res) => {
  try {
    const { slug } = req.params
    const { customerName, customerPhone } = req.body || {}
    // validation
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return Response(res, 400, 'Validation Error', errors.array())
    }
    // check business exists or not
    const business = await Business.findOne({ slug }).select(
      '_id ownerId businessActive bookingEnabled timezone'
    )
    if (!business) {
      return Response(res, 404, 'Business not found')
    }
    if (!business.businessActive) {
      return Response(res, 403, 'Business is not Active')
    }
    if (!business.bookingEnabled) {
      return Response(res, 403, 'Business is not Accepts Booking')
    }
    // check queue exists or not
    // find todaydate
    const todayDate = getQueueDateForTimezone(business.timezone)
    const queue = await Queue.findOne({
      businessId: business._id,
      queueDate: todayDate
    }).select('_id status totalTokens')
    if (!queue) {
      return Response(res, 200, 'No Queue found for Today')
    }
    if (queue.status !== 'running') {
      return Response(res, 403, 'Queue is not accepting tokens')
    }
    // Generate secure tracking token
    const trackingToken = crypto.randomBytes(32).toString('hex')

    // Generate SHA-256 hash
    const trackingTokenHash = crypto
      .createHash('sha256')
      .update(trackingToken.toLowerCase())
      .digest('hex')
    // Start MongoDB transaction to ensure all database operations succeed together or rollback completely
    const session = await mongoose.startSession()
    let tokenNumber = null
    let createdToken = null
    let updatedQueue = null
    try {
      // Execute queue operations in transaction
      await session.withTransaction(async () => {
        // Reset values if transaction callback retries
        tokenNumber = null
        createdToken = null
        updatedQueue = null
        // Check if customer already has a token in this queue
        const existingToken = await Token.findOne({
          queueId: queue._id,
          customerPhone
        }).session(session)

        if (existingToken) {
          const error = new Error('Customer already has a token')
          error.code = 'DUPLICATE_TOKEN'
          throw error
        }
        // Atomically reserve capacity and allocate token number
        updatedQueue = await Queue.findOneAndUpdate(
          {
            _id: queue._id,
            status: 'running',
            $expr: {
              $lt: ['$issuedTokens', '$totalTokens']
            }
          },
          {
            $inc: {
              issuedTokens: 1,
              nextTokenNumber: 1
            }
          },
          {
            new: true,
            session,
            runValidators: true
          }
        )

        if (!updatedQueue) {
          const error = new Error('Queue capacity is full')
          error.code = 'QUEUE_CAPACITY_FULL'
          throw error
        }
        // Allocated token number
        tokenNumber = updatedQueue.nextTokenNumber - 1
        // Create token
        const [token] = await Token.create(
          [
            {
              businessId: business._id,
              queueId: queue._id,
              tokenNumber,
              trackingTokenHash,
              customerName,
              customerPhone,
              source: 'online'
            }
          ],
          { session }
        )
        createdToken = token
      })
      if (!createdToken) {
        throw new Error('TOKEN_CREATION_FAILED')
      }
      // Emit event after successful transaction commit
      try {
        const io = getIo()
        // Owner CRM notification
        io.to(`user-${business.ownerId}`).emit('token:created', {
          tokenNumber,
          source: createdToken.source,
          createdAt: createdToken.createdAt
        })

        // Public queue update
        const [currentToken, nextWaitingToken, waitingCount] =
          await Promise.all([
            // Current serving token
            updatedQueue.currentTokenId
              ? Token.findById(updatedQueue.currentTokenId)
                  .select('tokenNumber')
                  .lean()
              : null,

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
            })
          ])
        io.to(`queue-${queue._id}`).emit('public:queue-updated', {
          currentTokenNumber: currentToken?.tokenNumber || null,
          nextTokenNumber: nextWaitingToken?.tokenNumber || null,
          waitingCount,
          remainingTokens: Math.max(
            0,
            updatedQueue.totalTokens - updatedQueue.issuedTokens
          ),
          queueStatus: updatedQueue.status
        })
      } catch (socketError) {
        console.error('Socket emission failed:', socketError)
      }
      return Response(res, 201, 'Token created successfully', {
        tokenId: createdToken._id,
        tokenNumber,
        customerName: createdToken.customerName,
        trackingToken,
        status: createdToken.status
      })
    } finally {
      // End MongoDB session
      await session.endSession()
    }
  } catch (error) {
    if (error && error.code === 'DUPLICATE_TOKEN') {
      return Response(res, 409, 'You already have a token for today')
    }
    if (
      error &&
      error.code === 11000 &&
      error.keyPattern?.queueId &&
      error.keyPattern?.customerPhone
    ) {
      return Response(res, 409, 'You already have a token for today')
    }
    if (error && error.code === 'QUEUE_CAPACITY_FULL') {
      return Response(res, 409, 'Daily token limit reached')
    }
    console.error('Failed to create token', {
      name: error && error.name,
      code: error && error.code
    })
    return Response(res, 500, 'Internal server error')
  }
}
// Validate the tracking token, hash it, and fetch the customer's token status securely without exposing the original token or internal database IDs.
const TrackingTokenStatus = async (req, res) => {
  try {
    const { trackingToken } = req.params
    if (!trackingToken) {
      return Response(res, 400, 'Tracking Token Id is required')
    }
    if (!/^[a-f0-9]{64}$/i.test(trackingToken)) {
      return Response(res, 400, 'Tracking Token is Invalid')
    }
    // hash tracking token
    const trackingTokenHash = crypto
      .createHash('sha256')
      .update(trackingToken)
      .digest('hex')
    const token = await Token.findOne({ trackingTokenHash }).select(
      'tokenNumber status servingAt createdAt updatedAt'
    )

    if (!token) {
      return Response(res, 404, 'Tracking Token is Invalid')
    }

    return Response(res, 200, 'Token Details found', { token })
  } catch (error) {
    console.error('Failed to fetch tracking token status', error)
    return Response(res, 500, 'Internal server error')
  }
}
// Validate the tracking token, verify its waiting status, and atomically cancel it to prevent duplicate cancellation requests.
const CancelToken = async (req, res) => {
  try {
    const { trackingToken } = req.params
    if (!trackingToken) {
      return Response(res, 400, 'Tracking Token Id is required')
    }
    if (!/^[a-f0-9]{64}$/i.test(trackingToken)) {
      return Response(res, 400, 'Tracking Token is Invalid')
    }
    const trackingTokenHash = crypto
      .createHash('sha256')
      .update(trackingToken)
      .digest('hex')

    const cancelledToken = await Token.findOneAndUpdate(
      { trackingTokenHash, status: 'waiting' },
      {
        $set: {
          status: 'cancelled',
          cancelledAt: new Date()
        }
      },
      { new: true }
    ).select('tokenNumber status cancelledAt queueId businessId')

    if (!cancelledToken) {
      const tokenExists = await Token.exists({ trackingTokenHash })

      if (!tokenExists) {
        return Response(res, 404, 'Tracking Token is Invalid')
      }

      return Response(res, 409, 'Only waiting tokens can be cancelled')
    }
    // Socket.IO events
    try {
      const io = getIo()

      const payload = {
        tokenNumber: cancelledToken.tokenNumber,
        status: 'cancelled',
        updatedAt: cancelledToken.updatedAt
      }

      // Notify Owner CRM
      const business = await Business.findById(
        cancelledToken.businessId
      ).select('ownerId')

      if (business) {
        io.to(`user-${business.ownerId}`).emit('token:status-changed', payload)
      }

      // Notify customer's individual token room
      io.to(`token-${cancelledToken._id}`).emit('public:token-updated', payload)

      // Get updated public queue information
      const queue = await Queue.findById(cancelledToken.queueId).select(
        'currentTokenId totalTokens issuedTokens status'
      )

      if (queue) {
        const [currentToken, nextWaitingToken, waitingCount] =
          await Promise.all([
            queue.currentTokenId
              ? Token.findById(queue.currentTokenId)
                  .select('tokenNumber')
                  .lean()
              : null,

            Token.findOne({
              queueId: queue._id,
              status: 'waiting'
            })
              .sort({ tokenNumber: 1 })
              .select('tokenNumber')
              .lean(),

            Token.countDocuments({
              queueId: queue._id,
              status: 'waiting'
            })
          ])

        io.to(`queue-${queue._id}`).emit('public:queue-updated', {
          currentTokenNumber: currentToken?.tokenNumber || null,
          nextTokenNumber: nextWaitingToken?.tokenNumber || null,
          waitingCount,
          remainingTokens: Math.max(0, queue.totalTokens - queue.issuedTokens),
          queueStatus: queue.status
        })
      }
    } catch (socketError) {
      console.error('Socket emission failed:', socketError)
    }

    return Response(res, 200, 'Token cancelled successfully', {
      token: {
        tokenNumber: cancelledToken.tokenNumber,
        status: cancelledToken.status,
        cancelledAt: cancelledToken.cancelledAt
      }
    })
  } catch (error) {
    console.error('Failed to cancel token', error)
    return Response(res, 500, 'Internal server error')
  }
}

module.exports = { CreateAToken, TrackingTokenStatus, CancelToken }

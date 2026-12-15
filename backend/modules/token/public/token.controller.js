const mongoose = require('mongoose')
const { validationResult } = require('express-validator')
const Business = require('../../crm/business/business.model')
const Queue = require('../../crm/queue/queue.model')
const { getQueueDateForTimezone } = require('../../crm/queue/queue.utils')
const Token = require('../crm/token.model')
const Response = require('../../../utils/responseHandler')
const crypto = require('crypto')

// create token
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
      '_id businessActive bookingEnabled timezone'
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
    // Check queue capacity
    if (queue.totalTokens <= 0) {
      return Response(res, 400, 'Queue capacity is not available')
    }
    // Generate secure tracking token
    const trackingToken = crypto.randomBytes(32).toString('hex')

    // Generate SHA-256 hash
    const trackingTokenHash = crypto
      .createHash('sha256')
      .update(trackingToken)
      .digest('hex')
    // Start MongoDB transaction to ensure all database operations succeed together or rollback completely
    const session = await mongoose.startSession()
    // Reset values if transaction callback retries
    let tokenNumber = null
    let createdToken = null
    try {
      // Execute queue operations in transaction
      await session.withTransaction(async () => {
        // Atomically reserve capacity and allocate token number
        const updatedQueue = await Queue.findOneAndUpdate(
          {
            _id: queue._id,
            status: 'running',
            $expr: {
              $lt: [
                {
                  $ifNull: [
                    '$issuedTokens',
                    {
                      $subtract: [
                        { $ifNull: ['$nextTokenNumber', 1] },
                        1
                      ]
                    }
                  ]
                },
                '$totalTokens'
              ]
            }
          },
          [
            {
              $set: {
                issuedTokens: {
                  $add: [
                    {
                      $ifNull: [
                        '$issuedTokens',
                        {
                          $subtract: [
                            { $ifNull: ['$nextTokenNumber', 1] },
                            1
                          ]
                        }
                      ]
                    },
                    1
                  ]
                },
                nextTokenNumber: {
                  $add: [{ $ifNull: ['$nextTokenNumber', 1] }, 1]
                }
              }
            }
          ],
          {
            new: true,
            session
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

module.exports = {CreateAToken}

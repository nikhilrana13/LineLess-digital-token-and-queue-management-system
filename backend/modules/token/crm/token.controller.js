const mongoose = require('mongoose')
const { validationResult } = require('express-validator')
const User = require('../../../models/user.model')
const Response = require('../../../utils/responseHandler')
const Business = require('../../crm/business/business.model')
const Queue = require('../../crm/queue/queue.model')
const Token = require('./token.model')
const { getQueueDateForTimezone } = require('../../crm/queue/queue.utils')
const { getIo } = require('../../../config/socket')

// Get ALL Tokens details based on date
const GetTokensDetails = async (req, res) => {
  try {
    // validation
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return Response(res, 400, 'Validation Error', errors.array())
    }
    const { date, page = 1, limit = 20, status } = req.query
    const skip = (page - 1) * limit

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
    const selectedDate = date || todayDate
    // Find today's queue
    const queue = await Queue.findOne({
      businessId: business._id,
      queueDate: selectedDate
    })
    if (!queue) {
      return Response(res, 404, 'Queue not found')
    }
    // filters
    let filters = { queueId: queue._id }
    // status
    if (status) {
      filters.status = status
    }
    const [tokens, totalTokens] = await Promise.all([
      Token.find(filters)
        .select(
          'tokenNumber customerName customerPhone status source createdAt servingAt completedAt skippedAt cancelledAt'
        )
        .sort({ tokenNumber: 1 })
        .skip(skip)
        .limit(limit),
      Token.countDocuments(filters)
    ])
    return Response(res, 200, 'Tokens found', {
      tokens: tokens,
      pagination: {
        totalTokens,
        totalPages: Math.ceil(totalTokens / limit),
        currentPage: Number(page),
        limit: Number(limit)
      }
    })
  } catch (error) {
    console.error('Failed to Get Tokens', error)
    return Response(res, 500, 'Internal server error')
  }
}
// skipped token
const SkippedToken = async (req, res) => {
  try {
    const { tokenId } = req.params
    if (!tokenId || !mongoose.isValidObjectId(tokenId)) {
      return Response(res, 400, 'Invalid token id')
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
    // Get today's queue date
    const todayDate = getQueueDateForTimezone(business.timezone)
    // Find today's queue
    const queue = await Queue.findOne({
      businessId: business._id,
      queueDate: todayDate
    }).select('_id')
    if (!queue) {
      return Response(res, 404, "Today's queue not found")
    }
    // find token
    const token = await Token.findOneAndUpdate(
      {
        _id: tokenId,
        businessId: business._id,
        queueId: queue._id,
        status: 'waiting'
      },
      {
        $set: {
          status: 'skipped',
          skippedAt: new Date()
        }
      },
      {
        new: true,
        runValidators: true
      }
    )

    if (!token) {
      const tokenExists = await Token.exists({
        _id: tokenId,
        businessId: business._id,
        queueId: queue._id
      })
      if (tokenExists) {
        return Response(res, 409, 'Only waiting tokens can be skipped')
      }
      return Response(res, 404, 'Token not found')
    }
    // Socket.IO event
    try {
      const io = getIo()
      const payload = {
        tokenNumber: token.tokenNumber,
        status: 'skipped',
        updatedAt: token.updatedAt
      }
      // Notify Owner CRM
      io.to(`user-${owner._id}`).emit('token:status-changed', payload)
      // Notify customer's individual token room
      io.to(`token-${token._id}`).emit('public:token-updated', payload)
      // Get updated public queue information
      const [nextWaitingToken, waitingCount, updatedQueue] = await Promise.all([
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
        }),
        Queue.findById(queue._id)
          .select('totalTokens issuedTokens status')
          .lean()
      ])

      if (updatedQueue) {
        io.to(`queue-${queue._id}`).emit('public:queue-updated', {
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
    return Response(res, 200, 'Token skipped successfully', {
      token
    })
  } catch (error) {
    console.error('Failed to skip token', error)
    return Response(res, 500, 'Internal server error')
  }
}

module.exports = { GetTokensDetails, SkippedToken }

const { default: mongoose } = require('mongoose')
const User = require('../../../models/user.model')
const Response = require('../../../utils/responseHandler')
const Business = require('../business/business.model')
const Queue = require('../queue/queue.model')
const Token = require('../../token/crm/token.model')
const { getQueueDateForTimezone } = require('../queue/queue.utils')

// get dashboard stats
const GetDashboardStats = async (req, res) => {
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
    })
    if (!queue) {
      return Response(res, 200, 'Today Queue Stats', {
        overview: {
          total: 0,
          waiting: 0,
          serving: 0,
          completed: 0,
          skipped: 0,
          cancelled: 0,
          currentTokenNumber: null
        },
        queue: {
          status: 'closed',
          totalTokens: 0,
          issuedTokens: 0,
          remainingTokens: 0,
          currentTokenId: null,
          currentTokenNumber: null
        }
      })
    }
    // Use aggregation to fetch queue stats in a single query.
    const queueData = await Token.aggregate([
      {
        $match: {
          queueId: queue._id,
          businessId: business._id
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
    return Response(res, 200, 'Today Queue Stats', {
      overview: stats,
      queue: {
        status: queue.status,
        totalTokens: queue.totalTokens,
        issuedTokens: queue.issuedTokens,
        remainingTokens: Math.max(0, queue.totalTokens - queue.issuedTokens),
        currentTokenId: queue.currentTokenId,
        currentTokenNumber: stats.currentTokenNumber
      }
    })
  } catch (error) {
    console.error('Failed to Get Dashboard stats', error)
    return Response(res, 500, 'Internal server error')
  }
}
// get recent tokens
const GetRecentTokens = async (req, res) => {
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
    })
    if (!queue) {
      return Response(res, 200, 'No tokens found', {
        tokens: []
      })
    }
    // find recent tokens
    const tokens = await Token.find({
      businessId: business._id,
      queueId: queue._id
    })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('tokenNumber customerName status createdAt')
      .lean()
    if (tokens.length === 0) {
      return Response(res, 200, 'No tokens found', {
        tokens: []
      })
    }
    return Response(res, 200, 'Recent tokens', { tokens: tokens })
  } catch (error) {
    console.error('Failed to Get Recent tokens', error)
    return Response(res, 500, 'Internal server error')
  }
}

module.exports = { GetDashboardStats,GetRecentTokens}

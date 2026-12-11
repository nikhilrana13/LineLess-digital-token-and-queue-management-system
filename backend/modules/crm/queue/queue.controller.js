const mongoose = require('mongoose')
const Business = require('../business/business.model')
const User = require('../../../models/user.model')
const Queue = require('./queue.model')
const Response = require('../../../utils/responseHandler')
const { getQueueDateForTimezone } = require('./queue.utils')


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

module.exports = { StartQueue }

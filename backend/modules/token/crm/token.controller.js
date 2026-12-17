const mongoose = require("mongoose")
const { validationResult } = require('express-validator')
const User = require('../../../models/user.model')
const Response = require('../../../utils/responseHandler')
const Business = require('../../crm/business/business.model')
const Queue = require('../../crm/queue/queue.model')
const Token = require('./token.model')
const { getQueueDateForTimezone } = require("../../crm/queue/queue.utils")

// Get ALL Tokens details based on date
const GetTokensDetails = async (req, res) => {
  try {
    // validation
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return Response(res, 400, 'Validation Error', errors.array())
    }
    const {date,page = 1,limit = 20,status} = req.query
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
      queueDate: selectedDate,
    })
    if (!queue) {
      return Response(res, 404, "Queue not found")
    }
    // filters 
    let filters = {queueId:queue._id}
    // status 
    if(status){
        filters.status = status
    } 
    const [tokens,totalTokens] = await Promise.all([
        Token.find(filters).select('tokenNumber customerName customerPhone status source createdAt servingAt completedAt skippedAt cancelledAt').sort({tokenNumber:1}).skip(skip).limit(limit),
        Token.countDocuments(filters)
    ])
    return Response(res,200,"Tokens found",{
        tokens:tokens,
        pagination:{
            totalTokens,
            totalPages:Math.ceil(totalTokens / limit),
            currentPage:Number(page),
            limit:Number(limit)
        }
    })
  } catch (error) {
    console.error("Failed to Get Tokens",error)
    return Response(res,500,"Internal server error")
  }
}

module.exports  = {GetTokensDetails}
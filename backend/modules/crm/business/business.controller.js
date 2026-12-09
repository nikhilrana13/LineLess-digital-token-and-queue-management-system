const mongoose = require('mongoose')
const { validationResult } = require('express-validator')
const Response = require('../../../utils/responseHandler')
const User = require('../../../models/user.model')
const Business = require('./business.model')
const slugify = require('./business.utils')

// create business profile
const CreateBusinessProfile = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return Response(res, 400, 'Validation Error', errors.array())
    }

    const ownerId = req.user && req.user.id
    if (!mongoose.isValidObjectId(ownerId)) {
      return Response(res, 401, 'Unauthorized: Invalid user identity')
    }
    const owner = await User.findById(ownerId).select('_id isActive')
    if (!owner) {
      return Response(res, 401, 'Unauthorized: User no longer exists')
    }
    if (!owner.isActive) {
      return Response(res, 403, 'Your account is inactive')
    }

    const businessExists = await Business.exists({ ownerId: owner._id })
    if (businessExists) {
      return Response(res, 409, 'Business Profile Already exists')
    }

    const {
      businessName,
      description,
      category,
      address,
      contactDetails,
      socialMediaLinks,
      timezone,
      openingTime,
      closingTime,
      averageServiceTime,
      maxDailyTokens,
      bookingEnabled
    } = req.body

    let slug = slugify(businessName)
    if (!slug) {
      slug = `business-${owner._id}`
    }

    const business = await Business.create({
      ownerId: owner._id,
      businessName,
      description,
      category,
      slug,
      address,
      contactDetails,
      socialMediaLinks,
      timezone,
      openingTime,
      closingTime,
      averageServiceTime,
      maxDailyTokens,
      bookingEnabled
    })
    business.businessActive = true 
    await business.save()
    return Response(res, 201, 'Business Profile Created Successfully', {
      business
    })
  } catch (error) {
    if (error && error.code === 11000) {
      const duplicateFields = error.keyPattern || error.keyValue || {}
      if (duplicateFields.ownerId) {
        return Response(res, 409, 'Business Profile Already exists')
      }
      if (duplicateFields.slug) {
        return Response(res, 409, 'Business slug already exists')
      }
    }

    if (error && error.name === 'ValidationError') {
      return Response(
        res,
        400,
        'Invalid business profile data',
        Object.values(error.errors).map(({ path, message }) => ({
          path,
          message
        }))
      )
    }

    console.error('Failed to Create Business Profile', error)
    return Response(res, 500, 'Internal server error')
  }
}
// update business profile
const UpdateBusinessProfile = async (req, res) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return Response(res, 400, 'Validation Error', errors.array())
    }
    const ownerId = req.user && req.user.id
    if (!mongoose.isValidObjectId(ownerId)) {
      return Response(res, 401, 'Unauthorized: Invalid user identity')
    }
    const owner = await User.findById(ownerId).select('_id isActive')
    if (!owner) {
      return Response(res, 401, 'Unauthorized: User no longer exists')
    }
    if (!owner.isActive) {
      return Response(res, 403, 'Your account is inactive')
    }

    const fields = [
      'businessName',
      'description',
      'category',
      'address',
      'contactDetails',
      'socialMediaLinks',
      'timezone',
      'openingTime',
      'closingTime',
    ]
    const updateData = {}
    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field]
      }
    })
    if (Object.keys(updateData).length === 0) {
      return Response(res, 400, 'No business profile fields provided')
    }

    const business = await Business.findOneAndUpdate(
      { ownerId: owner._id },
      { $set: updateData },
      { new: true, runValidators: true }
    )
    if (!business) {
      return Response(res, 404, 'Business Profile Not Found')
    }

    return Response(res, 200, 'Business Profile Updated Successfully', {
      business
    })
  } catch (error) {
    if (error && error.name === 'ValidationError') {
      return Response(
        res,
        400,
        'Invalid business profile data',
        Object.values(error.errors).map(({ path, message }) => ({ path, message }))
      )
    }
    console.error('Failed to Update Business Profile', error)
    return Response(res, 500, 'Internal server error')
  }
}
// update business settings 
const UpdateBusinessSettings = async(req,res)=>{
  try{
     const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return Response(res, 400, 'Validation Error', errors.array())
    }
    const ownerId = req.user && req.user.id
    if (!mongoose.isValidObjectId(ownerId)) {
      return Response(res, 401, 'Unauthorized: Invalid user identity')
    }
    const owner = await User.findById(ownerId).select('_id isActive')
    if (!owner) {
      return Response(res, 401, 'Unauthorized: User no longer exists')
    }
    if (!owner.isActive) {
      return Response(res, 403, 'Your account is inactive')
    }

    const fields = [
      'averageServiceTime',
      'maxDailyTokens',
      'bookingEnabled',
      'businessActive'
    ]
    const updateData = {}
    fields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field]
      }
    })
    if (Object.keys(updateData).length === 0) {
      return Response(res, 400, 'No business settings update fields provided')
    }

    const business = await Business.findOneAndUpdate(
      { ownerId: owner._id },
      { $set: updateData },
      { new: true, runValidators: true }
    )
    if (!business) {
      return Response(res, 404, 'Business Profile Not Found')
    }

    return Response(res, 200, 'Business Settings Updated Successfully', {
      business
    })
  }catch(error){
     if (error && error.name === 'ValidationError') {
      return Response(
        res,
        400,
        'Invalid business profile data',
        Object.values(error.errors).map(({ path, message }) => ({ path, message }))
      )
    }
    console.error('Failed to Update Business Profile', error)
    return Response(res, 500, 'Internal server error')
  }
}
// get business profile
const GetBusinessProfile = async(req,res)=>{
  try{
    const ownerId = req.user && req.user.id
    if (!mongoose.isValidObjectId(ownerId)) {
      return Response(res, 401, 'Unauthorized: Invalid user identity')
    }
    const owner = await User.findById(ownerId).select('_id isActive')
    if (!owner) {
      return Response(res, 401, 'Unauthorized: User no longer exists')
    }
    if (!owner.isActive) {
      return Response(res, 403, 'Your account is inactive')
    }
    // find business 
    const business = await Business.findOne({
      ownerId:owner._id
    })
    if(!business){
      return Response(res,404,"Business Details not found")
    }
    return Response(res,200,"Business Details",{business})
  }catch(error){
     console.error('Failed to Fetc Business Details', error)
    return Response(res, 500, 'Internal server error')
  }
}
module.exports = { CreateBusinessProfile, UpdateBusinessProfile,UpdateBusinessSettings,GetBusinessProfile}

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

module.exports = { CreateBusinessProfile }

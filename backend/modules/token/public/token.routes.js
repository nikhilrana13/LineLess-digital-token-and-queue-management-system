const express = require("express")
const validateCreateToken = require("./token.validation")
const { CreateAToken, TrackingTokenStatus, CancelToken } = require("./token.controller")
const router = express.Router()



// routes 
router.post("/book/:slug",validateCreateToken,CreateAToken)
router.get("/track/:trackingToken", TrackingTokenStatus)
router.patch("/cancel/:trackingToken", CancelToken)



module.exports = router
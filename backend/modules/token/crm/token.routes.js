const express = require("express")
const { GetTokensValidation } = require("./token.validation")
const { GetTokensDetails, SkippedToken } = require("./token.controller")
const IsAuthenticated = require("../../../middlewares/auth.middleware")
const router = express.Router()



// routes 
router.get("/history",IsAuthenticated,GetTokensValidation,GetTokensDetails)
router.patch("/:tokenId/skip", IsAuthenticated, SkippedToken)





module.exports = router
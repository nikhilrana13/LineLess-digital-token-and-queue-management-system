const express = require("express")
const { GetTokensValidation } = require("./token.validation")
const { GetTokensDetails } = require("./token.controller")
const IsAuthenticated = require("../../../middlewares/auth.middleware")
const router = express.Router()



// routes 
router.get("/history",IsAuthenticated,GetTokensValidation,GetTokensDetails)




module.exports = router
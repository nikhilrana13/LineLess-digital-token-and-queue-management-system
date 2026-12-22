const express = require("express")
const { GetDashboardStats, GetRecentTokens } = require("./dashboard.controller")
const IsAuthenticated = require("../../../middlewares/auth.middleware")
const router = express.Router()


// routes 
router.get("/stats",IsAuthenticated,GetDashboardStats)
router.get("/recent-tokens",IsAuthenticated,GetRecentTokens)
module.exports = router
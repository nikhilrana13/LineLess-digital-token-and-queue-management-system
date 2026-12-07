const Response = require("../utils/responseHandler");
const jwt = require("jsonwebtoken")

const IsAuthenticated = async (req, res, next) => {
  const authHeader = req.headers.authorization
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return Response(res, 401, "Unauthorized: No token provided")
  }

  try {
    const token = authHeader.slice("Bearer ".length).trim()
    if (!token) {
      return Response(res, 401, "Unauthorized: No token provided")
    }

    req.user = jwt.verify(token, process.env.JWT_SECRET)
    return next()
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError" || error.name === "NotBeforeError") {
      return Response(res, 401, "Unauthorized: Invalid or expired token")
    }
    console.error("Error in auth middleware", error)
    return Response(res, 500, "Internal server error")
  }
}

module.exports = IsAuthenticated
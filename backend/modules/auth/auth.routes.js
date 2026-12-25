const express = require("express");
const router = express.Router();
const { RegisterUserValidation, LoginUserValidation } = require("./auth.validation");
const { Register, Login, Logout } = require("./auth.controller");


// routes 
router.post("/register",RegisterUserValidation,Register)
router.post("/login",LoginUserValidation,Login)
router.get("/logout",Logout)


module.exports = router



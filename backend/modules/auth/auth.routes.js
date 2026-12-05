const express = require("express");
const router = express.Router();
const { RegisterUserValidation, LoginUserValidation } = require("./auth.validation");
const { Register, Login } = require("./auth.controller");


// routes 
router.post("/register",RegisterUserValidation,Register)
router.post("/login",LoginUserValidation,Login)


module.exports = router



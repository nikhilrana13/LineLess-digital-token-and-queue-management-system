const User = require("../../models/user.model");
const Response = require("../../utils/responseHandler");
const { validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const UserMapper = require("../../mappers/usermapper");

// register user
const Register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    // validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return Response(res, 400, "Validation Error", errors.array());
    }
    // check if user already exists
    let user = await User.findOne({ email });
    if (user) {
      return Response(res, 400, "Email already Registered");
    }
    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    // create new user
    user = await User.create({
      username,
      email,
      password: hashedPassword,
    });
    return Response(res, 201, "Registered successfully");
  } catch (error) {
    console.error("Error in RegisterUser:", error);
    return Response(res, 500, "Internal Server Error");
  }
};
// Login User
const Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    // validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return Response(res, 400, "Validation Error", errors.array());
    }
    // check user registered or not
    let user = await User.findOne({ email });
    if (user) {
      // compare password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return Response(res, 400, "Invalid Credentials");
      }
      if (!user.isActive) {
        return Response(res, 403, "Your account is inactive please contact admin");
      }
      // generate token
      const token = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" },
      );
      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production" ? true : false,
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
        maxAge: 24 * 60 * 60 * 1000,
      });
      return Response(res, 200, "Login Successfully", {
        user: UserMapper(user),
        token,
      });
    } else {
      return Response(res, 400, "User not found ! Please register first");
    }
  } catch (error) {
    console.error("Error in LoginUser:", error);
    return Response(res, 500, "Internal Server Error");
  }
};
// Logout 
const Logout = async(req,res)=>{
  try{
      res.clearCookie("token",{
        httpOnly: true,
        secure: process.env.NODE_ENV === "production" ? true : false,
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      })
      return Response(res,200,"Logout Successfully")

  }catch(error){
      console.error("Error in Logout", error);
    return Response(res, 500, "Internal Server Error");
  }
}


module.exports = {
  Register,
  Login,
  Logout
};

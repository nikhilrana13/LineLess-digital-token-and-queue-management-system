const mongoose = require('mongoose'); 
const UserSchema = new mongoose.Schema({
    username:{type:String,required:true,maxlength:50,minlength:6,lowercase:true,trim:true},
    email:{type:String,required:true,lowercase:true,trim:true},
    password:{type:String,required:true},
    role:{type:String,default:"owner",enum:["admin","owner"]},
    isActive:{type:Boolean,default:false},
},{timestamps:true}) 

const User = mongoose.model("User",UserSchema)
module.exports = User
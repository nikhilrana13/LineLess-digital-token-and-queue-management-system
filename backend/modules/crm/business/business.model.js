const mongoose = require('mongoose');
const businessSchema = new mongoose.Schema({
    ownerId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,unique:true},
    businessName:{type:String,required:true,minlength:6,maxlength:60,trim:true},
    description:{type:String,required:true,minlength:20,maxlength:200,trim:true},
    category:{type:String,enum:["clinic",
        "salon",
        "consultant",
        "legal",
        "repair_service",
        "automotive",
        "diagnostic_center",
        "veterinary",
        "wellness",
        "education",
        "government_service",
        "other"],required:true,lowercase:true,trim:true},
    slug:{type:String,required:true,lowercase:true,trim:true,unique:true},
    address:{
        street: {
        type: String,
        required: true,
        trim: true
    },
    landmark: {
        type: String,
        trim: true
    },
    city: {
        type: String,
        required: true,
        trim: true
    },
    state: {
        type: String,
        required: true,
        trim: true
    },
    pincode: {
        type: String,
        required: true,
        trim: true
    },
    country: {
        type: String,
        default: "India"
    }
    },
    contactDetails:{
        phoneNumber:{type:String,required:true,trim:true},
        email:{type:String,required:true,lowercase:true,trim:true},
        website:{type:String,lowercase:true,trim:true}
    },
    socialMediaLinks:{
        facebook:{type:String,lowercase:true,trim:true},
        instagram:{type:String,lowercase:true,trim:true},
        twitter:{type:String,lowercase:true,trim:true},
    },
    timezone: {type: String, default: "Asia/Kolkata"},
    openingTime:{type:String,required:true},
    closingTime:{type:String,required:true},
    averageServiceTime:{type:Number,default:10}, // minutes
    maxDailyTokens:{type:Number,default:100,min:1},
    bookingEnabled:{type:Boolean,default:true},
    businessActive:{type:Boolean,default:false},
},{timestamps:true})

const Business = mongoose.model("Business",businessSchema)

module.exports = Business
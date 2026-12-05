const express = require("express") 
const cors = require("cors") 
const cookieParser = require("cookie-parser") 
const dotenv = require("dotenv") 
const configureDB = require("./config/db.js")
const authRoutes = require("./modules/auth/auth.routes.js")


dotenv.config() 

const PORT = process.env.PORT || 5000 
const app = express() 


// middlewares 
app.use(cors())
app.use(cookieParser())
app.use(express.json())  



// routes 
app.use("/api/auth",authRoutes)




// connect db 
configureDB()



app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})
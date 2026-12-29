const express = require("express") 
const cors = require("cors") 
const cookieParser = require("cookie-parser") 
const dotenv = require("dotenv") 
const http = require("http")
const configureDB = require("./config/db.js")
const authRoutes = require("./modules/auth/auth.routes.js")
const businessRoutes = require("./modules/crm/business/business.routes.js")
const queueRoutes = require("./modules/crm/queue/queue.routes.js")
const PublictokenRoutes = require("./modules/token/public/token.routes.js")
const CrmtokenRoutes = require("./modules/token/crm/token.routes.js")
const CrmDashboardRoutes = require("./modules/crm/dashboard/dashboard.routes.js")
const { initializeSocket } = require("./config/socket.js")



dotenv.config() 

const PORT = process.env.PORT || 5000 
const app = express() 


// middlewares 
app.use(cors({
    origin:[
        process.env.CRM_FRONTEND_URL,
        process.env.PUBLIC_FRONTEND_URL,
    ],
    credentials:true
}))
app.use(cookieParser())
app.use(express.json())  



// routes 
app.use("/api/auth",authRoutes)
app.use("/api/business",businessRoutes)
app.use("/api/queue",queueRoutes)
app.use("/api/public/tokens",PublictokenRoutes)
app.use("/api/crm/tokens",CrmtokenRoutes)
app.use("/api/crm/dashboard",CrmDashboardRoutes)


// create socket server
const server = http.createServer(app)
initializeSocket(server)

// connect db 
configureDB()


server.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})
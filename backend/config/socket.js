const {Server} = require("socket.io") 

let io;

const initializeSocket = (server)=>{
    io = new Server(server,{
        cors:{
        origin: process.env.REACT_FRONTEND_URL,
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
        },
        pingTimeout:60000,
        transports:["websocket","polling"]
    })
    // when a new socket connection is established 
    io.on("connection",(socket)=>{
         console.log(`user connected ${socket.id}`);
           // Join user-specific room
         socket.on("join_user",({userId})=>{
            if(!userId) return 
            const room =   `user-${userId}`
            socket.join(room)
            console.log(`User joined room: ${room}`)
         })
        socket.on("disconnect",()=>{
            console.log(`User disconnected:${socket.id}`);
        })
    })
    return io
}
const getIo = ()=>{
    if (!io) {
    throw new Error("socket.io not initialized");
  }
  return io;
}


module.exports = {initializeSocket,getIo}
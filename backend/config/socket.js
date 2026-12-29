const { Server } = require('socket.io')

let io

const allowedOrigins = [
  process.env.CRM_FRONTEND_URL,
  process.env.PUBLIC_FRONTEND_URL
].filter(Boolean)


const initializeSocket = server => {
  io = new Server(server, {
    cors: {
      origin: allowedOrigins,
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']
    },
    pingTimeout: 60000,
    transports: ['websocket', 'polling']
  })
  // when a new socket connection is established
  io.on('connection', socket => {
    console.log(`user connected ${socket.id}`)

    // Owner CRM Room
    socket.on('join_user', ({ userId }) => {
      if (!userId) return
      const room = `user-${userId}`
      socket.join(room)
      console.log(`User joined room: ${room}`)
    })
    // Public Queue Room All customers watching that queue
    socket.on('join_queue', ({ queueId }) => {
      if (!queueId) return
      const room = `queue-${queueId}`
      socket.join(room)
      console.log(`Customer joined room: ${room}`)
    })
    // Customer Token Room Individual customer's token updates
    socket.on('join_token', ({ tokenId }) => {
      if (!tokenId) return
      const room = `token-${tokenId}`
      socket.join(room)
      console.log(`Customer joined room: ${room}`)
    })

    socket.on('disconnect', () => {
      console.log(`User disconnected:${socket.id}`)
    })
  })
  return io
}
const getIo = () => {
  if (!io) {
    throw new Error('socket.io not initialized')
  }
  return io
}

module.exports = { initializeSocket, getIo }

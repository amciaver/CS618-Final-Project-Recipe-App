import jwt from 'jsonwebtoken'
import { getUserInfoById } from './services/users.js'
import { createMessage, getMessagesByRoom } from './services/messages.js'

export function handleSocket(io) {
  io.use((socket, next) => {
    if (!socket.handshake.auth?.token) {
      return next(new Error('Authentication failed: no token provided'))
    }
    jwt.verify(
      socket.handshake.auth.token,
      process.env.JWT_SECRET,
      async (err, decodedToken) => {
        if (err) {
          return next(new Error('Authentication failed: invalid token'))
        }
        socket.auth = decodedToken
        socket.user = await getUserInfoById(socket.auth.sub)
        return next()
      },
    )
  })
  io.on('connection', async (socket) => {
    console.log('user connected:', socket.id)
    const messages = await getMessagesByRoom(socket.user.username)
    messages.forEach(({ username, message }) =>
      socket.emit('chat.message', { username, message, replayed: true }),
    )

    socket.on('disconnect', () => {
      console.log('user disconnected:', socket.id)
    })
    socket.on('chat.message', (message) => {
      console.log(`${socket.id}: ${message}`)
      io.emit('chat.message', {
        username: socket.user.username,
        message,
      })
      createMessage({ username: socket.user.username, message })
    })
    socket.on('user.info', async (socketId, callback) => {
      const sockets = await io.in(socketId).fetchSockets()
      if (sockets.length === 0) return callback(null)
      const socket = sockets[0]
      const userInfo = {
        socketId,
        user: socket.user,
      }
      return callback(userInfo)
    })
  })
}

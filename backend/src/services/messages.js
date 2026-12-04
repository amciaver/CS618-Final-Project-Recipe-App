import { Message } from '../db/models/message.js'

export async function createMessage(
  { username, message, postId = null, title = null },
  io,
) {
  const messageDoc = new Message({ username, message })
  const savedMessage = await messageDoc.save()

  console.log('createMessage called, io present:', Boolean(io))
  if (io) {
    io.emit('post.created', {
      username: savedMessage.username,
      message: savedMessage.message,
      sent: savedMessage.sent,
      postId,
      title,
    })
  }

  return savedMessage
}

export async function getMessagesByRoom() {
  return await Message.find().sort({ sent: 1 })
}

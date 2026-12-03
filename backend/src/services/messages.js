import { Message } from '../db/models/message.js'
export async function createMessage({ username, message }) {
  const messageDoc = new Message({ username, message })
  return await messageDoc.save()
}
export async function getMessagesByRoom() {
  return await Message.find().sort({ sent: 1 })
}

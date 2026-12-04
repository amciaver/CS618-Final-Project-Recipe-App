import { useState, useEffect } from 'react'
import { useSocket } from '../contexts/SocketIOContext.jsx'

export function useChat() {
  const { socket } = useSocket()
  const [messages, setMessages] = useState([])

  useEffect(() => {
    if (!socket) return

    function handleIncomingMessage(msg) {
      setMessages((prev) => [...prev, msg])
    }

    socket.on('chat.message', handleIncomingMessage)
    socket.on('post.created', handleIncomingMessage)

    return () => {
      socket.off('chat.message', handleIncomingMessage)
      socket.off('post.created', handleIncomingMessage)
    }
  }, [socket])

  return { messages }
}

import { useEffect, useState } from 'react'
import { useSocket } from '../contexts/SocketIOContext.jsx'

export function usePostNotification() {
  const { socket } = useSocket()
  const [notification, setNotification] = useState(null)

  useEffect(() => {
    if (!socket) return

    function handlePostCreated(payload) {
      setNotification(payload)
    }

    socket.on('post.created', handlePostCreated)
    return () => {
      socket.off('post.created', handlePostCreated)
    }
  }, [socket])

  const clearNotification = () => setNotification(null)

  return { notification, clearNotification }
}

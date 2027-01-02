
import { getSocket } from '@/config/socket'
import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useCrmSocketRealtime } from '@/hooks/useCrmSocketRealtime'


// Socket flow: Login → Connect socket → Join user room → Listen to backend events → Invalidate RTK Query cache → Refetch active APIs → Update CRM UI → Logout → Disconnect socket.
const SocketProvider = () => {
  const user = useSelector((state) => state.Auth.user)
  useCrmSocketRealtime(user?._id)

  useEffect(() => {
    if (!user?._id){
        //    console.log("user not ready",user)
          return
    }

    const socket = getSocket()

    const joinRoom = () => {
    // console.log('[Socket] Connected:', socket.id)
      socket.emit('join_user', {
        userId: user._id,
      })
    //   console.log('[Socket] Join room request:', user._id)
    }
    if (socket.connected) {
      joinRoom()
    } else {
      socket.on('connect', joinRoom)
      socket.connect()
    }

    return () => {
      socket.off('connect', joinRoom)
      socket.disconnect()
    }
  }, [user?._id])

  return null
}

export default SocketProvider

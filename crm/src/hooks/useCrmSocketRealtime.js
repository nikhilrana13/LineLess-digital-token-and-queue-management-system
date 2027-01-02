import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

import { getSocket } from '@/config/socket'
import { DashboardApi } from '@/redux/api/DashboardApi'
import { QueueApi } from '@/redux/api/QueueApi'
import { TokenApi } from '@/redux/api/TokenApi'

export const useCrmSocketRealtime = (userId) => {
  const dispatch = useDispatch()

  useEffect(() => {
    if (!userId) return

    const socket = getSocket()

    const invalidateTokenAndDashboard = () => {
      dispatch(TokenApi.util.invalidateTags(['TokenApi']))
      dispatch(DashboardApi.util.invalidateTags(['DashboardApi']))
      dispatch(QueueApi.util.invalidateTags(['QueueApi']))
    }

    const invalidateQueueAndDashboard = () => {
      dispatch(QueueApi.util.invalidateTags(['QueueApi']))
      dispatch(DashboardApi.util.invalidateTags(['DashboardApi']))
    }

    socket.on('token:created', invalidateTokenAndDashboard)
    socket.on('token:called', invalidateTokenAndDashboard)
    socket.on('token:status-changed', invalidateTokenAndDashboard)
    socket.on('queue:paused', invalidateQueueAndDashboard)
    socket.on('queue:closed', invalidateQueueAndDashboard)

    return () => {
      socket.off('token:created', invalidateTokenAndDashboard)
      socket.off('token:called', invalidateTokenAndDashboard)
      socket.off('token:status-changed', invalidateTokenAndDashboard)
      socket.off('queue:paused', invalidateQueueAndDashboard)
      socket.off('queue:closed', invalidateQueueAndDashboard)
    }
  }, [dispatch, userId])
}

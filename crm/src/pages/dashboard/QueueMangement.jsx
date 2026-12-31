import React, { useState } from 'react'
import { toast } from 'react-toastify'

import { ConfirmationDialog } from '@/components/common/ConfirmationDialog'
import { ErrorState } from '@/components/common/ErrorState'
import { OverviewSkeleton } from '@/components/dashboard/overview/OverviewSkeleton'
import { StatusBadge } from '@/components/common/StatusBadge'

import { QueueHeader } from '@/components/dashboard/queue/QueueHeader'
import { QueueControlPanel } from '@/components/dashboard/queue/QueueControlPanel'
import { CurrentServing } from '@/components/dashboard/queue/CurrentServing'
import { QueueStats } from '@/components/dashboard/queue/QueueStats'
import { QueueTokensTable } from '@/components/dashboard/queue/QueueTokensTable'

import {
  useCallNextTokenMutation,
  useGetAllQueueQuery,
  useGetCurrentQueueQuery,
  useGetQueueStatsQuery,
  useStartQueueMutation,
  useUpdateQueueStatusMutation
} from '@/redux/api/QueueApi'

import {
  useGetQueueTokensQuery,
  useSkipTokenMutation
} from '@/redux/api/TokenApi'

import handleApiError from '@/utils/handleApiError'
import { formatIssuedAt, getTodayDateKey, getTodayLabel } from '@/utils/helpers'
import TodaysQueueSkeleton from '@/components/dashboard/queue/TodaysQueueSkeleton'
import QueueHistorySkeleton from '@/components/dashboard/queue/QueueHistorySkeleton'

const tabs = [
  { key: 'today', label: "Today's Queue" },
  { key: 'history', label: 'Queue History' }
]

const tokenStatusTabs = [
  { value: 'all', label: 'All' },
  { value: 'waiting', label: 'Waiting' },
  { value: 'serving', label: 'Serving' },
  { value: 'completed', label: 'Completed' },
  { value: 'skipped', label: 'Skipped' },
  { value: 'cancelled', label: 'Cancelled' }
]

const ITEMS_PER_PAGE = 20

const formatTokens = tokens =>
  (tokens ?? []).map(token => ({
    ...token,
    issuedAt: formatIssuedAt(token.createdAt)
  }))

// Today's Queue
const TodaysQueueView = ({ askClose, askSkip }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedTokenStatus, setSelectedTokenStatus] = useState('all')

  // Current queue
  const {
    data: currentQueueResponse,
    isLoading: isQueueLoading,
    isError: isQueueError,
    refetch: refetchQueue
  } = useGetCurrentQueueQuery()

  const queue = currentQueueResponse?.data?.queue
  const hasQueue = Boolean(queue)

  // Queue statistics
  const {
    data: statsResponse,
    isLoading: isStatsLoading,
    isError: isStatsError,
    refetch: refetchStats
  } = useGetQueueStatsQuery(undefined, {
    skip: !hasQueue
  })

  // Currently serving token
  const {
    data: servingTokensResponse,
    isError: isServingTokensError,
    refetch: refetchServingTokens
  } = useGetQueueTokensQuery(
    { limit: 100, status: 'serving' },
    { skip: !hasQueue }
  )

  // Selected token status
  const selectedTokenStatusParam =
    selectedTokenStatus === 'all' ? undefined : selectedTokenStatus

  // Tokens for the table
  const {
    data: tokensResponse,
    isLoading: isTokensLoading,
    isError: isTokensError,
    refetch: refetchTokens
  } = useGetQueueTokensQuery(
    {
      limit: ITEMS_PER_PAGE,
      status: selectedTokenStatusParam,
      page: currentPage
    },
    { skip: !hasQueue }
  )

  // Waiting tokens
  const {
    data: waitingTokensResponse,
    isError: isWaitingTokensError,
    refetch: refetchWaitingTokens
  } = useGetQueueTokensQuery(
    { status: 'waiting', limit: 100 },
    { skip: !hasQueue }
  )

  // Mutations
  const [startQueue, startResult] = useStartQueueMutation()
  const [updateQueueStatus, updateResult] = useUpdateQueueStatusMutation()
  const [callNextToken, callNextResult] = useCallNextTokenMutation()
  const [skipToken] = useSkipTokenMutation()

  // Response data
  const stats = statsResponse?.data?.stats
  const tokens = formatTokens(tokensResponse?.data?.tokens)
  const servingTokens = formatTokens(servingTokensResponse?.data?.tokens)

  const currentToken = servingTokens.find(
    token => token._id === queue?.currentTokenId
  )

  const nextToken = waitingTokensResponse?.data?.tokens?.find(
    token => token.status === 'waiting'
  )

  // Pagination
  const pagination = {
    currentPage: tokensResponse?.data?.pagination?.currentPage ?? currentPage,
    totalPages: tokensResponse?.data?.pagination?.totalPages ?? 1,
    totalItems: tokensResponse?.data?.pagination?.totalTokens ?? 0,
    itemsPerPage: ITEMS_PER_PAGE
  }

  // Refresh all queue-related queries
  const refreshQueueData = async () => {
    await Promise.all([
      refetchQueue(),
      hasQueue ? refetchStats() : Promise.resolve(),
      hasQueue ? refetchServingTokens() : Promise.resolve(),
      hasQueue ? refetchTokens() : Promise.resolve(),
      hasQueue ? refetchWaitingTokens() : Promise.resolve()
    ])
  }

  // Start queue
  const handleStart = async () => {
    if (startResult.isLoading) return
    try {
      const response = await startQueue().unwrap()
      toast.success(response?.message || 'Queue started successfully')
      await refetchQueue()
    } catch (error) {
      handleApiError(error, { notify: toast.error })
    }
  }
  // Update queue status
  const handleStatusChange = async status => {
    if (updateResult.isLoading) return
    try {
      const response = await updateQueueStatus(status).unwrap()
      toast.success(response?.message || 'Queue status updated')
      await refreshQueueData()
    } catch (error) {
      handleApiError(error, { notify: toast.error })
    }
  }
  // Call next token
  const handleCallNext = async () => {
    if (callNextResult.isLoading || queue?.status !== 'running') {
      return
    }
    try {
      const response = await callNextToken().unwrap()
      toast.success(response?.message || 'Next token called')
      await refreshQueueData()
    } catch (error) {
      handleApiError(error, { notify: toast.error })
    }
  }

  // Change token status filter
  const handleTokenStatusChange = status => {
    setSelectedTokenStatus(status)
    setCurrentPage(1)
  }

  if (isQueueLoading) {
    return <TodaysQueueSkeleton />
  }

  if (isQueueError) {
    return (
      <ErrorState
        title='Couldn’t load the queue'
        description='Queue details are temporarily unavailable.'
        onRetry={refetchQueue}
      />
    )
  }

  return (
    <>
      <QueueControlPanel
        status={queue?.status}
        onStart={handleStart}
        onPause={() => handleStatusChange('paused')}
        onResume={() => handleStatusChange('running')}
        onClose={() => askClose(handleStatusChange)}
        isLoading={startResult.isLoading || updateResult.isLoading}
      />

      {hasQueue && (
        <>
          <CurrentServing
            status={queue.status}
            currentToken={currentToken}
            nextToken={nextToken}
            onCallNext={handleCallNext}
            isLoading={callNextResult.isLoading}
          />

          {isStatsError ||
          isServingTokensError ||
          isTokensError ||
          isWaitingTokensError ? (
            <ErrorState
              title='Couldn’t load queue details'
              description='Queue statistics or tokens are temporarily unavailable.'
              onRetry={() => {
                if (isStatsError) refetchStats()
                if (isServingTokensError) refetchServingTokens()
                if (isTokensError) refetchTokens()
                if (isWaitingTokensError) refetchWaitingTokens()
              }}
            />
          ) : (
            <>
              <QueueStats stats={stats} isLoading={isStatsLoading} />

              <QueueTokensTable
                tokens={tokens}
                isLoading={isTokensLoading}
                canSkip={queue.status !== 'closed'}
                onSkip={token => askSkip(token, skipToken, refreshQueueData)}
                tabs={tokenStatusTabs}
                activeTab={selectedTokenStatus}
                onTabChange={handleTokenStatusChange}
                pagination={pagination}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </>
      )}
    </>
  )
}

// Queue History
const QueueHistoryView = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedDate, setSelectedDate] = useState(getTodayDateKey())

  // Queue for selected date
  const {
    data: queueResponse,
    isLoading: isQueueLoading,
    isError: isQueueError,
    error: queueError,
    refetch: refetchQueue
  } = useGetAllQueueQuery({ date: selectedDate }, { skip: !selectedDate })

  const queue = queueResponse?.data?.queue
  const hasQueue = Boolean(queue)

  // A missing queue for a date is a normal empty state
  const isQueueNotFound = isQueueError && queueError?.status === 404

  // Historical queue statistics
  const {
    data: statsResponse,
    isLoading: isStatsLoading,
    isError: isStatsError,
    refetch: refetchStats
  } = useGetQueueStatsQuery({ date: selectedDate }, { skip: !hasQueue })

  // Historical tokens
  const {
    data: tokensResponse,
    isLoading: isTokensLoading,
    isError: isTokensError,
    refetch: refetchTokens
  } = useGetQueueTokensQuery(
    {
      date: selectedDate,
      limit: ITEMS_PER_PAGE,
      page: currentPage
    },
    { skip: !hasQueue }
  )

  const tokens = formatTokens(tokensResponse?.data?.tokens)
  const stats = statsResponse?.data?.stats

  // Historical pagination
  const pagination = {
    currentPage: tokensResponse?.data?.pagination?.currentPage ?? currentPage,
    totalPages: tokensResponse?.data?.pagination?.totalPages ?? 1,
    totalItems: tokensResponse?.data?.pagination?.totalTokens ?? 0,
    itemsPerPage: ITEMS_PER_PAGE
  }

  if (isQueueLoading) {
    return <QueueHistorySkeleton />
  }

  if (isQueueError && !isQueueNotFound) {
    return (
      <ErrorState
        title='Couldn’t load queue history'
        description='The selected queue is temporarily unavailable.'
        onRetry={refetchQueue}
      />
    )
  }

  return (
    <div className='space-y-4'>
      {/* Date filter */}
      <section className='rounded-lg border border-line bg-card px-5 py-4'>
        <label
          htmlFor='queue-history-date'
          className='mb-2 block text-small font-medium'
        >
          Queue date
        </label>

        <input
          id='queue-history-date'
          type='date'
          max={getTodayDateKey()}
          value={selectedDate}
          onChange={e => {
            setSelectedDate(e.target.value)
            setCurrentPage(1)
          }}
          className='h-10 rounded-md border border-line-strong bg-input px-3 text-body text-content'
        />
      </section>

      {!hasQueue ? (
        <div className='rounded-lg border border-line bg-card px-6 py-12 text-center'>
          <h3 className='text-section'>No queue found</h3>

          <p className='mt-1 text-body text-content-muted'>
            There is no queue record for {selectedDate}.
          </p>
        </div>
      ) : (
        <>
          {/* Historical queue status */}
          <section className='rounded-lg border border-line bg-card px-5 py-4'>
            <h3 className='flex items-center gap-2.5 text-title'>
              Queue status
              <StatusBadge status={queue.status} />
            </h3>
          </section>

          {isTokensError || isStatsError ? (
            <ErrorState
              title='Couldn’t load historical queue details'
              description='Statistics or tokens for the selected queue are temporarily unavailable.'
              onRetry={() => {
                if (isStatsError) refetchStats()
                if (isTokensError) refetchTokens()
              }}
            />
          ) : (
            <>
              <QueueStats
                stats={stats}
                isLoading={isStatsLoading || isTokensLoading}
              />

              <QueueTokensTable
                tokens={tokens}
                isLoading={isTokensLoading}
                canSkip={false}
                pagination={pagination}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </>
      )}
    </div>
  )
}

// Main Queue Management page
const QueueManagement = () => {
  const [activeTab, setActiveTab] = useState('today')
  const [confirm, setConfirm] = useState(null)
  const [isConfirmLoading, setIsConfirmLoading] = useState(false)

  const todayLabel = getTodayLabel()

  // Ask for close confirmation
  const askClose = handleStatusChange => {
    setConfirm({
      title: 'Close today’s queue?',
      description:
        'This is permanent. The queue cannot be reopened or restarted today.',
      label: 'Close Queue',
      action: () => handleStatusChange('closed')
    })
  }

  // Ask for skip confirmation
  const askSkip = (token, skipToken, refreshQueueData) => {
    setConfirm({
      title: `Skip token ${token.tokenNumber}?`,
      description: `${token.customerName} will be marked as skipped.`,
      label: 'Skip Token',
      action: async () => {
        const response = await skipToken(token._id).unwrap()
        toast.success(response?.message || 'Token skipped successfully')
        await refreshQueueData()
      }
    })
  }

  // Confirm dialog action
  const handleConfirm = async () => {
    if (!confirm || isConfirmLoading) return
    setIsConfirmLoading(true)
    try {
      await confirm.action()
      setConfirm(null)
    } catch (error) {
      handleApiError(error, { notify: toast.error })
    } finally {
      setIsConfirmLoading(false)
    }
  }

  return (
    <div className='space-y-4'>
      <QueueHeader todayLabel={todayLabel} />
      {/* Main view tabs */}
      <div role='tablist' aria-label='Queue views' className='flex gap-1 border-b border-line'>
        {tabs.map(tab => (
          <button
            key={tab.key}
            type='button'
            role='tab'
            aria-selected={activeTab === tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 text-body font-medium ${
              activeTab === tab.key
                ? 'border-b-2 border-primary text-primary'
                : 'text-content-muted'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Selected view */}
      {activeTab === 'today' ? (
        <TodaysQueueView askClose={askClose} askSkip={askSkip} />
      ) : (
        <QueueHistoryView />
      )}

      {/* Confirmation dialog */}
      <ConfirmationDialog
        isOpen={Boolean(confirm)}
        title={confirm?.title}
        description={confirm?.description}
        confirmLabel={confirm?.label}
        variant='danger'
        isLoading={isConfirmLoading}
        onConfirm={handleConfirm}
        onCancel={() => {
          if (!isConfirmLoading) setConfirm(null)
        }}
      />
    </div>
  )
}

export default QueueManagement

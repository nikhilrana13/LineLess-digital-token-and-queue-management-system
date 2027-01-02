
import { useState } from 'react'
import { Eye } from 'lucide-react'

import Button from '@/components/ui/Button'
import DataTable from '@/components/common/DataTable'
import { Pagination } from '@/components/common/Pagination'
import { StatusBadge } from '@/components/common/StatusBadge'
import { ErrorState } from '@/components/common/ErrorState'

import { TokenDetails } from '@/components/dashboard/tokens/TokenDetails'
import { TokenManagementSkeleton } from '@/components/dashboard/tokens/TokenManagementSkeleton'

import { useGetQueueTokensQuery } from '@/redux/api/TokenApi'
import { formatDateTime, getTodayDateKey } from '@/utils/helpers'
import { Modal } from '@/components/common/Model'

const ITEMS_PER_PAGE = 20

const STATUS_TABS = [
  { value: 'all', label: 'All' },
  { value: 'waiting', label: 'Waiting' },
  { value: 'serving', label: 'Serving' },
  { value: 'completed', label: 'Completed' },
  { value: 'skipped', label: 'Skipped' },
  { value: 'cancelled', label: 'Cancelled' },
]

const CONTROL_CLASS =
  'h-11 rounded-md border border-line-strong bg-input px-3 text-base text-content focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring sm:h-10 sm:text-body'

const COLUMN_NOWRAP = {
  headerClassName: 'whitespace-nowrap',
  cellClassName: 'whitespace-nowrap',
}

const COLUMN_NUMERIC = {
  ...COLUMN_NOWRAP,
  cellClassName: 'whitespace-nowrap tabular-nums',
}

const createColumns = (onViewDetails) => [
  {
    key: 'tokenNumber',
    header: 'Token Number',
    ...COLUMN_NUMERIC,
    cellClassName: 'whitespace-nowrap font-semibold tabular-nums',
  },
  {
    key: 'customerName',
    header: 'Customer Name',
    ...COLUMN_NOWRAP,
  },
  {
    key: 'customerPhone',
    header: 'Phone Number',
    ...COLUMN_NUMERIC,
  },
  {
    key: 'status',
    header: 'Status',
    ...COLUMN_NOWRAP,
    render: (token) => <StatusBadge status={token.status} />,
  },
  ...[
    ['createdAt', 'Issued At'],
    ['servingAt', 'Serving At'],
    ['completedAt', 'Completed At'],
    ['skippedAt', 'Skipped At'],
    ['cancelledAt', 'Cancelled At'],
  ].map(([key, header]) => ({
    key,
    header,
    ...COLUMN_NUMERIC,
    render: (token) => formatDateTime(token[key]),
  })),
  {
    key: 'source',
    header: 'Source',
    ...COLUMN_NOWRAP,
  },
  {
    key: 'action',
    header: 'Action',
    align: 'right',
    ...COLUMN_NOWRAP,
    render: (token) => (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onViewDetails(token)}
        aria-label={`View details of token ${token.tokenNumber}`}
      >
        <span className="flex items-center gap-1.5">
          <Eye className="h-4 w-4" aria-hidden="true" />
          View Details
        </span>
      </Button>
    ),
  },
]

const TokenManagement = () => {
  const [date, setDate] = useState(getTodayDateKey())
  const [status, setStatus] = useState('all')
  const [page, setPage] = useState(1)
  const [selectedToken, setSelectedToken] = useState(null)

  const {
    data: response,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useGetQueueTokensQuery({
    date,
    page,
    limit: ITEMS_PER_PAGE,
    status: status === 'all' ? undefined : status,
  })

  const tokens = response?.data?.tokens ?? []
  const pagination = response?.data?.pagination

  const handleDateChange = (value) => {
    setDate(value)
    setPage(1)
    setSelectedToken(null)
  }

  const handleStatusChange = (value) => {
    setStatus(value)
    setPage(1)
    setSelectedToken(null)
  }

  const columns = createColumns(setSelectedToken)

  if (isLoading) {
    return <TokenManagementSkeleton />
  }

  if (isError) {
    return (
      <ErrorState
        title="Couldn't load tokens"
        description="Token records are temporarily unavailable."
        onRetry={refetch}
      />
    )
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <header>
        <h2 className="text-page">All Tokens</h2>
        <p className="mt-1 text-body text-content-muted">
          View complete customer token records and service history across your business queues.
        </p>
      </header>

      {/* Token Table */}
      <DataTable
        caption="Token records"
        columns={columns}
        rows={tokens}
        getRowKey={(token) => token._id}
        isLoading={isFetching}
        tableClassName="min-w-[1280px]"
        tabs={STATUS_TABS}
        activeTab={status}
        onTabChange={handleStatusChange}
        toolbar={
          <div className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-content-secondary">
              Complete token history
            </p>

            <input
              type="date"
              aria-label="Queue date"
              value={date}
              max={getTodayDateKey()}
              onChange={(event) => handleDateChange(event.target.value)}
              className={CONTROL_CLASS}
            />
          </div>
        }
        emptyTitle="No tokens found"
        emptyDescription="There are no token records for the selected date and status."
        footer={
          pagination && (
            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              totalItems={pagination.totalTokens}
              itemsPerPage={ITEMS_PER_PAGE}
              onPageChange={setPage}
              itemLabel="tokens"
            />
          )
        }
      />

      {/* Token Details */}
      <Modal
        isOpen={Boolean(selectedToken)}
        onClose={() => setSelectedToken(null)}
        title="Token details"
      >
        {selectedToken && <TokenDetails token={selectedToken} />}
      </Modal>
    </div>
  )
}

export default TokenManagement

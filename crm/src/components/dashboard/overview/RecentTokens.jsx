import { StatusBadge } from '../../common/StatusBadge'
import { ErrorState } from '../../common/ErrorState'
import DataTable from '@/components/common/DataTable'
import { Link } from 'react-router-dom'

const columns = [
  {
    key: 'tokenNumber',
    header: 'Token',
    cellClassName: 'font-semibold tabular-nums'
  },
  {
    key: 'customerName',
    header: 'Customer name'
  },
  {
    key: 'status',
    header: 'Status',
    render: token => <StatusBadge status={token.status} />
  },
  {
    key: 'issuedAt',
    header: 'Issued at',
    cellClassName: 'whitespace-nowrap tabular-nums text-content-muted'
  }
]

const formatIssuedAt = token => {
  if (!token.createdAt) return '–'
  const date = new Date(token.createdAt)
  return Number.isNaN(date.getTime())
    ? '–'
    : date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

export const RecentTokens = ({
  tokens = [],
  isLoading = false,
  isError = false,
  onRetry
}) => (
  <section
    className='overflow-hidden rounded-lg border border-line bg-card'
    aria-labelledby='tokens-heading'
  >
    <div className='flex items-center justify-between border-b border-line-subtle px-5 py-3.5'>
      <h3 id='tokens-heading' className='text-title'>
        Recent tokens
      </h3>
      <Link
        to='/dashboard/tokens'
        className='text-sm font-medium text-primary transition-colors hover:text-primary-hover'
      >
        View all
      </Link>
    </div>
    {isError ? (
      <ErrorState
        title='Couldn’t load recent tokens'
        description='Recent tokens are temporarily unavailable.'
        onRetry={onRetry}
      />
    ) : (
      <DataTable
        columns={columns.map(column =>
          column.key === 'issuedAt'
            ? { ...column, render: formatIssuedAt }
            : column
        )}
        rows={tokens}
        getRowKey={token =>
          token._id ?? `${token.tokenNumber}-${token.createdAt}`
        }
        getRowClassName={token =>
          token.status === 'serving' ? 'bg-accent-soft' : ''
        }
        isLoading={isLoading}
        emptyTitle='No tokens yet'
        emptyDescription='Tokens issued today will appear here.'
      />
    )}
  </section>
)

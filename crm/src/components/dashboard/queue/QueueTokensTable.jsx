import React from 'react'
import Button from '../../ui/Button'
import DataTable from '../../common/DataTable'
import { StatusBadge } from '../../common/StatusBadge'
import { Pagination } from '@/components/common/Pagination'

export const QueueTokensTable = ({
  tokens = [],
  canSkip = false,
  onSkip,
  isLoading = false,
  tabs = [],
  pagination,
  onPageChange,
  activeTab,
  onTabChange
}) => {
  const columns = [
    {
      key: 'tokenNumber',
      header: 'Token Number',
      cellClassName: 'font-semibold tabular-nums'
    },
    {
      key: 'customerName',
      header: 'Customer Name'
    },
    {
      key: 'status',
      header: 'Status',
      render: token => <StatusBadge status={token.status} />
    },
    {
      key: 'issuedAt',
      header: 'Issued At',
      cellClassName: 'tabular-nums'
    },
    {
      key: 'action',
      header: 'Action',
      align: 'right',
      render: token =>
        canSkip && token.status === 'waiting' ? (
          <Button variant='outline' size='sm' onClick={() => onSkip?.(token)}>
            Skip
          </Button>
        ) : (
          '—'
        )
    }
  ]

  return (
    <DataTable
      caption="Today's tokens"
      columns={columns}
      rows={tokens}
      isLoading={isLoading}
      getRowKey={token => token._id}
      getRowClassName={token =>
        token.status === 'serving' ? 'bg-accent-soft' : ''
      }
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={onTabChange}
      emptyTitle='No tokens yet'
      emptyDescription='Tokens will appear here once customers join the queue.'
      footer={
        !isLoading && pagination ? (
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            totalItems={pagination.totalItems}
            itemsPerPage={pagination.itemsPerPage}
            onPageChange={onPageChange}
            itemLabel='tokens'
          />
        ) : null
      }
    />
  )
}

export default QueueTokensTable

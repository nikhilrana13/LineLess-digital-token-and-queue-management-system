import React from 'react'
import { StatsGrid } from '../../common/StatsGrid'

export const QueueStats = ({ stats, isLoading }) => {
  return (
    <StatsGrid
      isLoading={isLoading}
      items={[
        { key: 'waiting', label: 'Waiting Customers', value: stats?.waiting ?? '—' },
        { key: 'issued', label: 'Issued Tokens', value: stats?.total ?? '—' },
        {
          key: 'completed',
          label: 'Completed Tokens',
          value: stats?.completed ?? '—'
        },
        {
          key: 'capacity',
          label: 'Remaining Capacity',
          value: stats?.remainingTokens ?? '—'
        }
      ]}
    />
  )
}

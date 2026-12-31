import React from 'react'
import { StatusBadge } from '../../common/StatusBadge'

export const QueueOverview = ({ queue }) => {
  const facts = [
    { label: 'Waiting customers', value: queue.waiting },
    { label: 'Issued tokens', value: queue.issued },
    { label: 'Remaining tokens', value: queue.remaining },
    { label: 'Total token capacity', value: queue.capacity }
  ]
  const isClosed = queue.status === 'closed';
  return (
    <section
      className='rounded-lg border border-line bg-card'
      aria-labelledby='queue-heading'
    >
      <div className='flex items-center justify-between border-b border-line-subtle px-5 py-3.5'>
        <h3 id='queue-heading' className='text-title'>
          Current queue
        </h3>
        <StatusBadge status={queue.status} />
      </div>
      {isClosed && (
        <div className='mx-5 mt-4 rounded-md border border-line-subtle bg-canvas px-4 py-3'>
          <p className='text-sm font-medium text-content'>
            Your queue is currently closed.
          </p>
          <p className='mt-1 text-sm text-content-secondary'>
            Start your queue from the Queue Management page to begin accepting
            tokens.
          </p>
        </div>
      )}

      <div className='grid gap-6 p-5 md:grid-cols-2'>
        <div className='border-l-4 border-accent pl-5'>
          <p className='text-small text-content-muted'>Currently serving</p>
          <p className='text-[64px] font-semibold leading-[76px] tabular-nums'>
            {queue.currentToken ?? '–'}
          </p>
        </div>
        <dl>
          {facts.map(({ label, value }) => (
            <div
              key={label}
              className='flex justify-between border-b border-line-subtle py-2 last:border-0'
            >
              <dt className='text-small text-content-secondary'>{label}</dt>
              <dd className='text-title tabular-nums'>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

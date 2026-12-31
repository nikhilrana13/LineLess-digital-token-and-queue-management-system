import React from 'react'
import Button from '../../ui/Button'
import { StatusBadge } from '../../common/StatusBadge'

const messages = {
  running: 'Customers can be called.',
  paused: 'Calling is on hold. Waiting customers keep their place.',
  closed:
    'Today’s queue has been permanently closed. A new queue can be started tomorrow.'
}

export const QueueControlPanel = ({
  status,
  onStart,
  onPause,
  onResume,
  onClose,
  isLoading = false
}) => {
  if (!status) {
    return (
      <section className='rounded-lg border border-line bg-card px-5 py-10 text-center'>
        <h3 className='text-section'>Ready to start your queue?</h3>
        <p className='mb-5 mt-1 text-body text-content-muted'>
          Start today’s queue to begin accepting customer tokens.
        </p>
        <Button size='xl' onClick={onStart} isLoading={isLoading}>
          Start Queue
        </Button>
      </section>
    )
  }

  return (
    <section
      aria-live='polite'
      className='flex flex-col gap-4 rounded-lg border border-line bg-card px-5 py-4 md:flex-row md:items-center md:justify-between'
    >
      <div>
        <h3 className='flex items-center gap-2.5 text-title'>
          Queue status <StatusBadge status={status} />
        </h3>
        <p className='text-small text-content-muted'>{messages[status]}</p>
      </div>
      {/* Closed is terminal, so it has no actions */}
      {status !== 'closed' && (
        <div className='flex gap-2'>
          {status === 'running' ? (
            <Button variant='outline' onClick={onPause} isLoading={isLoading}>
              Pause Queue
            </Button>
          ) : (
            <Button onClick={onResume} isLoading={isLoading}>Resume Queue</Button>
          )}
          <Button variant='ghost' className='!text-danger' onClick={onClose} disabled={isLoading}>
            Close Queue
          </Button>
        </div>
      )}
    </section>
  )
}

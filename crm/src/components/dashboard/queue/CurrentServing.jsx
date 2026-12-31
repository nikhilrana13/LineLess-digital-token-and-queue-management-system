import React from 'react'
import Button from '../../ui/Button'

const getHint = (status, nextToken) => {
  if (status === 'closed') return 'The queue is closed.'
  if (!nextToken) return 'No customers are waiting.'
  if (status === 'paused')
    return `Resume the queue to call token ${nextToken.tokenNumber}.`
  return `Next: token ${nextToken.tokenNumber} · ${nextToken.customerName}`
}

export const CurrentServing = ({
  status,
  currentToken,
  nextToken,
  onCallNext,
  isLoading = false
}) => (
  <section
    aria-live='polite'
    className='flex flex-col gap-6 rounded-lg border border-line bg-card px-6 py-7 md:flex-row md:items-center md:justify-between'
  >
    <div className='border-l-4 border-accent pl-5'>
      <p className='text-small text-content-muted'>Currently serving</p>
      {currentToken ? (
        <>
          <p className='text-[96px] font-semibold leading-[104px] tabular-nums'>
            {currentToken.tokenNumber}
          </p>
          <p className='text-body'>{currentToken.customerName}</p>
        </>
      ) : (
        <>
          <p className='text-page'>No one yet</p>
          <p className='text-body'>No token is being served.</p>
        </>
      )}
    </div>
    <div className='flex flex-col gap-2 text-center md:min-w-[260px]'>
      <Button
        size='xl'
        onClick={onCallNext}
        disabled={status !== 'running' || !nextToken || isLoading}
        isLoading={isLoading}
      >
        Call Next Token
      </Button>
      <p className='text-small text-content-muted'>
        {getHint(status, nextToken)}
      </p>
    </div>
  </section>
)

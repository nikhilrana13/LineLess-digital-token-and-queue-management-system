import React, { useEffect, useId, useRef } from 'react'

// Native <dialog> gives focus trapping, Escape and an inert background
export const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  footer,
  children,
  preventClose = false
}) => {
  const ref = useRef(null)
  const id = useId()

  useEffect(() => {
    const dialog = ref.current
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  const requestClose = () => !preventClose && onClose()

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      onCancel={event => {
        event.preventDefault()
        requestClose()
      }}
      onClose={() => isOpen && onClose()}
      onClick={event => event.target === ref.current && requestClose()}
      className='m-auto w-[min(440px,calc(100%-32px))] rounded-xl bg-elevated p-0 text-content shadow-modal backdrop:bg-secondary/45'
    >
      {/* Padding sits inside so that only backdrop clicks hit the dialog */}
      <div className='p-5'>
        <div className='flex items-center justify-between gap-4'>
          <h2 id={`${id}-title`} className='text-title'>
            {title}
          </h2>
          <button
            type='button'
            onClick={requestClose}
            disabled={preventClose}
            aria-label='Close'
            className='h-10 w-10 shrink-0 rounded-md hover:bg-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50'
          >
            ✕
          </button>
        </div>
        {description && (
          <p
            id={`${id}-description`}
            className='mt-1 text-body text-content-secondary'
          >
            {description}
          </p>
        )}
        {children && <div className='mt-4'>{children}</div>}
        {footer && <div className='mt-5 flex justify-end gap-2'>{footer}</div>}
      </div>
    </dialog>
  )
}

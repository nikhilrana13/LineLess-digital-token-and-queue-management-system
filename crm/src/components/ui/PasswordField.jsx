import { useState } from 'react'
import { EyeIcon } from './EyeIcon'

const inputClass =
  'h-12 w-full rounded-md border border-line-strong bg-input px-3.5 text-base text-content placeholder:text-content-muted transition-colors hover:border-content-secondary focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 sm:h-11 sm:text-body'

export const PasswordField = ({ label, id, error, ...props }) => {
  const [visible, setVisible] = useState(false)

  return (
    <div>
      <label
        htmlFor={id}
        className='mb-1.5 block text-label text-content-secondary'
      >
        {label}
      </label>
      <div className='relative'>
        <input
          id={id}
          name={id}
          type={visible ? 'text' : 'password'}
          className={`${inputClass} pr-12`}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />
        <button
          type='button'
          onClick={() => setVisible(!visible)}
          aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
          className='absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-md text-content-muted hover:text-content focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
        >
          <EyeIcon off={visible} />
        </button>
      </div>
      {error && (
        <p id={`${id}-error`} className='mt-1 text-small text-danger'>
          {error}
        </p>
      )}
    </div>
  )
}

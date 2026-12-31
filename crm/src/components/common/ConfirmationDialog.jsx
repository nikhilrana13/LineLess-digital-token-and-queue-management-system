import React from 'react'
import Button from '../ui/Button'
import { Modal } from './Model'

export const ConfirmationDialog = ({
  isOpen,
  title,
  description,
  confirmLabel = 'Confirm',
  variant = 'primary',
  isLoading = false,
  isDisabled = false,
  onConfirm,
  onCancel
}) => (
  <Modal
    isOpen={isOpen}
    onClose={onCancel}
    title={title}
    description={description}
    preventClose={isLoading}
    footer={
      <>
        <Button variant='outline' onClick={onCancel} disabled={isLoading}>
          Cancel
        </Button>
        <Button
          variant={variant}
          onClick={onConfirm}
          isLoading={isLoading}
          disabled={isDisabled}
        >
          {confirmLabel}
        </Button>
      </>
    }
  />
)

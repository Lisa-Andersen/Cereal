import '../style.css'
import type { ModalProps } from '../types'

export function Modal({ isOpen, onClose }: ModalProps) {
  if (!isOpen) {
    return null
  }

  return (
    <div
      className="filter-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <section
        className="filter-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-dialog-title"
      >
        <div className="filter-dialog-header">
          <h2 id="filter-dialog-title">Set a filter</h2>
        </div>
      </section>
    </div>
  )
}
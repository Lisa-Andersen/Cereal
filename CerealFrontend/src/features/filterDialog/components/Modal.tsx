import { useState, type FormEvent } from 'react'
import '../style.css'
import type { ModalProps } from '../modal.types'

export function Modal({
  initialCriteria,
  isOpen,
  onClose,
  availableManufacturerIds,
  onSet,
}: ModalProps) {
  const [nameSubstring, setNameSubstring] = useState('')
  const [manufacturerId, setManufacturerId] = useState('')
  const [hot, setHot] = useState(false)

  if (!isOpen) {
    return null
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    onSet({
      nameSubstring,
      manufacturerIds: manufacturerId === '' ? [] : [Number(manufacturerId)],
      hot,
    })
    onClose()
  }

  const handleDismiss = () => {
    setNameSubstring(initialCriteria?.nameSubstring ?? '')
    setManufacturerId(initialCriteria?.manufacturerIds[0]?.toString() ?? '')
    setHot(initialCriteria?.hot ?? false)
    onClose()
  }

  return (
    <div
      className="filter-dialog-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          handleDismiss()
        }
      }}
    >
      <section
        className="filter-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-dialog-title"
      >
        <h2 id="filter-dialog-title">Set a filter</h2>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name-substring">Name contains</label>
          <input
            id="name-substring"
            type="text"
            value={nameSubstring}
            onChange={(event) => setNameSubstring(event.target.value)}
          />

          <label htmlFor="manufacturer-id">Manufacturer</label>
          <select
            id="manufacturer-id"
            value={manufacturerId}
            onChange={(event) => setManufacturerId(event.target.value)}
          >
            <option value="">Any manufacturer</option>
            {availableManufacturerIds.map((id) => (
              <option key={id} value={id}>
                {id}
              </option>
            ))}
          </select>

          <label>
            <input
              type="checkbox"
              checked={hot}
              onChange={(event) => setHot(event.target.checked)}
            />
            Hot cereal
          </label>

          <button type="submit">Set</button>
        </form>
      </section>
    </div>
  )
}


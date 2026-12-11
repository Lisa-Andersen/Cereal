import type { FilterCriteria } from './filtering.types'


export type ModalProps = {
  initialCriteria: FilterCriteria | null
  isOpen: boolean
  onClose: () => void
  availableManufacturerIds: number[]
  onSet: (criteria: FilterCriteria) => void
}

export type FilterCriteria = {
  name: string
  manufacturerIds: number[]
  hot: boolean
}

export type ModalProps = {
  isOpen: boolean
  onClose: () => void
}

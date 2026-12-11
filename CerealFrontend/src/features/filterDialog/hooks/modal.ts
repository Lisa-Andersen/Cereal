import { useState } from 'react'

export function useModal() {
  const [isOpen, setIsOpen] = useState(false)

  const openFilterDialog = () => setIsOpen(true)
  const closeFilterDialog = () => setIsOpen(false)

  return { isOpen, openFilterDialog, closeFilterDialog }
}
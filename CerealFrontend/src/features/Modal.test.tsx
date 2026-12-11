import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { FilterCriteria } from './filterDialog/filtering.types'
import { Modal } from './filterDialog/components/Modal'

afterEach(cleanup)

describe('Modal', () => {
  it('submits the criteria when Set is clicked', () => {
    const onSet = vi.fn<(criteria: FilterCriteria) => void>()
    const onClose = vi.fn()

    render(
      <Modal
        isOpen
        initialCriteria={null}
        onClose={onClose}
        onSet={onSet}
        availableManufacturerIds={[2, 3]}
      />,
    )

    fireEvent.change(screen.getByRole('textbox', { name: 'Name contains' }), {
      target: { value: 'Oat' },
    })
    fireEvent.change(screen.getByLabelText('Manufacturer'), {
      target: { value: '2' },
    })
    fireEvent.click(screen.getByRole('checkbox', { name: 'Hot cereal' }))
    fireEvent.click(screen.getByRole('button', { name: 'Set' }))

    expect(onSet).toHaveBeenCalledWith({
      nameSubstring: 'Oat',
      manufacturerIds: [2],
      hot: true,
    })
  })

  it('does not submit changes when the backdrop is clicked', () => {
    const onSet = vi.fn<(criteria: FilterCriteria) => void>()
    const onClose = vi.fn()
    const initialCriteria: FilterCriteria = {
      nameSubstring: 'Oat',
      manufacturerIds: [2],
      hot: false,
    }

    render(
      <Modal
        isOpen
        initialCriteria={initialCriteria}
        onClose={onClose}
        onSet={onSet}
        availableManufacturerIds={[2, 3]}
      />,
    )

    fireEvent.change(screen.getByRole('textbox', { name: 'Name contains' }), {
      target: { value: 'Corn' },
    })
    fireEvent.change(screen.getByLabelText('Manufacturer'), {
      target: { value: '3' },
    })
    fireEvent.click(screen.getByRole('checkbox', { name: 'Hot cereal' }))

    const backdrop = screen.getByRole('dialog').parentElement
    if (!backdrop) throw new Error('Expected the dialog to have a backdrop')
    fireEvent.mouseDown(backdrop)

    expect(onSet).not.toHaveBeenCalled()
    expect(
      (screen.getByRole('textbox', { name: 'Name contains' }) as HTMLInputElement)
        .value,
    ).toBe('Oat')
    expect(
      (screen.getByLabelText('Manufacturer') as HTMLSelectElement).value,
    ).toBe('2')
  })
})
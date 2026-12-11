import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

afterEach(cleanup)

describe('App filter dialog', () => {
 it('saves criteria with Set and discards changes dismissed by clicking outside', () => {
  render(<App />)

  const openButton = screen.getByRole('button', { name: 'Set a filter' })
  const nameInput = () =>
    screen.getByRole('textbox', { name: 'Name contains' }) as HTMLInputElement
  const manufacturerSelect = () =>
    screen.getByLabelText('Manufacturer') as HTMLSelectElement
  const hotCheckbox = () =>
    screen.getByRole('checkbox', { name: 'Hot cereal' }) as HTMLInputElement

  fireEvent.click(openButton)
  fireEvent.change(nameInput(), { target: { value: 'Oat' } })
  fireEvent.change(manufacturerSelect(), { target: { value: '2' } })
  fireEvent.click(hotCheckbox())
  fireEvent.click(screen.getByRole('button', { name: 'Set' }))

  // Make different edits, then dismiss without pressing Set.
  fireEvent.click(openButton)
  fireEvent.change(nameInput(), { target: { value: 'Corn' } })
  fireEvent.change(manufacturerSelect(), { target: { value: '3' } })
  fireEvent.click(hotCheckbox())

  const dialog = screen.getByRole('dialog', { name: 'Set a filter' })
  const backdrop = dialog.parentElement
  if (!backdrop) {
    throw new Error('Expected the dialog to be inside its backdrop')
  }

  fireEvent.mouseDown(backdrop)

  fireEvent.click(openButton)
  expect(nameInput().value).toBe('Oat')
  expect(manufacturerSelect().value).toBe('2')
  expect(hotCheckbox().checked).toBe(true)
})
})

import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

afterEach(cleanup)

describe('App filter dialog', () => {
  it('opens from the filter button and closes from the dialog', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Set a filter' }))
    expect(screen.getByRole('dialog', { name: 'Set a filter' })).toBeTruthy()

    const dialog = screen.getByRole('dialog', { name: 'Set a filter' })
    fireEvent.mouseDown(dialog.parentElement!)
    expect(screen.queryByRole('dialog')).toBeNull()  
  })
})

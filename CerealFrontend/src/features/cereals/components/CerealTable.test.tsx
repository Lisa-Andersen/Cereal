import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { CerealTable } from './CerealTable'
import type { CerealProduct } from '../types'

afterEach(cleanup)

const product: CerealProduct = {
  id: 1,
  name: 'Test Cereal',
  manufacturerId: 2,
  hot: false,
  calories: 110,
  protein: 2,
  fat: 1,
  sodium: 180,
  fiber: 1,
  carbo: 22,
  sugars: 3,
  potass: 60,
  vitamins: 25,
  shelf: 3,
  weight: 1,
  cups: 0.75,
  rating: 50,
}

describe('CerealTable', () => {
  // Confirms a product row displays its calories and Hot/Cold type.
  it('renders product data in a table', () => {
    render(<CerealTable products={[product]} />)

    const table = screen.getByRole('table', { name: 'Cereal products' })
    const row = within(table).getByRole('row', { name: /Test Cereal/ })

    expect(within(row).getByRole('cell', { name: '110' })).toBeTruthy()
    expect(within(row).getByRole('cell', { name: 'Cold' })).toBeTruthy()
  })

  // Confirms an empty product list gives users an accessible status message.
  it('shows an empty state when there are no products', () => {
    render(<CerealTable products={[]} />)

    expect(screen.getByRole('status').textContent).toBe('No cereal products found.')
  })
})

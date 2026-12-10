import axios from 'axios'
import type { Manufacturer } from '../manifacturers.types'

export async function getManifacturers(): Promise<Manufacturer[]> {
  const response = await axios.get<Manufacturer[]>(
    'https://localhost:7242/api/Manufacturers'
  )

  return response.data
}
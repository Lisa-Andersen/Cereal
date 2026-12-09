import axios from 'axios'
import type { CerealProduct } from '../types'

export async function getCerealProducts(): Promise<CerealProduct[]> {
  const response = await axios.get<CerealProduct[]>(
    'https://localhost:7242/api/CerealProduct'
  )

  return response.data
}
import axios from 'axios'
import type { FilterCriteria } from '../filtering.types'

export async function putCerealProducts(criteria: FilterCriteria): Promise<void> {
  await axios.put(
    'https://localhost:7242/api/CerealProduct',
    {
      substring: criteria.nameSubstring || null,
      manufacturerId: criteria.manufacturerIds[0] ?? null,
      hot: criteria.hot ? true : null,
    },
  )
}
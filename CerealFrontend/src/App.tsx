import { useEffect, useState } from 'react'
import { getCerealProducts } from './features/cereals/api/cerealsApi'
import { putCerealProducts } from './features/filterDialog/api/filterApi'
import { getManifacturers } from './features/manifacturers/api/manifacturersApi'
import { CerealTable } from './features/cereals/components/CerealTable'
import type { CerealProduct } from './features/cereals/types'
import type { FilterCriteria } from './features/filterDialog/filtering.types'
import './App.css'
import { Modal } from './features/filterDialog/components/Modal'
import { useModal } from './features/filterDialog/hooks/modal'


function App() {
  const [cerealProducts, setCerealProducts] = useState<CerealProduct[] | null>(null)
  const [isLoadingCereals, setIsLoadingCereals] = useState(false)
  const [cerealError, setCerealError] = useState<string | null>(null)
  const [availableManufacturerIds, setAvailableManufacturerIds] = useState<number[]>([])
  const [manufacturerError, setManufacturerError] = useState<string | null>(null)
  const [filterOptions, setSubmittedFilter] = useState<FilterCriteria | null>(null)

  useEffect(() => {
    let isCancelled = false

    const fetchManufacturers = async () => {
      try {
        const manufacturers = await getManifacturers()
        if (!isCancelled) {
          setAvailableManufacturerIds(
            manufacturers.map((manufacturer) => manufacturer.id),
          )
        }
      } catch (error: unknown) {
        if (!isCancelled) {
          console.error('Error fetching manufacturers:', error)
          setManufacturerError(
            error instanceof Error ? error.message : String(error),
          )
        }
      }
    }

    void fetchManufacturers()

    return () => {
      isCancelled = true
    }
  }, [])

  const fetchCerealProducts = async () => {
    setIsLoadingCereals(true)
    setCerealError(null)

    try {
      const products = await getCerealProducts()
      setCerealProducts(products)
    } catch (error: unknown) {
      console.error('Error fetching cereal products:', error)
      setCerealError(error instanceof Error ? error.message : String(error))
    } finally {
      setIsLoadingCereals(false)
    }
  }

  const setFilter = (criteria: FilterCriteria) => {
    setSubmittedFilter(criteria)
    setCerealError(null)

    void putCerealProducts(criteria).catch((error: unknown) => {
      console.error('Error setting cereal filter:', error)
      setCerealError(error instanceof Error ? error.message : String(error))
    })
  }

  const filterDialog = useModal()

  return (
    <>
      <section id="center">
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="button"
          onClick={() => filterDialog.openFilterDialog()}
        >
          Set a filter
        </button>
        {manufacturerError && (
          <p role="alert">Could not load manufacturers: {manufacturerError}</p>
        )}
        <Modal
          isOpen={filterDialog.isOpen}
          onClose={filterDialog.closeFilterDialog}
          availableManufacturerIds={availableManufacturerIds}
          initialCriteria={filterOptions}
          onSet={setFilter}
        />

        <button
          type="button"
          className="button"
          onClick={fetchCerealProducts}
          disabled={isLoadingCereals}
        >
          {isLoadingCereals ? 'Loading cereals...' : 'Refresh cereal products'}
        </button>
        {cerealError && <p role="alert">Could not load cereals: {cerealError}</p>}
        {cerealProducts !== null && <CerealTable products={cerealProducts} />}
      </section>
    </>
  )
}

export default App

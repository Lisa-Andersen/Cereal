import { useState } from 'react'
import { getCerealProducts } from './features/cereals/api/cerealsApi'
import { CerealTable } from './features/cereals/components/CerealTable'
import type { CerealProduct } from './features/cereals/types'
import './App.css'
import { Modal } from './features/filterDialog/components/Modal'
import { useModal } from './features/filterDialog/hooks/modal'

function App() {
  const [count, setCount] = useState(0)
  const [cerealProducts, setCerealProducts] = useState<CerealProduct[] | null>(null)
  const [isLoadingCereals, setIsLoadingCereals] = useState(false)
  const [cerealError, setCerealError] = useState<string | null>(null)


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
          onClick={() => filterDialog.openFilterDialog()}
        >
          Set a filter
        </button>
        <Modal
          isOpen={filterDialog.isOpen}
          onClose={filterDialog.closeFilterDialog}
        />

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
        <button
          type="button"
          className="counter"
          onClick={fetchCerealProducts}
          disabled={isLoadingCereals}
        >
          {isLoadingCereals ? 'Loading cereals...' : 'Get cereal products'}
        </button>
        {cerealError && <p role="alert">Could not load cereals: {cerealError}</p>}
        {cerealProducts !== null && <CerealTable products={cerealProducts} />}
      </section>
    </>
  )
}

export default App

import axios from 'axios'
import { useState } from 'react'
import { getCerealProducts } from './features/cereals/api/cerealsApi'
import { CerealTable } from './features/cereals/components/CerealTable'
import type { CerealProduct } from './features/cereals/types'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [weatherData, setWeatherData] = useState<unknown>()
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [cerealProducts, setCerealProducts] = useState<CerealProduct[] | null>(null)
  const [isLoadingCereals, setIsLoadingCereals] = useState(false)
  const [cerealError, setCerealError] = useState<string | null>(null)

  const fetchData = async () => {
    setIsLoading(true)
    setErrorMessage(null)
    setWeatherData(undefined)

    try {
      const response = await axios.get<unknown>('https://localhost:7242/weatherforecast')
      setWeatherData(response.data)
    } catch (error: unknown) {
      console.error('Error fetching data:', error)
      setErrorMessage(error instanceof Error ? error.message : String(error))
    } finally {
      setIsLoading(false)
    }
  }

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
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
        <button type="button" className="counter" onClick={fetchData} disabled={isLoading}>
          {isLoading ? 'Loading forecast...' : 'Get weather forecast'}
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
        {errorMessage && <p role="alert">Could not load forecast: {errorMessage}</p>}
        {weatherData !== undefined && (
          <pre className="backend-output" aria-live="polite">
            {JSON.stringify(weatherData, null, 2)}
          </pre>
        )}
      </section>
    </>
  )
}

export default App

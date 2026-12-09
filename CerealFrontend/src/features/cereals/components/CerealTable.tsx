import type { CerealProduct } from '../types'

type CerealTableProps = {
  products: CerealProduct[]
}

export function CerealTable({ products }: CerealTableProps) {
  if (products.length === 0) {
    return <p role="status">No cereal products found.</p>
  }

  return (
    <div className="cereal-table-scroll" role="region" aria-label="Cereal products" tabIndex={0}>
      <table className="cereal-table">
        <caption>Cereal products</caption>
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Name</th>
            <th scope="col">Manufacturer ID</th>
            <th scope="col">Type</th>
            <th scope="col">Calories</th>
            <th scope="col">Protein</th>
            <th scope="col">Fat</th>
            <th scope="col">Sodium</th>
            <th scope="col">Fiber</th>
            <th scope="col">Carbohydrates</th>
            <th scope="col">Sugars</th>
            <th scope="col">Potassium</th>
            <th scope="col">Vitamins</th>
            <th scope="col">Shelf</th>
            <th scope="col">Weight</th>
            <th scope="col">Cups</th>
            <th scope="col">Rating</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <th scope="row">{product.name}</th>
              <td>{product.manufacturerId}</td>
              <td>{product.hot ? 'Hot' : 'Cold'}</td>
              <td>{product.calories}</td>
              <td>{product.protein}</td>
              <td>{product.fat}</td>
              <td>{product.sodium}</td>
              <td>{product.fiber}</td>
              <td>{product.carbo}</td>
              <td>{product.sugars}</td>
              <td>{product.potass}</td>
              <td>{product.vitamins}</td>
              <td>{product.shelf}</td>
              <td>{product.weight}</td>
              <td>{product.cups}</td>
              <td>{product.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

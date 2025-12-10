import { useState, useEffect } from 'react'
import HelloTailwind from './components/hellotailwind'
import productService from './services/productService'

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    loadProducts()

  }, [])

  const loadProducts = async () => {
    try {
      const data = await productService.getAll()
      setProducts(productsResponse)
      printProducts(productsResponse)
    } catch (error) {
      console.log(`Error loading products: ${error}`)
      throw error
    }
  }

  async function printProducts(products) {
    products.forEach(product => {
      console.log(`${product.name} cuesta: $${product.price}`)
    }
  )
}
  return <>
    <HelloTailwind />
  </>
  
} 
export default App

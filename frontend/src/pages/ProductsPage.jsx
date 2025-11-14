import ProductList from '../components/products/ProductList'

const ProductsPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Our Products</h1>
      <ProductList />
    </div>
  )
}

export default ProductsPage

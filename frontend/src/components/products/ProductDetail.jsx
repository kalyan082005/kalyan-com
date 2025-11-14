import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { CartContext } from '../../context/CartContext'
import { formatPrice } from '../../utils/helpers'

const ProductDetail = ({ product }) => {
  const navigate = useNavigate()
  const { addToCart } = useContext(CartContext)
  const [quantity, setQuantity] = useState(1)

  const handleAddToCart = () => {
    addToCart(product, quantity)
    // Optional: Show success message or redirect
  }

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value)
    if (value > 0) {
      setQuantity(value)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="md:flex">
        <div className="md:w-1/2 bg-gray-200 flex items-center justify-center p-8">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="max-w-full max-h-96 object-contain"
            />
          ) : (
            <span className="text-gray-400 text-9xl">📦</span>
          )}
        </div>
        
        <div className="md:w-1/2 p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.name}</h1>
          
          {product.category && (
            <span className="inline-block bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm mb-4">
              {product.category}
            </span>
          )}
          
          <p className="text-4xl font-bold text-primary mb-6">
            {formatPrice(product.price)}
          </p>
          
          <p className="text-gray-600 mb-6 leading-relaxed">
            {product.description}
          </p>
          
          {product.stock !== undefined && (
            <p className="text-sm text-gray-500 mb-4">
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </p>
          )}
          
          <div className="flex items-center gap-4 mb-6">
            <label htmlFor="quantity" className="text-gray-700 font-medium">
              Quantity:
            </label>
            <input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={handleQuantityChange}
              className="w-20 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 bg-primary text-white px-6 py-3 rounded-md hover:bg-blue-600 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
            
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors font-medium"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail

import { formatPrice } from '../../utils/helpers'

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const { product, quantity } = item
  const subtotal = product.price * quantity

  const handleIncrement = () => {
    onUpdateQuantity(product.id, quantity + 1)
  }

  const handleDecrement = () => {
    if (quantity > 1) {
      onUpdateQuantity(product.id, quantity - 1)
    }
  }

  const handleRemove = () => {
    onRemove(product.id)
  }

  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-md">
      <div className="w-20 h-20 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover rounded"
          />
        ) : (
          <span className="text-gray-400 text-2xl">📦</span>
        )}
      </div>

      <div className="flex-1">
        <h3 className="font-semibold text-gray-800">{product.name}</h3>
        <p className="text-sm text-gray-600">{formatPrice(product.price)}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={handleDecrement}
          className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded transition-colors"
        >
          -
        </button>
        <span className="w-12 text-center font-medium">{quantity}</span>
        <button
          onClick={handleIncrement}
          className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded transition-colors"
        >
          +
        </button>
      </div>

      <div className="text-right">
        <p className="font-bold text-gray-800">{formatPrice(subtotal)}</p>
      </div>

      <button
        onClick={handleRemove}
        className="text-red-500 hover:text-red-700 transition-colors p-2"
        title="Remove item"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </button>
    </div>
  )
}

export default CartItem

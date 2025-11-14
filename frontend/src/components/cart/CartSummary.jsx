import { formatPrice } from '../../utils/helpers'

const CartSummary = ({ totalPrice, totalItems }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Summary</h2>
      
      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-gray-600">
          <span>Items ({totalItems})</span>
          <span>{formatPrice(totalPrice)}</span>
        </div>
        
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span>Free</span>
        </div>
        
        <div className="border-t pt-3 flex justify-between text-xl font-bold text-gray-800">
          <span>Total</span>
          <span>{formatPrice(totalPrice)}</span>
        </div>
      </div>
      
      <button className="w-full bg-primary text-white py-3 px-4 rounded-md hover:bg-blue-600 transition-colors font-medium">
        Proceed to Checkout
      </button>
      
      <p className="text-xs text-gray-500 text-center mt-4">
        Checkout functionality coming soon
      </p>
    </div>
  )
}

export default CartSummary

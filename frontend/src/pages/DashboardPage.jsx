import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import ProductList from '../components/products/ProductList'
import Footer from '../components/common/Footer'

const DashboardPage = () => {
  const { user } = useAuth()
  const { totalItems } = useContext(CartContext)

  return (
    <div>
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.name}! 👋</h1>
          <p className="text-xl">
            Ready to shop? Browse our latest products below
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <div className="text-4xl mr-4">🛒</div>
              <div>
                <p className="text-gray-600 text-sm">Items in Cart</p>
                <p className="text-3xl font-bold text-primary">{totalItems}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <div className="text-4xl mr-4">📦</div>
              <div>
                <p className="text-gray-600 text-sm">Browse Products</p>
                <Link to="/products" className="text-primary font-semibold hover:underline">
                  View All →
                </Link>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <div className="text-4xl mr-4">👤</div>
              <div>
                <p className="text-gray-600 text-sm">Account</p>
                <p className="text-lg font-semibold">{user?.email}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Products Section */}
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Featured Products</h2>
        <ProductList />
      </div>

      <Footer />
    </div>
  )
}

export default DashboardPage

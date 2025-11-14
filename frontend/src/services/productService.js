import api from './api'
import { API_ENDPOINTS } from '../utils/constants'

// Get all products
export const getAllProducts = async () => {
  const response = await api.get(API_ENDPOINTS.PRODUCTS)
  return response.data
}

// Get product by ID
export const getProductById = async (id) => {
  const response = await api.get(API_ENDPOINTS.PRODUCT_BY_ID(id))
  return response.data
}

// Search products (optional)
export const searchProducts = async (query) => {
  const response = await api.get(`${API_ENDPOINTS.SEARCH_PRODUCTS}?q=${query}`)
  return response.data
}

import api from './api'
import { API_ENDPOINTS } from '../utils/constants'

// Signup new user
export const signup = async (name, email, password) => {
  const response = await api.post(API_ENDPOINTS.SIGNUP, {
    name,
    email,
    password,
  })
  return response.data
}

// Login user
export const login = async (email, password) => {
  const response = await api.post(API_ENDPOINTS.LOGIN, {
    email,
    password,
  })
  return response.data
}

// Get current user
export const getCurrentUser = async () => {
  const response = await api.get(API_ENDPOINTS.ME)
  return response.data
}

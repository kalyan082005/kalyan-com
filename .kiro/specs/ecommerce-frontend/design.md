# Ecommerce Frontend Design Document

## Overview

This document describes the architecture and design for a modern ecommerce frontend application built with React. The application will provide user authentication, product browsing, and shopping cart functionality, integrating with an external Spring Boot backend API and SQL database.

### Technology Stack

- **Framework**: React 18+ with functional components and hooks
- **Routing**: React Router v6 for client-side navigation
- **State Management**: React Context API for global state (auth, cart)
- **HTTP Client**: Axios for API communication
- **UI Framework**: Tailwind CSS for modern, responsive styling
- **Form Handling**: React Hook Form for form validation
- **Build Tool**: Vite for fast development and optimized builds

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────┐
│         Frontend Application            │
│  (React + Tailwind CSS + Vite)         │
│                                         │
│  ┌──────────────────────────────────┐  │
│  │     Presentation Layer           │  │
│  │  (Pages & Components)            │  │
│  └──────────────────────────────────┘  │
│                 ↓                       │
│  ┌──────────────────────────────────┐  │
│  │     State Management Layer       │  │
│  │  (Context API)                   │  │
│  └──────────────────────────────────┘  │
│                 ↓                       │
│  ┌──────────────────────────────────┐  │
│  │     Service Layer                │  │
│  │  (API Client - Axios)            │  │
│  └──────────────────────────────────┘  │
└─────────────────────────────────────────┘
                 ↓ HTTP/REST
┌─────────────────────────────────────────┐
│      Spring Boot Backend (STS-4)        │
│                                         │
│  ┌──────────────────────────────────┐  │
│  │     REST API Controllers         │  │
│  └──────────────────────────────────┘  │
│                 ↓                       │
│  ┌──────────────────────────────────┐  │
│  │     Business Logic Layer         │  │
│  └──────────────────────────────────┘  │
│                 ↓                       │
│  ┌──────────────────────────────────┐  │
│  │     Data Access Layer (JPA)      │  │
│  └──────────────────────────────────┘  │
└─────────────────────────────────────────┘
                 ↓
┌─────────────────────────────────────────┐
│         SQL Database                    │
│      (MySQL/PostgreSQL)                 │
└─────────────────────────────────────────┘
```

### Project Structure

```
ecommerce-frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Button.jsx
│   │   │   └── LoadingSpinner.jsx
│   │   ├── auth/
│   │   │   ├── LoginForm.jsx
│   │   │   └── SignupForm.jsx
│   │   ├── products/
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductList.jsx
│   │   │   └── ProductDetail.jsx
│   │   └── cart/
│   │       ├── CartItem.jsx
│   │       └── CartSummary.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   ├── ProductsPage.jsx
│   │   ├── ProductDetailPage.jsx
│   │   └── CartPage.jsx
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── CartContext.jsx
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── productService.js
│   │   └── cartService.js
│   ├── utils/
│   │   ├── constants.js
│   │   └── helpers.js
│   ├── hooks/
│   │   └── useAuth.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Components and Interfaces

### 1. Authentication System

#### AuthContext
Manages global authentication state and provides auth methods to the application.

**State:**
- `user`: Current authenticated user object (null if not logged in)
- `token`: JWT authentication token
- `loading`: Boolean indicating auth check in progress

**Methods:**
- `login(email, password)`: Authenticates user and stores token
- `signup(name, email, password)`: Registers new user
- `logout()`: Clears user session and token
- `checkAuth()`: Validates existing token on app load

#### LoginForm Component
Renders the login form with email and password fields.

**Props:** None

**Features:**
- Form validation (email format, required fields)
- Error message display
- Loading state during authentication
- Link to signup page

#### SignupForm Component
Renders the registration form.

**Props:** None

**Features:**
- Form validation (email, password strength, name required)
- Password confirmation field
- Error message display
- Link to login page

### 2. Product System

#### ProductService
Handles all product-related API calls.

**Methods:**
- `getAllProducts()`: Fetches all products from backend
- `getProductById(id)`: Fetches single product details
- `searchProducts(query)`: Searches products by keyword

#### ProductCard Component
Displays product summary in grid/list view.

**Props:**
- `product`: Product object with id, name, price, image, description

**Features:**
- Product image display
- Price formatting
- "Add to Cart" button
- Click to view details

#### ProductDetail Component
Shows full product information on detail page.

**Props:**
- `product`: Complete product object

**Features:**
- Large product image
- Full description
- Quantity selector
- Add to cart functionality
- Back to products button

### 3. Shopping Cart System

#### CartContext
Manages global cart state.

**State:**
- `items`: Array of cart items with product and quantity
- `totalItems`: Total number of items in cart
- `totalPrice`: Calculated total price

**Methods:**
- `addToCart(product, quantity)`: Adds item to cart
- `removeFromCart(productId)`: Removes item from cart
- `updateQuantity(productId, quantity)`: Updates item quantity
- `clearCart()`: Empties the cart

#### CartItem Component
Displays individual cart item with controls.

**Props:**
- `item`: Cart item object
- `onUpdateQuantity`: Callback for quantity changes
- `onRemove`: Callback for item removal

**Features:**
- Product thumbnail
- Quantity controls (+/- buttons)
- Remove button
- Subtotal calculation

#### CartSummary Component
Shows cart totals and checkout button.

**Props:**
- `totalPrice`: Total cart value
- `totalItems`: Total item count

**Features:**
- Itemized price breakdown
- Total price display
- Checkout button (placeholder for future implementation)

### 4. Navigation System

#### Navbar Component
Main navigation bar displayed on all pages.

**Features:**
- Logo/brand name
- Navigation links (Home, Products, Cart)
- Cart icon with item count badge
- Login/Logout button based on auth state
- Responsive mobile menu

#### ProtectedRoute Component
Wrapper component for routes requiring authentication.

**Props:**
- `children`: Child components to render if authenticated

**Behavior:**
- Redirects to login if user not authenticated
- Renders children if authenticated

## Data Models

### Frontend Data Models

#### User Model
```javascript
{
  id: number,
  name: string,
  email: string,
  token: string  // JWT token from backend
}
```

#### Product Model
```javascript
{
  id: number,
  name: string,
  description: string,
  price: number,
  imageUrl: string,
  category: string,
  stock: number
}
```

#### CartItem Model
```javascript
{
  product: Product,
  quantity: number
}
```

### Backend API Endpoints (Expected)

The frontend expects the following REST API endpoints from the Spring Boot backend:

#### Authentication Endpoints
- `POST /api/auth/signup` - Register new user
  - Request: `{ name, email, password }`
  - Response: `{ id, name, email, token }`

- `POST /api/auth/login` - Authenticate user
  - Request: `{ email, password }`
  - Response: `{ id, name, email, token }`

- `GET /api/auth/me` - Get current user (requires auth token)
  - Headers: `Authorization: Bearer {token}`
  - Response: `{ id, name, email }`

#### Product Endpoints
- `GET /api/products` - Get all products
  - Response: `[ { id, name, description, price, imageUrl, category, stock } ]`

- `GET /api/products/{id}` - Get product by ID
  - Response: `{ id, name, description, price, imageUrl, category, stock }`

- `GET /api/products/search?q={query}` - Search products
  - Response: `[ { id, name, description, price, imageUrl, category, stock } ]`

#### Cart Endpoints (Optional - can be frontend-only initially)
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/remove/{productId}` - Remove from cart
- `GET /api/cart` - Get user's cart

### Backend Database Schema (Reference)

The SQL database should include these tables:

#### users table
```sql
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### products table
```sql
CREATE TABLE products (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url VARCHAR(500),
  category VARCHAR(100),
  stock INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### cart_items table (optional)
```sql
CREATE TABLE cart_items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  product_id BIGINT NOT NULL,
  quantity INT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);
```

## Error Handling

### API Error Handling

**Axios Interceptor Strategy:**
- Configure global error interceptor in `api.js`
- Handle 401 (Unauthorized) by clearing auth and redirecting to login
- Handle 403 (Forbidden) with appropriate error message
- Handle 404 (Not Found) with user-friendly message
- Handle 500 (Server Error) with generic error message
- Network errors display connectivity message

**Error Display:**
- Toast notifications for temporary errors
- Inline error messages for form validation
- Error boundary component for unexpected React errors

### Form Validation

- Client-side validation before API calls
- Email format validation using regex
- Password strength requirements (min 8 characters)
- Required field validation
- Display validation errors below form fields

## Testing Strategy

### Unit Testing
- Test individual components in isolation
- Test context providers and custom hooks
- Test service functions with mocked API calls
- Use React Testing Library for component tests
- Use Vitest as test runner

### Integration Testing
- Test user flows (login → browse → add to cart)
- Test API integration with mock server
- Test routing and navigation
- Test protected route behavior

### Manual Testing Checklist
- Responsive design on different screen sizes
- Form validation and error handling
- Authentication flow (signup, login, logout)
- Product browsing and detail views
- Cart operations (add, update, remove)
- API error scenarios
- Browser compatibility (Chrome, Firefox, Safari)

## UI/UX Design Guidelines

### Color Scheme
- Primary: Blue (#3B82F6) for CTAs and links
- Secondary: Gray (#6B7280) for text
- Success: Green (#10B981) for success messages
- Error: Red (#EF4444) for errors
- Background: White (#FFFFFF) and Light Gray (#F9FAFB)

### Typography
- Font Family: Inter or System UI fonts
- Headings: Bold, larger sizes (text-2xl to text-4xl)
- Body: Regular weight, readable size (text-base)
- Buttons: Medium weight, uppercase for emphasis

### Spacing and Layout
- Consistent padding and margins using Tailwind spacing scale
- Card-based layout for products
- Maximum content width for readability (max-w-7xl)
- Grid layout for product listings (responsive columns)

### Interactive Elements
- Hover effects on buttons and cards
- Loading spinners for async operations
- Smooth transitions for state changes
- Clear focus states for accessibility

## Performance Considerations

- Lazy load product images
- Implement pagination or infinite scroll for product lists
- Memoize expensive computations with useMemo
- Debounce search input
- Code splitting for route-based chunks
- Optimize bundle size with tree shaking

## Security Considerations

- Store JWT token in httpOnly cookie or secure localStorage
- Implement CSRF protection if using cookies
- Sanitize user inputs to prevent XSS
- Use HTTPS for all API communication
- Implement rate limiting on backend
- Password hashing on backend (bcrypt)
- Validate all inputs on both frontend and backend

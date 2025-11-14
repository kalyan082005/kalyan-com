# 🔐 Authentication Flow - Complete Setup

## Overview

Your ecommerce platform now has a complete authentication system where users MUST login/signup before accessing any features.

---

## 🎯 User Flow

### 1. **First Visit** → Login Page
- User opens `http://localhost:3000`
- Automatically redirected to `/login`
- Sees login form

### 2. **New User** → Signup
- Click "Sign up" link
- Fill form: Name, Email, Password, Confirm Password
- Submit → Account created
- Automatically logged in
- Redirected to Dashboard

### 3. **Existing User** → Login
- Enter Email and Password
- Submit → Authenticated
- Redirected to Dashboard

### 4. **After Login** → Dashboard
- Welcome message with user's name
- Quick stats (cart items, account info)
- Featured products
- Full navigation access

### 5. **Logout**
- Click "Logout" button in navbar
- Session cleared
- Redirected back to Login page

---

## 📱 Frontend Structure

### Public Routes (No Authentication Required):
- `/login` - Login page
- `/signup` - Signup page

### Protected Routes (Authentication Required):
- `/` or `/dashboard` - Dashboard (landing page after login)
- `/products` - All products page
- `/products/:id` - Product detail page
- `/cart` - Shopping cart page

### Route Protection:
- All protected routes wrapped with `<ProtectedRoute>`
- If not authenticated → Redirect to `/login`
- If authenticated → Show requested page

---

## 🔧 Backend API Endpoints

### Authentication:

**POST** `/api/auth/signup`
```json
Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**POST** `/api/auth/login`
```json
Request:
{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## 💾 Database (MySQL)

### Users Table:
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,  -- Encrypted with BCrypt
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Sample User (for testing):
After signup, users are stored in the database with encrypted passwords.

---

## 🔑 Authentication Mechanism

### JWT (JSON Web Token):
1. User logs in with email/password
2. Backend validates credentials
3. Backend generates JWT token
4. Token sent to frontend
5. Frontend stores token in localStorage
6. Frontend sends token with every API request
7. Backend validates token for protected endpoints

### Token Storage:
- **Location**: `localStorage` (key: `auth_token`)
- **Expiration**: 24 hours (86400000 ms)
- **Auto-clear**: On logout or invalid token

---

## 🎨 UI Components

### Login Page:
- Email input (validated)
- Password input
- "Login" button
- Link to Signup page
- Error message display
- Loading state

### Signup Page:
- Name input
- Email input (validated)
- Password input (min 8 characters)
- Confirm Password input
- "Sign Up" button
- Link to Login page
- Error message display
- Loading state

### Dashboard Page:
- Welcome message with user name
- Quick stats cards:
  - Cart items count
  - Browse products link
  - Account email
- Featured products grid
- Full navigation access

### Navbar (After Login):
- Dashboard link
- Products link
- Cart link (with item count badge)
- User name display
- Logout button

---

## 🧪 Testing the Flow

### Test 1: New User Signup
1. Open `http://localhost:3000`
2. Should redirect to `/login`
3. Click "Sign up"
4. Fill form:
   - Name: Test User
   - Email: test@example.com
   - Password: password123
   - Confirm: password123
5. Click "Sign Up"
6. Should redirect to Dashboard
7. See "Welcome back, Test User!"

### Test 2: Existing User Login
1. Go to `http://localhost:3000/login`
2. Enter:
   - Email: test@example.com
   - Password: password123
3. Click "Login"
4. Should redirect to Dashboard

### Test 3: Protected Routes
1. Logout (click Logout button)
2. Try to access `http://localhost:3000/products`
3. Should redirect to `/login`
4. Login again
5. Now can access `/products`

### Test 4: Logout
1. While logged in, click "Logout"
2. Should redirect to `/login`
3. Try accessing `/dashboard`
4. Should redirect to `/login`

---

## 🔒 Security Features

### Frontend:
- ✅ Password validation (min 8 characters)
- ✅ Email format validation
- ✅ Password confirmation match
- ✅ Protected routes
- ✅ Auto-redirect if not authenticated
- ✅ Token stored securely
- ✅ Auto-logout on invalid token

### Backend:
- ✅ Password encryption (BCrypt)
- ✅ JWT token generation
- ✅ Token validation
- ✅ Email uniqueness check
- ✅ CORS configuration
- ✅ Session stateless (JWT)

### Database:
- ✅ Passwords encrypted (never stored plain text)
- ✅ Email unique constraint
- ✅ Timestamps for audit

---

## 📂 File Structure

```
frontend/src/
├── pages/
│   ├── LoginPage.jsx          # Login form page
│   ├── SignupPage.jsx         # Signup form page
│   ├── DashboardPage.jsx      # Dashboard (after login)
│   ├── ProductsPage.jsx       # Products listing
│   ├── ProductDetailPage.jsx  # Single product
│   └── CartPage.jsx           # Shopping cart
├── components/
│   ├── auth/
│   │   ├── LoginForm.jsx      # Login form component
│   │   └── SignupForm.jsx     # Signup form component
│   └── common/
│       ├── Navbar.jsx         # Navigation bar
│       └── ProtectedRoute.jsx # Route protection wrapper
├── context/
│   ├── AuthContext.jsx        # Authentication state
│   └── CartContext.jsx        # Cart state
├── services/
│   ├── api.js                 # Axios instance
│   └── authService.js         # Auth API calls
└── App.jsx                    # Main routing

backend/src/main/java/com/ecommerce/backend/
├── controller/
│   └── AuthController.java    # /api/auth endpoints
├── service/
│   └── AuthService.java       # Auth business logic
├── repository/
│   └── UserRepository.java    # Database access
├── entity/
│   └── User.java              # User model
├── dto/
│   ├── LoginRequest.java      # Login DTO
│   ├── SignupRequest.java     # Signup DTO
│   └── AuthResponse.java      # Auth response DTO
├── util/
│   └── JwtUtil.java           # JWT token handling
└── config/
    └── SecurityConfig.java    # Security configuration
```

---

## 🚀 Running the Complete System

### 1. Start MySQL:
- Ensure MySQL is running
- Database `ecommerce_db` exists
- Tables created

### 2. Start Backend:
```bash
cd ecommerce-backend
mvn spring-boot:run
```
Backend runs on: `http://localhost:8083`

### 3. Start Frontend:
```bash
cd frontend
npm run dev
```
Frontend runs on: `http://localhost:3000`

### 4. Test:
1. Open `http://localhost:3000`
2. Should see Login page
3. Create account or login
4. Access Dashboard

---

## ✅ Complete Authentication Checklist

- [x] Login page created
- [x] Signup page created
- [x] Dashboard page created
- [x] Route protection implemented
- [x] JWT authentication working
- [x] Password encryption (BCrypt)
- [x] Token storage (localStorage)
- [x] Auto-redirect to login
- [x] Logout functionality
- [x] User session persistence
- [x] Error handling
- [x] Form validation
- [x] Database user table
- [x] Backend API endpoints
- [x] Frontend-backend integration

---

## 🎉 Your App Flow:

1. **User visits app** → Login Page
2. **New user** → Signup → Dashboard
3. **Existing user** → Login → Dashboard
4. **Authenticated** → Access all features
5. **Logout** → Back to Login Page

**Perfect authentication flow implemented!** 🔐✨

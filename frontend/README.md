# Ecommerce Frontend

A modern ecommerce platform frontend built with React, Vite, and Tailwind CSS.

## Features

- 🔐 User authentication (Sign up / Login)
- 🛍️ Product browsing and search
- 🛒 Shopping cart management
- 📱 Responsive design for all devices
- 🎨 Modern UI with Tailwind CSS
- ⚡ Fast development with Vite

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **React Hook Form** - Form handling and validation

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on `http://localhost:8083`

## Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional):
```bash
cp .env.example .env
```

Edit `.env` if your backend runs on a different URL:
```
VITE_API_BASE_URL=http://localhost:8083/api
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Building for Production

```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── auth/       # Authentication components
│   │   ├── cart/       # Shopping cart components
│   │   ├── common/     # Common UI components
│   │   └── products/   # Product components
│   ├── context/        # React Context providers
│   ├── hooks/          # Custom React hooks
│   ├── pages/          # Page components
│   ├── services/       # API service layer
│   ├── utils/          # Utility functions
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Backend API Requirements

The frontend expects a Spring Boot backend with the following REST API endpoints:

### Authentication Endpoints

#### POST /api/auth/signup
Register a new user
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
  "token": "jwt-token-here"
}
```

#### POST /api/auth/login
Authenticate a user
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
  "token": "jwt-token-here"
}
```

#### GET /api/auth/me
Get current authenticated user (requires Bearer token)
```json
Headers:
Authorization: Bearer {token}

Response:
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com"
}
```

### Product Endpoints

#### GET /api/products
Get all products
```json
Response:
[
  {
    "id": 1,
    "name": "Product Name",
    "description": "Product description",
    "price": 29.99,
    "imageUrl": "https://example.com/image.jpg",
    "category": "Electronics",
    "stock": 50
  }
]
```

#### GET /api/products/{id}
Get product by ID
```json
Response:
{
  "id": 1,
  "name": "Product Name",
  "description": "Product description",
  "price": 29.99,
  "imageUrl": "https://example.com/image.jpg",
  "category": "Electronics",
  "stock": 50
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| VITE_API_BASE_URL | Backend API base URL | http://localhost:8083/api |

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT

# Ecommerce Platform

A full-stack ecommerce platform with React frontend and Spring Boot backend.

> **🔥 Built with Java 21** - Uses the latest LTS version with modern features like Records, Pattern Matching, Virtual Threads, and more!

## 🚀 Features

- ✅ User Authentication (Sign up / Login)
- ✅ Product Catalog with Search
- ✅ Shopping Cart Management
- ✅ Responsive Modern UI
- ✅ RESTful API
- ✅ JWT Authentication
- ✅ MySQL/PostgreSQL Database

## 📋 What's Included

### Frontend (✅ Complete)
- **Location**: `/frontend` directory
- **Tech Stack**: React 18, Vite, Tailwind CSS, React Router, Axios
- **Status**: Fully implemented and ready to use
- **Features**:
  - Login/Signup pages with validation
  - Product listing and detail pages
  - Shopping cart with add/remove/update
  - Responsive navigation
  - Error handling
  - Protected routes

### Backend (📝 Guide Provided)
- **Location**: You'll create this using Spring Tool Suite 4
- **Tech Stack**: Java 21, Spring Boot 3.x, Spring Security, Spring Data JPA, MySQL/PostgreSQL
- **Status**: Complete step-by-step guide provided
- **Guide**: See `BACKEND_GUIDE.md`
- **Modern Features**: See `JAVA21_FEATURES.md` for Java 21 patterns

### Database (📝 Guide Provided)
- **Type**: MySQL or PostgreSQL
- **Setup**: SQL scripts provided in `BACKEND_GUIDE.md`
- **Tables**: users, products, cart_items

## 🎯 Quick Start

**Choose your path:**

### Option 1: Quick Start (Recommended)
Follow `QUICK_START.md` for a streamlined setup process.

### Option 2: Detailed Setup
1. **Database**: Follow `BACKEND_GUIDE.md` Step 2
2. **Backend**: Follow complete `BACKEND_GUIDE.md`
3. **Frontend**: See `frontend/README.md`

## 📁 Project Structure

```
ecommerce-platform/
├── frontend/                    # ✅ React frontend (COMPLETE)
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   ├── pages/              # Page components
│   │   ├── context/            # React Context (Auth, Cart)
│   │   ├── services/           # API services
│   │   └── utils/              # Helper functions
│   ├── package.json
│   └── README.md
│
├── .kiro/specs/                # Project specifications
│   └── ecommerce-frontend/
│       ├── requirements.md     # Feature requirements
│       ├── design.md           # Architecture & design
│       └── tasks.md            # Implementation tasks
│
├── BACKEND_GUIDE.md            # 📝 Complete backend tutorial
├── QUICK_START.md              # 🚀 Fast setup guide
└── README.md                   # This file
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router v6** - Routing
- **Axios** - HTTP client
- **React Hook Form** - Form handling

### Backend (You'll Build)
- **Java 21** - Latest LTS version
- **Spring Boot 3.x** - Framework
- **Spring Security** - Authentication
- **Spring Data JPA** - Database ORM
- **JWT** - Token-based auth
- **MySQL/PostgreSQL** - Database

## 📸 Screenshots

### Home Page
Modern landing page with featured products and hero section.

### Product Listing
Grid layout with product cards, images, and "Add to Cart" buttons.

### Shopping Cart
Full cart management with quantity controls and price calculations.

### Authentication
Clean login and signup forms with validation.

## 🔧 Development

### Frontend Development
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:3000`

### Backend Development
1. Open project in Spring Tool Suite 4
2. Configure `application.properties`
3. Run as Spring Boot App
4. Runs on `http://localhost:8083`

## 📚 Documentation

### Getting Started
- **Quick Start**: `QUICK_START.md` - Get everything running fast
- **Port Configuration**: `PORT_CONFIGURATION.md` - Port setup (Frontend: 3000, Backend: 8083)
- **Frontend Setup**: `frontend/README.md` - React app details

### Backend (Java 21)
- **Backend Guide**: `BACKEND_GUIDE.md` - Complete Spring Boot tutorial
- **Java 21 Summary**: `JAVA21_SUMMARY.md` - Quick Java 21 overview
- **Java 21 Features**: `JAVA21_FEATURES.md` - Deep dive into modern Java

### Specifications
- **Requirements**: `.kiro/specs/ecommerce-frontend/requirements.md`
- **Design**: `.kiro/specs/ecommerce-frontend/design.md`
- **Tasks**: `.kiro/specs/ecommerce-frontend/tasks.md`

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/search?q={query}` - Search products

See `BACKEND_GUIDE.md` for detailed API documentation.

## 🎨 Customization

### Change Colors
Edit `frontend/tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#3B82F6',  // Change this
      // ...
    }
  }
}
```

### Add Features
The codebase is structured for easy extension:
- Add new pages in `frontend/src/pages/`
- Add new components in `frontend/src/components/`
- Add new API endpoints in backend controllers

## 🐛 Troubleshooting

### Frontend Issues
- Check `frontend/README.md`
- Verify backend is running
- Check browser console for errors

### Backend Issues
- Check `BACKEND_GUIDE.md`
- Verify database connection
- Check Spring Boot logs

### Database Issues
- Ensure MySQL/PostgreSQL is running
- Verify credentials in `application.properties`
- Check database exists

## 📝 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🤝 Contributing

This is a learning project. Feel free to:
- Fork the repository
- Add new features
- Submit pull requests
- Report issues

## 🎓 Learning Resources

- [React Documentation](https://react.dev/)
- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Tailwind CSS](https://tailwindcss.com/)
- [MySQL Documentation](https://dev.mysql.com/doc/)

## ✨ What's Next?

After getting the basic platform running, consider adding:
- Order management system
- Payment gateway integration (Stripe, PayPal)
- Admin dashboard
- Product reviews and ratings
- Email notifications
- Image upload for products
- Advanced search and filters
- User profile management
- Order history
- Wishlist functionality

## 📞 Support

For questions or issues:
1. Check the documentation files
2. Review the troubleshooting sections
3. Check browser/server console logs
4. Verify all services are running

---

**Ready to start?** Head over to `QUICK_START.md` to get everything running in under an hour!

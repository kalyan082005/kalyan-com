# Quick Start Guide - Ecommerce Platform

This guide will help you get the complete ecommerce platform up and running quickly.

## Overview

The platform consists of:
- **Frontend**: React + Vite + Tailwind CSS (in `/frontend` directory)
- **Backend**: Spring Boot REST API (you'll build this)
- **Database**: MySQL or PostgreSQL (you'll set this up)

## Prerequisites Checklist

- [ ] Node.js (v16+) installed
- [ ] Java JDK 21 installed
  - Download from: https://www.oracle.com/java/technologies/downloads/#java21
  - Or use OpenJDK: https://adoptium.net/
- [ ] Spring Tool Suite 4 (STS-4) or IntelliJ IDEA
- [ ] MySQL Workbench or PostgreSQL
- [ ] Git (optional)

**Verify Java Installation:**
```bash
java -version
# Should show: java version "21.x.x"
```

## Step-by-Step Setup

### Phase 1: Database Setup (15 minutes)

1. **Install MySQL Workbench** (or use PostgreSQL)
   - Download from: https://dev.mysql.com/downloads/workbench/

2. **Create Database**
   - Open MySQL Workbench
   - Connect to your local MySQL server
   - Run the SQL scripts from `BACKEND_GUIDE.md` Step 2

3. **Verify Database**
   - Check that `ecommerce_db` database exists
   - Verify tables: `users`, `products`, `cart_items`
   - Confirm sample products are inserted

### Phase 2: Backend Setup (30 minutes)

1. **Create Spring Boot Project**
   - Follow `BACKEND_GUIDE.md` Step 1
   - Use Spring Initializr or STS-4

2. **Configure Database Connection**
   - Edit `application.properties`
   - Set your MySQL username/password
   - Configure JWT secret

3. **Add Code**
   - Copy all entity, repository, service, and controller code from `BACKEND_GUIDE.md`
   - Add JWT dependencies to `pom.xml`

4. **Run Backend**
   - Right-click project → Run As → Spring Boot App
   - Verify it starts on `http://localhost:8083`

5. **Test API**
   - Use Postman or browser
   - Test: `http://localhost:8083/api/products`
   - Should return list of products

### Phase 3: Frontend Setup (10 minutes)

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Configure Environment** (optional)
   ```bash
   cp .env.example .env
   ```
   Edit `.env` if backend is not on `localhost:8083`

3. **Start Frontend**
   ```bash
   npm run dev
   ```
   Opens at `http://localhost:3000`

### Phase 4: Test the Application (10 minutes)

1. **Open Browser**
   - Navigate to `http://localhost:3000`

2. **Test User Flow**
   - Click "Sign Up" and create an account
   - Login with your credentials
   - Browse products on home page
   - Click on a product to view details
   - Add products to cart
   - View cart

3. **Verify Backend Integration**
   - Check browser console for any errors
   - Verify API calls in Network tab
   - Check backend logs in STS-4

## Architecture Diagram

```
┌─────────────────────────────────────┐
│   Browser (localhost:3000)          │
│   React Frontend                    │
└──────────────┬──────────────────────┘
               │ HTTP/REST
               │ (Axios)
               ↓
┌─────────────────────────────────────┐
│   Spring Boot (localhost:8083)      │
│   REST API                          │
│   - /api/auth/*                     │
│   - /api/products/*                 │
└──────────────┬──────────────────────┘
               │ JDBC
               │ (JPA/Hibernate)
               ↓
┌─────────────────────────────────────┐
│   MySQL Database                    │
│   - users                           │
│   - products                        │
│   - cart_items                      │
└─────────────────────────────────────┘
```

## Default Credentials

After signup, you can use any credentials you created.

Sample products are pre-loaded in the database.

## Common Issues & Solutions

### Issue: Frontend can't connect to backend

**Solution:**
- Verify backend is running on port 8083
- Check CORS configuration in backend controllers
- Verify `.env` file has correct API URL

### Issue: Database connection failed

**Solution:**
- Ensure MySQL is running
- Check username/password in `application.properties`
- Verify database `ecommerce_db` exists

### Issue: JWT token errors

**Solution:**
- Add JWT dependencies to `pom.xml`
- Set `jwt.secret` in `application.properties`
- Restart backend after changes

### Issue: Port already in use

**Solution:**
- Backend: Change port in `application.properties`
- Frontend: Vite will auto-select next available port

### Issue: Products not displaying

**Solution:**
- Check backend logs for errors
- Verify products exist in database
- Check browser console for API errors

## Development Workflow

### Making Changes to Frontend:
1. Edit files in `frontend/src/`
2. Vite hot-reloads automatically
3. Check browser for changes

### Making Changes to Backend:
1. Edit Java files in STS-4
2. Save files (auto-compile)
3. Restart Spring Boot app if needed
4. Test API endpoints

### Database Changes:
1. Update SQL schema in MySQL Workbench
2. Update entity classes in backend
3. Restart backend
4. Test affected endpoints

## Next Steps

Once everything is working:

1. **Customize the UI**
   - Edit Tailwind classes in components
   - Change colors in `tailwind.config.js`
   - Add your logo and branding

2. **Add More Features**
   - Order management
   - Payment integration
   - User profile page
   - Product reviews
   - Admin dashboard

3. **Deploy**
   - Frontend: Vercel, Netlify, or AWS S3
   - Backend: Heroku, AWS, or DigitalOcean
   - Database: AWS RDS or managed MySQL

## Useful Commands

### Frontend:
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Backend:
```bash
mvn clean install    # Build project
mvn spring-boot:run  # Run from command line
```

### Database:
```sql
USE ecommerce_db;
SELECT * FROM products;     # View all products
SELECT * FROM users;        # View all users
```

## Getting Help

- Frontend issues: Check `frontend/README.md`
- Backend issues: Check `BACKEND_GUIDE.md`
- API documentation: See `BACKEND_GUIDE.md` Step 12

## Project Structure

```
ecommerce-platform/
├── frontend/                 # React frontend (DONE ✓)
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/                  # Spring Boot backend (YOU BUILD)
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   └── pom.xml
├── BACKEND_GUIDE.md         # Detailed backend instructions
├── QUICK_START.md           # This file
└── README.md                # Project overview
```

## Success Checklist

- [ ] MySQL database created and populated
- [ ] Backend running on port 8083
- [ ] Backend API returns products
- [ ] Frontend running on port 3000
- [ ] Can sign up new user
- [ ] Can login
- [ ] Products display on home page
- [ ] Can add items to cart
- [ ] Cart shows correct items and totals

## Congratulations! 🎉

You now have a fully functional ecommerce platform with:
- User authentication
- Product browsing
- Shopping cart
- Modern responsive UI

Happy coding!

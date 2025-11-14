# Port Configuration

## Application Ports

### Frontend
- **Port**: `3000`
- **URL**: `http://localhost:3000`
- **Technology**: React + Vite

### Backend
- **Port**: `8083`
- **URL**: `http://localhost:8083`
- **Technology**: Spring Boot (Java 21)

### Database
- **MySQL Port**: `3306` (default)
- **PostgreSQL Port**: `5432` (default)

## Configuration Files

### Backend Port Configuration

**File**: `application.properties`
```properties
server.port=8083
```

### Frontend API Configuration

**File**: `frontend/.env`
```env
VITE_API_BASE_URL=http://localhost:8083/api
```

**File**: `frontend/vite.config.js`
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8083',  // Backend port
        changeOrigin: true,
      }
    }
  }
})
```

**File**: `frontend/src/utils/constants.js`
```javascript
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8083/api'
```

## API Endpoints

All API endpoints are accessible at `http://localhost:8083/api/`

### Authentication
- `POST http://localhost:8083/api/auth/signup`
- `POST http://localhost:8083/api/auth/login`
- `GET http://localhost:8083/api/auth/me`

### Products
- `GET http://localhost:8083/api/products`
- `GET http://localhost:8083/api/products/{id}`
- `GET http://localhost:8083/api/products/search?q={query}`

## CORS Configuration

Backend allows requests from frontend:

```java
@CrossOrigin(origins = "http://localhost:3000")
```

## Testing

### Test Backend API
```bash
# Using curl
curl http://localhost:8083/api/products

# Using browser
http://localhost:8083/api/products
```

### Test Frontend
```bash
# Open in browser
http://localhost:3000
```

## Changing Ports

### Change Backend Port

Edit `application.properties`:
```properties
server.port=8084  # Or any available port
```

Then update frontend configuration:
- `frontend/.env`
- `frontend/vite.config.js`
- `frontend/src/utils/constants.js`

### Change Frontend Port

Edit `frontend/vite.config.js`:
```javascript
server: {
  port: 3001,  // Or any available port
}
```

Then update backend CORS:
```java
@CrossOrigin(origins = "http://localhost:3001")
```

## Troubleshooting

### Port Already in Use

**Backend (8083):**
```bash
# Windows
netstat -ano | findstr :8083
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8083 | xargs kill -9
```

**Frontend (3000):**
Vite will automatically try the next available port (3001, 3002, etc.)

### Connection Refused

1. Verify backend is running: `http://localhost:8083/api/products`
2. Check firewall settings
3. Verify port configuration in all files
4. Check CORS configuration

### CORS Errors

Ensure backend controllers have:
```java
@CrossOrigin(origins = "http://localhost:3000")
```

Or configure global CORS in `SecurityConfig.java`

## Production Deployment

### Environment Variables

**Frontend (.env.production):**
```env
VITE_API_BASE_URL=https://your-api-domain.com/api
```

**Backend (application-prod.properties):**
```properties
server.port=8083
# Or use environment variable
server.port=${PORT:8083}
```

### Reverse Proxy (Nginx)

```nginx
# Frontend
server {
    listen 80;
    server_name yourdomain.com;
    
    location / {
        proxy_pass http://localhost:3000;
    }
    
    location /api {
        proxy_pass http://localhost:8083;
    }
}
```

## Summary

✅ **Frontend**: Port 3000
✅ **Backend**: Port 8083
✅ **Database**: Default ports (3306 for MySQL, 5432 for PostgreSQL)
✅ **All configuration files updated**
✅ **CORS configured correctly**

Your application is ready to run with these port configurations!

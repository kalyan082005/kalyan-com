# Spring Boot Backend Guide for Ecommerce Platform

This guide will help you build the Spring Boot backend (using Spring Tool Suite 4) and set up the SQL database for the ecommerce platform.

## Prerequisites

- Java JDK 21
- Spring Tool Suite 4 (STS-4) or IntelliJ IDEA
- MySQL or PostgreSQL database
- Maven (usually included with STS-4)

## Step 1: Create Spring Boot Project

### Using Spring Tool Suite 4:

1. Open STS-4
2. Go to `File` → `New` → `Spring Starter Project`
3. Configure project:
   - Name: `ecommerce-backend`
   - Type: `Maven`
   - Packaging: `Jar`
   - Java Version: `21`
   - Group: `com.ecommerce`
   - Artifact: `backend`
   - Package: `com.ecommerce.backend`

4. Add dependencies:
   - Spring Web
   - Spring Data JPA
   - Spring Security
   - MySQL Driver (or PostgreSQL Driver)
   - Lombok
   - Validation
   - Spring Boot DevTools

5. Click `Finish`

### Using Spring Initializr (Alternative):

Visit https://start.spring.io/ and configure:
- Project: Maven
- Language: Java
- Java: 21
- Spring Boot: 3.2.x or 3.3.x (latest stable)
- Dependencies: Same as above

## Step 2: Database Setup

### MySQL Setup:

1. Install MySQL Workbench
2. Open MySQL Workbench and connect to your server
3. Create a new database:

```sql
CREATE DATABASE ecommerce_db;
USE ecommerce_db;
```

4. Create tables:

```sql
-- Users table
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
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

-- Cart items table (optional - can be frontend-only)
CREATE TABLE cart_items (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Insert sample products
INSERT INTO products (name, description, price, image_url, category, stock) VALUES
('Laptop', 'High-performance laptop for work and gaming', 999.99, 'https://via.placeholder.com/300', 'Electronics', 25),
('Smartphone', 'Latest smartphone with advanced features', 699.99, 'https://via.placeholder.com/300', 'Electronics', 50),
('Headphones', 'Wireless noise-cancelling headphones', 199.99, 'https://via.placeholder.com/300', 'Electronics', 100),
('Coffee Maker', 'Automatic coffee maker with timer', 79.99, 'https://via.placeholder.com/300', 'Home', 30),
('Running Shoes', 'Comfortable running shoes for athletes', 89.99, 'https://via.placeholder.com/300', 'Sports', 75);
```

### PostgreSQL Setup (Alternative):

```sql
CREATE DATABASE ecommerce_db;

-- Connect to the database and create tables with the same structure as above
```

## Step 3: Configure Application Properties

Edit `src/main/resources/application.properties`:

### For MySQL:

```properties
# Server Configuration
server.port=8083

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/ecommerce_db
spring.datasource.username=root
spring.datasource.password=your_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQLDialect

# JWT Configuration
jwt.secret=your-secret-key-here-make-it-long-and-secure
jwt.expiration=86400000
```

### For PostgreSQL:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/ecommerce_db
spring.datasource.username=postgres
spring.datasource.password=your_password
spring.datasource.driver-class-name=org.postgresql.Driver
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect
```

## Step 4: Create Entity Classes

### User Entity (`src/main/java/com/ecommerce/backend/entity/User.java`):

```java
package com.ecommerce.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Data
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false, unique = true)
    private String email;
    
    @Column(nullable = false)
    private String password;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
}
```

### Product Entity (`src/main/java/com/ecommerce/backend/entity/Product.java`):

```java
package com.ecommerce.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")
@Data
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    @Column(nullable = false)
    private BigDecimal price;
    
    @Column(name = "image_url")
    private String imageUrl;
    
    private String category;
    
    private Integer stock = 0;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
}
```

## Step 5: Create Repository Interfaces

### UserRepository (`src/main/java/com/ecommerce/backend/repository/UserRepository.java`):

```java
package com.ecommerce.backend.repository;

import com.ecommerce.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
}
```

### ProductRepository (`src/main/java/com/ecommerce/backend/repository/ProductRepository.java`):

```java
package com.ecommerce.backend.repository;

import com.ecommerce.backend.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategory(String category);
    List<Product> findByNameContainingIgnoreCase(String name);
}
```

## Step 6: Create DTOs (Data Transfer Objects)

**Choose your approach:** Java 21 Records (recommended) or Lombok

### Option 1: Java 21 Records (Modern & Recommended)

### LoginRequest (`src/main/java/com/ecommerce/backend/dto/LoginRequest.java`):

```java
package com.ecommerce.backend.dto;

public record LoginRequest(String email, String password) {}
```

### SignupRequest (`src/main/java/com/ecommerce/backend/dto/SignupRequest.java`):

```java
package com.ecommerce.backend.dto;

public record SignupRequest(String name, String email, String password) {}
```

### AuthResponse (`src/main/java/com/ecommerce/backend/dto/AuthResponse.java`):

```java
package com.ecommerce.backend.dto;

public record AuthResponse(Long id, String name, String email, String token) {}
```

### Option 2: Lombok (Traditional)

If you prefer Lombok, use these instead:

```java
package com.ecommerce.backend.dto;

import lombok.Data;

@Data
public class LoginRequest {
    private String email;
    private String password;
}
```

```java
package com.ecommerce.backend.dto;

import lombok.Data;

@Data
public class SignupRequest {
    private String name;
    private String email;
    private String password;
}
```

```java
package com.ecommerce.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class AuthResponse {
    private Long id;
    private String name;
    private String email;
    private String token;
}
```

**Note:** Records are immutable and provide automatic `equals()`, `hashCode()`, and `toString()` methods.

## Java 21 Features You Can Use

Java 21 brings several modern features you can leverage in your backend:

### 1. Record Classes (for DTOs)
Instead of using `@Data` with Lombok, you can use Java records:

```java
// Modern Java 21 approach
public record LoginRequest(String email, String password) {}
public record SignupRequest(String name, String email, String password) {}
public record AuthResponse(Long id, String name, String email, String token) {}
```

### 2. Pattern Matching for Switch
```java
// Example in service layer
public String getUserRole(User user) {
    return switch (user.getRole()) {
        case "ADMIN" -> "Administrator";
        case "USER" -> "Customer";
        default -> "Guest";
    };
}
```

### 3. Text Blocks for SQL
```java
// Cleaner SQL queries
String query = """
    SELECT * FROM products 
    WHERE category = ? 
    AND price < ?
    ORDER BY created_at DESC
    """;
```

### 4. Virtual Threads (Preview)
For high-performance async operations:
```java
// In application.properties
spring.threads.virtual.enabled=true
```

## Step 7: Create JWT Utility Class

### JwtUtil (`src/main/java/com/ecommerce/backend/util/JwtUtil.java`):

```java
package com.ecommerce.backend.util;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import java.security.Key;
import java.util.Date;

@Component
public class JwtUtil {
    
    @Value("${jwt.secret}")
    private String secret;
    
    @Value("${jwt.expiration}")
    private Long expiration;
    
    private Key getSigningKey() {
        return Keys.hmacShaKeyFor(secret.getBytes());
    }
    
    public String generateToken(String email) {
        return Jwts.builder()
                .setSubject(email)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + expiration))
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }
    
    public String getEmailFromToken(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody()
                .getSubject();
    }
    
    public boolean validateToken(String token) {
        try {
            Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token);
            return true;
        } catch (JwtException e) {
            return false;
        }
    }
}
```

**Note:** Add JWT dependency to `pom.xml`:

First, ensure your `pom.xml` has Java 21 configured:

```xml
<properties>
    <java.version>21</java.version>
</properties>
```

Then add JWT dependencies:

```xml
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-api</artifactId>
    <version>0.11.5</version>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-impl</artifactId>
    <version>0.11.5</version>
    <scope>runtime</scope>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-jackson</artifactId>
    <version>0.11.5</version>
    <scope>runtime</scope>
</dependency>
```

## Step 8: Create Service Classes

### AuthService (`src/main/java/com/ecommerce/backend/service/AuthService.java`):

```java
package com.ecommerce.backend.service;

import com.ecommerce.backend.dto.*;
import com.ecommerce.backend.entity.User;
import com.ecommerce.backend.repository.UserRepository;
import com.ecommerce.backend.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    
    public AuthResponse signup(SignupRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        
        user = userRepository.save(user);
        
        String token = jwtUtil.generateToken(user.getEmail());
        
        return new AuthResponse(user.getId(), user.getName(), user.getEmail(), token);
    }
    
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));
        
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }
        
        String token = jwtUtil.generateToken(user.getEmail());
        
        return new AuthResponse(user.getId(), user.getName(), user.getEmail(), token);
    }
}
```

### ProductService (`src/main/java/com/ecommerce/backend/service/ProductService.java`):

```java
package com.ecommerce.backend.service;

import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {
    
    private final ProductRepository productRepository;
    
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
    
    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
    }
    
    public List<Product> searchProducts(String query) {
        return productRepository.findByNameContainingIgnoreCase(query);
    }
}
```

## Step 9: Create Controllers

### AuthController (`src/main/java/com/ecommerce/backend/controller/AuthController.java`):

```java
package com.ecommerce.backend.controller;

import com.ecommerce.backend.dto.*;
import com.ecommerce.backend.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")  // Frontend port
@RequiredArgsConstructor
public class AuthController {
    // Backend runs on port 8083
    
    private final AuthService authService;
    
    @PostMapping("/signup")
    public ResponseEntity<AuthResponse> signup(@RequestBody SignupRequest request) {
        return ResponseEntity.ok(authService.signup(request));
    }
    
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }
}
```

### ProductController (`src/main/java/com/ecommerce/backend/controller/ProductController.java`):

```java
package com.ecommerce.backend.controller;

import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:3000")  // Frontend port
@RequiredArgsConstructor
public class ProductController {
    // Backend runs on port 8083
    
    private final ProductService productService;
    
    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getProductById(id));
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<Product>> searchProducts(@RequestParam String q) {
        return ResponseEntity.ok(productService.searchProducts(q));
    }
}
```

## Step 10: Configure Security

### SecurityConfig (`src/main/java/com/ecommerce/backend/config/SecurityConfig.java`):

```java
package com.ecommerce.backend.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
    
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
    
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf().disable()
            .cors().and()
            .sessionManagement()
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            .and()
            .authorizeHttpRequests()
                .requestMatchers("/api/auth/**", "/api/products/**").permitAll()
                .anyRequest().authenticated();
        
        return http.build();
    }
}
```

## Step 11: Run the Application

1. In STS-4, right-click on the project
2. Select `Run As` → `Spring Boot App`
3. The server will start on `http://localhost:8083`

## Step 12: Test the API

Use Postman or curl to test:

### Test Signup:
```bash
POST http://localhost:8083/api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Test Login:
```bash
POST http://localhost:8083/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Test Get Products:
```bash
GET http://localhost:8083/api/products
```

## Troubleshooting

### Common Issues:

1. **Port 8083 already in use:**
   - Change port in `application.properties`: `server.port=8084`

2. **Database connection error:**
   - Verify MySQL/PostgreSQL is running
   - Check username and password in `application.properties`
   - Ensure database exists

3. **CORS errors:**
   - Verify `@CrossOrigin` annotation is present on controllers
   - Check frontend URL matches the origin

4. **JWT errors:**
   - Ensure JWT dependencies are in `pom.xml`
   - Verify `jwt.secret` is set in `application.properties`

## Next Steps

- Add order management
- Implement payment integration
- Add admin panel
- Implement email notifications
- Add product reviews and ratings

## Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Data JPA](https://spring.io/projects/spring-data-jpa)
- [JWT.io](https://jwt.io/)
- [MySQL Documentation](https://dev.mysql.com/doc/)


## Java 21 Quick Reference

### Using Records (Recommended):
```java
// Instead of Lombok @Data
public record ProductDTO(Long id, String name, BigDecimal price) {}
public record LoginRequest(String email, String password) {}
```

### Pattern Matching:
```java
return switch (status) {
    case "PENDING" -> "Processing";
    case "SHIPPED" -> "On the way";
    default -> "Unknown";
};
```

### Text Blocks:
```java
String sql = """
    SELECT * FROM products 
    WHERE category = ?
    ORDER BY created_at DESC
    """;
```

### Virtual Threads:
```properties
# In application.properties
spring.threads.virtual.enabled=true
```

**📖 For comprehensive Java 21 examples and patterns, see `JAVA21_FEATURES.md`**

## Learning Resources

- [Java 21 Documentation](https://docs.oracle.com/en/java/javase/21/)
- [Java 21 Features Guide](https://openjdk.org/projects/jdk/21/)
- [Spring Boot 3.x Documentation](https://spring.io/projects/spring-boot)
- [Spring Data JPA](https://spring.io/projects/spring-data-jpa)
- [JWT.io](https://jwt.io/)
- [MySQL Documentation](https://dev.mysql.com/doc/)

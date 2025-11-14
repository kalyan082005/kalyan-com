# Java 21 Features for Your Ecommerce Backend

This guide shows how to leverage Java 21's modern features in your Spring Boot ecommerce backend.

## Why Java 21?

Java 21 is a Long-Term Support (LTS) release with powerful new features:
- ✅ Record Classes
- ✅ Pattern Matching
- ✅ Virtual Threads
- ✅ Sequenced Collections
- ✅ String Templates (Preview)
- ✅ Improved performance

## 1. Record Classes for DTOs

### Traditional Approach (Lombok):
```java
@Data
@AllArgsConstructor
public class ProductDTO {
    private Long id;
    private String name;
    private BigDecimal price;
}
```

### Java 21 Approach (Records):
```java
public record ProductDTO(Long id, String name, BigDecimal price) {}
```

**Benefits:**
- Less boilerplate
- Immutable by default
- Built-in `equals()`, `hashCode()`, `toString()`
- Better performance

### Using Records in Your Backend:

**DTOs:**
```java
// Request DTOs
public record LoginRequest(String email, String password) {}
public record SignupRequest(String name, String email, String password) {}
public record CreateProductRequest(String name, String description, BigDecimal price) {}

// Response DTOs
public record AuthResponse(Long id, String name, String email, String token) {}
public record ProductResponse(Long id, String name, BigDecimal price, String imageUrl) {}
public record ErrorResponse(String message, int status, String timestamp) {}
```

**Validation with Records:**
```java
import jakarta.validation.constraints.*;

public record SignupRequest(
    @NotBlank(message = "Name is required")
    String name,
    
    @Email(message = "Invalid email format")
    @NotBlank(message = "Email is required")
    String email,
    
    @Size(min = 8, message = "Password must be at least 8 characters")
    String password
) {}
```

## 2. Pattern Matching for Switch

### Enhanced Switch Expressions:

```java
@Service
public class OrderService {
    
    public String getOrderStatus(Order order) {
        return switch (order.getStatus()) {
            case PENDING -> "Your order is being processed";
            case CONFIRMED -> "Order confirmed and ready for shipping";
            case SHIPPED -> "Order is on the way";
            case DELIVERED -> "Order delivered successfully";
            case CANCELLED -> "Order has been cancelled";
            default -> "Unknown status";
        };
    }
    
    public BigDecimal calculateDiscount(User user, BigDecimal amount) {
        return switch (user.getMembershipLevel()) {
            case "GOLD" -> amount.multiply(BigDecimal.valueOf(0.20));
            case "SILVER" -> amount.multiply(BigDecimal.valueOf(0.10));
            case "BRONZE" -> amount.multiply(BigDecimal.valueOf(0.05));
            default -> BigDecimal.ZERO;
        };
    }
}
```

### Pattern Matching with instanceof:

```java
public String formatResponse(Object response) {
    return switch (response) {
        case ProductResponse p -> "Product: " + p.name();
        case ErrorResponse e -> "Error: " + e.message();
        case AuthResponse a -> "Welcome: " + a.name();
        case null -> "No response";
        default -> "Unknown response type";
    };
}
```

## 3. Text Blocks for SQL and JSON

### SQL Queries:
```java
@Repository
public class ProductRepository {
    
    @Query("""
        SELECT p FROM Product p 
        WHERE p.category = :category 
        AND p.price BETWEEN :minPrice AND :maxPrice 
        AND p.stock > 0
        ORDER BY p.createdAt DESC
        """)
    List<Product> findProductsByCriteria(
        @Param("category") String category,
        @Param("minPrice") BigDecimal minPrice,
        @Param("maxPrice") BigDecimal maxPrice
    );
}
```

### JSON Templates:
```java
public String generateProductJson(Product product) {
    return """
        {
            "id": %d,
            "name": "%s",
            "price": %.2f,
            "inStock": %b
        }
        """.formatted(
            product.getId(),
            product.getName(),
            product.getPrice(),
            product.getStock() > 0
        );
}
```

## 4. Virtual Threads for High Performance

Virtual threads enable massive concurrency with minimal resource usage.

### Enable Virtual Threads:

**application.properties:**
```properties
spring.threads.virtual.enabled=true
```

### Using Virtual Threads:

```java
@Service
public class EmailService {
    
    @Async
    public CompletableFuture<Void> sendOrderConfirmation(Order order) {
        // This runs on a virtual thread
        return CompletableFuture.runAsync(() -> {
            // Send email logic
            emailClient.send(order.getUser().getEmail(), "Order Confirmed");
        });
    }
}
```

### Parallel Processing:
```java
@Service
public class ProductService {
    
    public List<ProductResponse> getEnrichedProducts(List<Product> products) {
        // Process products in parallel using virtual threads
        return products.parallelStream()
            .map(this::enrichProduct)
            .toList();
    }
    
    private ProductResponse enrichProduct(Product product) {
        // Fetch additional data, calculate discounts, etc.
        return new ProductResponse(
            product.getId(),
            product.getName(),
            calculateDiscountedPrice(product),
            product.getImageUrl()
        );
    }
}
```

## 5. Sequenced Collections

Java 21 adds methods for accessing first and last elements:

```java
@Service
public class CartService {
    
    public Product getLastAddedProduct(List<CartItem> cartItems) {
        // Java 21 way
        return cartItems.getLast().getProduct();
        
        // Old way: cartItems.get(cartItems.size() - 1)
    }
    
    public Product getFirstAddedProduct(List<CartItem> cartItems) {
        // Java 21 way
        return cartItems.getFirst().getProduct();
        
        // Old way: cartItems.get(0)
    }
    
    public List<Product> getRecentProducts(List<Product> products) {
        // Get last 5 products
        return products.reversed()
            .stream()
            .limit(5)
            .toList();
    }
}
```

## 6. Enhanced Exception Handling

### Record Patterns in Catch:
```java
@RestControllerAdvice
public class GlobalExceptionHandler {
    
    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponse> handleException(Exception ex) {
        var errorResponse = new ErrorResponse(
            ex.getMessage(),
            HttpStatus.INTERNAL_SERVER_ERROR.value(),
            LocalDateTime.now().toString()
        );
        
        return ResponseEntity
            .status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(errorResponse);
    }
}
```

## 7. Practical Examples for Ecommerce

### Product Service with Java 21:

```java
@Service
@RequiredArgsConstructor
public class ProductService {
    
    private final ProductRepository productRepository;
    
    // Using records for response
    public List<ProductResponse> getAllProducts() {
        return productRepository.findAll()
            .stream()
            .map(this::toResponse)
            .toList();
    }
    
    // Pattern matching in business logic
    public BigDecimal calculatePrice(Product product, User user) {
        var basePrice = product.getPrice();
        
        return switch (user.getMembershipLevel()) {
            case "GOLD" -> basePrice.multiply(BigDecimal.valueOf(0.80));
            case "SILVER" -> basePrice.multiply(BigDecimal.valueOf(0.90));
            default -> basePrice;
        };
    }
    
    // Record conversion
    private ProductResponse toResponse(Product product) {
        return new ProductResponse(
            product.getId(),
            product.getName(),
            product.getPrice(),
            product.getImageUrl()
        );
    }
    
    // Text blocks for complex queries
    public List<Product> searchProducts(String query) {
        var sql = """
            SELECT * FROM products 
            WHERE LOWER(name) LIKE LOWER(CONCAT('%', :query, '%'))
            OR LOWER(description) LIKE LOWER(CONCAT('%', :query, '%'))
            ORDER BY created_at DESC
            """;
        // Execute query...
    }
}
```

### Auth Service with Java 21:

```java
@Service
@RequiredArgsConstructor
public class AuthService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    
    // Using records for requests and responses
    public AuthResponse signup(SignupRequest request) {
        if (userRepository.existsByEmail(request.email())) {
            throw new RuntimeException("Email already exists");
        }
        
        var user = new User();
        user.setName(request.name());
        user.setEmail(request.email());
        user.setPassword(passwordEncoder.encode(request.password()));
        
        user = userRepository.save(user);
        
        var token = jwtUtil.generateToken(user.getEmail());
        
        return new AuthResponse(
            user.getId(),
            user.getName(),
            user.getEmail(),
            token
        );
    }
    
    public AuthResponse login(LoginRequest request) {
        var user = userRepository.findByEmail(request.email())
            .orElseThrow(() -> new RuntimeException("Invalid credentials"));
        
        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }
        
        var token = jwtUtil.generateToken(user.getEmail());
        
        return new AuthResponse(
            user.getId(),
            user.getName(),
            user.getEmail(),
            token
        );
    }
}
```

## 8. Performance Tips

### Use Virtual Threads for I/O Operations:
```java
@Configuration
public class AsyncConfig {
    
    @Bean
    public Executor taskExecutor() {
        return Executors.newVirtualThreadPerTaskExecutor();
    }
}
```

### Optimize with Records:
Records are more memory-efficient than traditional classes:
- Smaller memory footprint
- Faster object creation
- Better garbage collection

### Use Pattern Matching:
Pattern matching is optimized by the JVM and often faster than traditional if-else chains.

## 9. Migration Guide

### From Lombok to Records:

**Before (Lombok):**
```java
@Data
@AllArgsConstructor
public class UserDTO {
    private Long id;
    private String name;
    private String email;
}
```

**After (Java 21 Record):**
```java
public record UserDTO(Long id, String name, String email) {}
```

### From Traditional Switch to Pattern Matching:

**Before:**
```java
String status;
if (order.getStatus().equals("PENDING")) {
    status = "Processing";
} else if (order.getStatus().equals("SHIPPED")) {
    status = "On the way";
} else {
    status = "Unknown";
}
```

**After:**
```java
var status = switch (order.getStatus()) {
    case "PENDING" -> "Processing";
    case "SHIPPED" -> "On the way";
    default -> "Unknown";
};
```

## 10. Complete Example: Modern Product Controller

```java
@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "http://localhost:3000")
@RequiredArgsConstructor
public class ProductController {
    
    private final ProductService productService;
    
    @GetMapping
    public ResponseEntity<List<ProductResponse>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ProductResponse> getProduct(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getProductById(id));
    }
    
    @PostMapping
    public ResponseEntity<ProductResponse> createProduct(
        @Valid @RequestBody CreateProductRequest request
    ) {
        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(productService.createProduct(request));
    }
    
    @ExceptionHandler(ProductNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(ProductNotFoundException ex) {
        var error = new ErrorResponse(
            ex.getMessage(),
            HttpStatus.NOT_FOUND.value(),
            LocalDateTime.now().toString()
        );
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }
}
```

## Summary

Java 21 brings modern, clean syntax to your Spring Boot backend:

✅ **Records** - Replace DTOs with concise, immutable records
✅ **Pattern Matching** - Cleaner conditional logic
✅ **Virtual Threads** - Better performance for I/O operations
✅ **Text Blocks** - Readable SQL and JSON
✅ **Sequenced Collections** - Easier list operations

These features make your code:
- More readable
- More maintainable
- More performant
- Less error-prone

Start using them in your ecommerce backend today!

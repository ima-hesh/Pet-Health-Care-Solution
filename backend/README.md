# Pet Marketplace Backend

A Spring Boot backend application for the Pet Marketplace with role-based user management using Spring Security and JWT authentication.

## Features

- **Role-Based Access Control (RBAC)**
  - User roles: `USER`, `ADMIN`
  - Spring Security with JWT authentication
  - Method-level security with `@PreAuthorize`

- **User Management**
  - User registration and authentication
  - JWT token-based authentication
  - User CRUD operations (Admin only)
  - User role management
  - User enable/disable functionality

- **Security Features**
  - Password encryption with BCrypt
  - JWT token validation
  - CORS configuration
  - Stateless session management

## Technology Stack

- **Java 17**
- **Spring Boot 3.2.0**
- **Spring Security 6**
- **Spring Data JPA**
- **PostgreSQL**
- **JWT (JSON Web Tokens)**
- **Maven**
- **Lombok**

## Prerequisites

- Java 17 or higher
- Maven 3.6+
- PostgreSQL 12+
- IDE (IntelliJ IDEA, Eclipse, or VS Code)

## Database Setup

1. **Install PostgreSQL** if not already installed
2. **Create Database:**
   ```sql
   CREATE DATABASE pet_marketplace;
   ```
3. **Update Configuration:**
   - Edit `src/main/resources/application.yml`
   - Update database connection details:
     ```yaml
     spring:
       datasource:
         url: jdbc:postgresql://localhost:5432/pet_marketplace
         username: your_username
         password: your_password
     ```

## Application Setup

1. **Clone/Download the project**
2. **Navigate to project directory:**
   ```bash
   cd backend
   ```

3. **Build the project:**
   ```bash
   mvn clean install
   ```

4. **Run the application:**
   ```bash
   mvn spring-boot:run
   ```

   Or run the main class `BackendApplication.java` from your IDE.

## Default Users

The application automatically creates these users on startup:

### Admin User
- **Email:** admin@example.com
- **Password:** admin123
- **Role:** ADMIN

### Regular User
- **Email:** user@example.com
- **Password:** user123
- **Role:** USER

## API Endpoints

### Authentication Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/logout` - User logout

### Admin User Management Endpoints
- `GET /api/auth/users` - Get all users (Admin only)
- `GET /api/auth/users/{id}` - Get user by ID (Admin only)
- `PUT /api/auth/users/{id}` - Update user (Admin only)
- `PUT /api/auth/users/{id}/role` - Update user role (Admin only)
- `DELETE /api/auth/users/{id}` - Delete user (Admin only)
- `PUT /api/auth/users/{id}/enable` - Enable user (Admin only)
- `PUT /api/auth/users/{id}/disable` - Disable user (Admin only)

## Security Configuration

### Public Endpoints
- `/api/auth/login`
- `/api/auth/register`
- `/api/public/**`

### Protected Endpoints
- All other endpoints require authentication
- Admin-only endpoints require `ADMIN` role

### JWT Configuration
- JWT secret key in `application.yml`
- Token expiration: 24 hours (configurable)
- Algorithm: HS512

## Testing the API

### 1. User Registration
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "phone": "+1234567890",
    "address": "123 Test St"
  }'
```

### 2. User Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 3. Get Current User (with JWT token)
```bash
curl -X GET http://localhost:8080/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 4. Admin: Get All Users
```bash
curl -X GET http://localhost:8080/api/auth/users \
  -H "Authorization: Bearer ADMIN_JWT_TOKEN"
```

## Project Structure

```
src/main/java/com/petmarketplace/
├── BackendApplication.java          # Main application class
├── config/
│   └── DataInitializer.java        # Data initialization
├── controller/
│   └── AuthController.java         # Authentication & user management
├── dto/
│   ├── ApiResponse.java            # Generic API response
│   ├── AuthResponse.java           # Authentication response
│   ├── LoginRequest.java           # Login request
│   ├── RegisterRequest.java        # Registration request
│   └── UserDto.java                # User data transfer object
├── entity/
│   ├── Role.java                   # User role enum
│   └── User.java                   # User entity
├── repository/
│   └── UserRepository.java         # User data access
├── security/
│   ├── JwtAuthenticationFilter.java # JWT filter
│   ├── JwtTokenProvider.java       # JWT utilities
│   └── SecurityConfig.java         # Security configuration
└── service/
    ├── AuthService.java            # Authentication service interface
    ├── UserService.java            # User service interface
    └── impl/
        ├── AuthServiceImpl.java     # Authentication service implementation
        └── UserServiceImpl.java     # User service implementation
```

## Configuration

### JWT Settings
```yaml
jwt:
  secret: your-super-secret-jwt-key-here-make-it-very-long-and-secure
  expiration: 86400000 # 24 hours in milliseconds
```

### Database Settings
```yaml
spring:
  jpa:
    hibernate:
      ddl-auto: update  # Automatically create/update tables
    show-sql: true       # Show SQL queries in logs
```

## Development

### Adding New Features
1. Create entity classes in `entity/` package
2. Create DTOs in `dto/` package
3. Create repository interfaces in `repository/` package
4. Create service interfaces and implementations
5. Create controllers for REST endpoints
6. Add security configurations if needed

### Database Migrations
- The application uses Hibernate's `ddl-auto: update`
- For production, consider using Flyway or Liquibase

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check PostgreSQL is running
   - Verify database credentials in `application.yml`
   - Ensure database exists

2. **JWT Token Issues**
   - Check JWT secret in configuration
   - Verify token expiration time
   - Check Authorization header format

3. **CORS Issues**
   - CORS is configured to allow all origins
   - Adjust in `SecurityConfig.java` if needed

### Logs
- Application logs are configured in `application.yml`
- Check console output for detailed error messages

## Next Steps

This backend provides the foundation for:
- Pet management system
- Product catalog
- Order management
- Veterinary services
- Appointment scheduling
- AI chatbot integration

## Support

For issues or questions:
1. Check the logs for error messages
2. Verify configuration settings
3. Test with provided sample users
4. Check API endpoint documentation



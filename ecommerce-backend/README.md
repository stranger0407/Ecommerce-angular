# E-commerce Backend API

A Spring Boot REST API for an e-commerce application with comprehensive product management endpoints.

## Technology Stack

- **Java**: 21
- **Spring Boot**: 3.3.2
- **Database**: Oracle SQL
- **Build Tool**: Maven
- **ORM**: Spring Data JPA with Hibernate

## Features

### Product API Endpoints

#### CRUD Operations
- `POST /api/v1/products` - Create a new product
- `GET /api/v1/products/{id}` - Get product by ID
- `PUT /api/v1/products/{id}` - Update product
- `DELETE /api/v1/products/{id}` - Delete product (soft delete)

#### Product Listing & Search
- `GET /api/v1/products` - Get all products (supports pagination)
- `GET /api/v1/products/search?keyword={keyword}` - Search products
- `GET /api/v1/products/category/{category}` - Get products by category
- `GET /api/v1/products/brand/{brand}` - Get products by brand
- `GET /api/v1/products/featured` - Get featured products
- `GET /api/v1/products/price-range?minPrice={min}&maxPrice={max}` - Get products by price range

#### Business Operations
- `GET /api/v1/products/sku/{sku}` - Get product by SKU
- `GET /api/v1/products/low-stock?threshold={threshold}` - Get low stock products
- `GET /api/v1/products/categories` - Get all categories
- `GET /api/v1/products/brands` - Get all brands
- `PATCH /api/v1/products/{id}/stock?quantity={quantity}` - Update product stock
- `GET /api/v1/products/{id}/stock-check?quantity={quantity}` - Check stock availability

## Database Setup

### Oracle Database Configuration

1. **Connect to Oracle as SYSTEM user:**
   ```sql
   sqlplus system/root@localhost:1521/XE
   ```

2. **Create ecommerce user:**
   ```sql
   CREATE USER ecommerce IDENTIFIED BY root123;
   GRANT CONNECT, RESOURCE, DBA TO ecommerce;
   GRANT UNLIMITED TABLESPACE TO ecommerce;
   ```

3. **Connect as ecommerce user:**
   ```sql
   CONNECT ecommerce/root123@localhost:1521/XE
   ```

4. **Create sequence (optional - Hibernate will create it):**
   ```sql
   CREATE SEQUENCE PRODUCT_SEQ
   START WITH 1
   INCREMENT BY 1
   NOCACHE
   NOCYCLE;
   ```

### Application Configuration

Update `src/main/resources/application.properties` if needed:

```properties
# Oracle Database Configuration
spring.datasource.url=jdbc:oracle:thin:@localhost:1521:XE
spring.datasource.username=ecommerce
spring.datasource.password=root123
spring.datasource.driver-class-name=oracle.jdbc.OracleDriver

# JPA/Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.OracleDialect
```

## Running the Application

### Prerequisites
- Java 21 or higher
- Oracle Database (with user 'ecommerce' and password 'root123')
- Maven 3.6+

### Steps to Run

1. **Clone and navigate to the backend directory:**
   ```bash
   cd d:\devlopment\ecommerce\ecommerce-backend
   ```

2. **Install dependencies:**
   ```bash
   mvn clean install
   ```

3. **Run the application:**
   ```bash
   mvn spring-boot:run
   ```

4. **The API will be available at:**
   ```
   http://localhost:8080/api
   ```

5. **Health check endpoint:**
   ```
   http://localhost:8080/api/actuator/health
   ```

## API Usage Examples

### Create a Product
```bash
curl -X POST http://localhost:8080/api/v1/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sample Product",
    "description": "A sample product description",
    "price": 99.99,
    "stock_quantity": 100,
    "category": "Electronics",
    "brand": "SampleBrand",
    "sku": "SP-001"
  }'
```

### Get All Products
```bash
curl http://localhost:8080/api/v1/products
```

### Get Products with Pagination
```bash
curl "http://localhost:8080/api/v1/products?paginated=true&page=0&size=10&sortBy=name&sortDirection=ASC"
```

### Search Products
```bash
curl "http://localhost:8080/api/v1/products/search?keyword=laptop"
```

### Get Product by ID
```bash
curl http://localhost:8080/api/v1/products/1
```

### Update Product
```bash
curl -X PUT http://localhost:8080/api/v1/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Product Name",
    "price": 149.99,
    "stock_quantity": 75
  }'
```

## Response Format

All API responses follow this format:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "pagination": { ... } // Only for paginated responses
}
```

## Error Handling

The API includes comprehensive error handling with appropriate HTTP status codes:

- `200 OK` - Successful operation
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request data
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## CORS Configuration

The API is configured to accept requests from:
- `http://localhost:4200` (Angular dev server)
- `http://localhost:4201` (Alternative Angular port)

## Logging

The application includes detailed logging for debugging and monitoring. Log levels can be configured in `application.properties`.

## Database Schema

The Product entity includes:
- Basic info: name, description, price
- Inventory: stock_quantity
- Categorization: category, brand, sku
- Media: image_url, thumbnail_url
- Ratings: rating, rating_count
- Physical: weight, dimensions
- Status: is_active, is_featured
- Audit: created_at, updated_at, created_by, updated_by

## Future Enhancements

- User authentication and authorization
- Order management
- Payment integration
- Image upload functionality
- Advanced filtering and sorting
- Caching with Redis
- API documentation with Swagger

# Oracle Database Setup Guide

## Prerequisites
- Oracle Database (Express Edition or Standard) installed on your laptop
- Oracle Database password: `root` (as mentioned)

## Step-by-Step Setup

### 1. Connect to Oracle Database

Open **SQL*Plus** or **Oracle SQL Developer** and connect as the SYSTEM user:

```sql
-- Using SQL*Plus
sqlplus system/root@localhost:1521/XE

-- Or if you have a different service name:
sqlplus system/root@localhost:1521/ORCL
```

### 2. Create E-commerce User and Schema

```sql
-- Create the ecommerce user
CREATE USER ecommerce IDENTIFIED BY root123;

-- Grant necessary privileges
GRANT CONNECT, RESOURCE, DBA TO ecommerce;
GRANT UNLIMITED TABLESPACE TO ecommerce;

-- Grant additional privileges if needed
GRANT CREATE SESSION TO ecommerce;
GRANT CREATE TABLE TO ecommerce;
GRANT CREATE SEQUENCE TO ecommerce;
GRANT CREATE VIEW TO ecommerce;
```

### 3. Connect as E-commerce User

```sql
-- Disconnect from SYSTEM and connect as ecommerce user
CONNECT ecommerce/root123@localhost:1521/XE
```

### 4. Verify Connection

```sql
-- Check current user
SELECT USER FROM DUAL;

-- Should return: ECOMMERCE
```

### 5. Create Sequence (Optional - Hibernate will create it)

```sql
CREATE SEQUENCE PRODUCT_SEQ
START WITH 1
INCREMENT BY 1
NOCACHE
NOCYCLE;
```

## Alternative Connection Methods

### Using Oracle SQL Developer
1. Open Oracle SQL Developer
2. Create a new connection:
   - **Connection Name**: Ecommerce Backend
   - **Username**: ecommerce
   - **Password**: root123
   - **Hostname**: localhost
   - **Port**: 1521
   - **Service name**: XE (or ORCL depending on your setup)

### Using Command Line (sqlplus)
```bash
# Connect directly as ecommerce user
sqlplus ecommerce/root123@localhost:1521/XE
```

## Troubleshooting

### Common Issues and Solutions

1. **TNS: listener does not currently know of service requested**
   - Check if Oracle service is running
   - Verify the service name (XE, ORCL, etc.)
   - Check `tnsnames.ora` file

2. **ORA-01017: invalid username/password**
   - Verify the system password is correct
   - Try connecting as `sys as sysdba` if system doesn't work

3. **ORA-12514: TNS:listener does not currently know of service**
   - Check Oracle listener status: `lsnrctl status`
   - Start listener if needed: `lsnrctl start`

### Checking Oracle Services (Windows)

```cmd
# Check if Oracle services are running
net start | findstr Oracle

# Start Oracle services if needed
net start OracleServiceXE
net start OracleXETNSListener
```

## Application Configuration

Update your `application.properties` based on your Oracle setup:

```properties
# For Oracle XE
spring.datasource.url=jdbc:oracle:thin:@localhost:1521:XE
spring.datasource.username=ecommerce
spring.datasource.password=root123

# For Oracle Standard (if service name is ORCL)
# spring.datasource.url=jdbc:oracle:thin:@localhost:1521:ORCL
```

## Testing the Connection

Once you've completed the setup, you can test the connection by running the Spring Boot application:

```cmd
cd d:\devlopment\ecommerce\ecommerce-backend
.\mvnw.cmd spring-boot:run
```

The application should start without database connection errors. Check the logs for:
- `HikariPool-1 - Start completed.` (Connection pool started)
- `Started EcommerceBackendApplication` (Application started successfully)

## Sample Data (Optional)

After the application starts and creates tables, you can insert sample data:

```sql
-- Connect as ecommerce user
CONNECT ecommerce/root123@localhost:1521/XE

-- Insert sample products
INSERT INTO products (id, name, description, price, stock_quantity, category, brand, image_url, sku, is_active, is_featured, created_by) VALUES
(1, 'MacBook Pro 16"', 'Apple MacBook Pro 16-inch with M2 Pro chip', 2499.00, 15, 'Laptops', 'Apple', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', 'MBP-16-M2', 1, 1, 'SYSTEM');

INSERT INTO products (id, name, description, price, stock_quantity, category, brand, image_url, sku, is_active, is_featured, created_by) VALUES
(2, 'iPhone 15 Pro', 'Apple iPhone 15 Pro with A17 Pro chip', 1199.00, 50, 'Smartphones', 'Apple', 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800', 'IP15P-256', 1, 1, 'SYSTEM');

COMMIT;
```

## Next Steps

After successful database setup:
1. Run the Spring Boot application
2. Test the API endpoints using Postman or curl
3. Integrate with your Angular frontend
4. Start developing additional features

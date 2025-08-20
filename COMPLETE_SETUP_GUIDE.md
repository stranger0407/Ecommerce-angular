# Complete Setup Guide: E-commerce Angular + Spring Boot + Oracle Database

## 🗄️ **STEP 1: Oracle Database Setup**

### **1.1 Verify Oracle Installation**

Check if Oracle is installed and running:

```cmd
# Check Oracle services (Windows)
net start | findstr Oracle

# Expected output should show:
# OracleServiceXE
# OracleXETNSListener
```

If not running, start the services:
```cmd
net start OracleServiceXE
net start OracleXETNSListener
```

### **1.2 Connect to Oracle Database**

#### **Option A: Using SQL*Plus (Command Line)**
```cmd
# Open Command Prompt as Administrator
sqlplus system/root@localhost:1521/XE
```

#### **Option B: Using Oracle SQL Developer (GUI)**
1. Open Oracle SQL Developer
2. Create New Connection:
   - **Connection Name**: System Connection
   - **Username**: system
   - **Password**: root
   - **Hostname**: localhost
   - **Port**: 1521
   - **Service name**: XE
3. Click "Test" then "Connect"

### **1.3 Create E-commerce User and Schema**

Execute these SQL commands:

```sql
-- Step 1: Create the ecommerce user
CREATE USER ecommerce IDENTIFIED BY root123;

-- Step 2: Grant necessary privileges
GRANT CONNECT, RESOURCE, DBA TO ecommerce;
GRANT UNLIMITED TABLESPACE TO ecommerce;
GRANT CREATE SESSION TO ecommerce;
GRANT CREATE TABLE TO ecommerce;
GRANT CREATE SEQUENCE TO ecommerce;
GRANT CREATE VIEW TO ecommerce;

-- Step 3: Verify user creation
SELECT username FROM dba_users WHERE username = 'ECOMMERCE';

-- Should return: ECOMMERCE
```

### **1.4 Connect as E-commerce User**

```sql
-- Disconnect from system and connect as ecommerce
CONNECT ecommerce/root123@localhost:1521/XE

-- Verify connection
SELECT USER FROM DUAL;
-- Should return: ECOMMERCE
```

### **1.5 Create Sequence for Product IDs**

```sql
-- Create sequence for auto-incrementing product IDs
CREATE SEQUENCE PRODUCT_SEQ
START WITH 1
INCREMENT BY 1
NOCACHE
NOCYCLE;

-- Verify sequence creation
SELECT sequence_name FROM user_sequences WHERE sequence_name = 'PRODUCT_SEQ';
```

---

## 🔧 **STEP 2: Spring Boot Backend Setup**

### **2.1 Navigate to Backend Directory**

```cmd
cd d:\devlopment\ecommerce\ecommerce-backend
```

### **2.2 Install Maven (if not installed)**

**Option A: Download Maven**
1. Go to https://maven.apache.org/download.cgi
2. Download Binary zip archive
3. Extract to `C:\apache-maven-3.9.4`
4. Add to PATH: `C:\apache-maven-3.9.4\bin`

**Option B: Use Maven Wrapper (Already provided)**
```cmd
# Use the provided Maven wrapper
.\mvnw.cmd --version
```

### **2.3 Verify Database Configuration**

Check `src\main\resources\application.properties`:

```properties
# Server Configuration
server.port=8080
server.servlet.context-path=/api

# Oracle Database Configuration (Update if needed)
spring.datasource.url=jdbc:oracle:thin:@localhost:1521:XE
spring.datasource.username=ecommerce
spring.datasource.password=root123
spring.datasource.driver-class-name=oracle.jdbc.OracleDriver

# JPA/Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.OracleDialect

# CORS Configuration
cors.allowed-origins=http://localhost:4200,http://localhost:4201
cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
cors.allowed-headers=*
```

### **2.4 Compile and Test Backend**

```cmd
# Clean and compile
.\mvnw.cmd clean compile

# Run tests
.\mvnw.cmd test

# If you see compilation errors, check Java version
java -version
# Should be Java 17 or higher
```

### **2.5 Start the Backend Server**

```cmd
# Start Spring Boot application
.\mvnw.cmd spring-boot:run
```

**Expected Output:**
```
  .   ____          _            __ _ _
 /\\ / ___'_ __ _ _(_)_ __  __ _ \ \ \ \
( ( )\___ | '_ | '_| | '_ \/ _` | \ \ \ \
 \\/  ___)| |_)| | | | | || (_| |  ) ) ) )
  '  |____| .__|_| |_|_| |_\__, | / / / /
 =========|_|==============|___/=/_/_/_/
 :: Spring Boot ::                (v3.3.2)

2024-08-20 INFO --- [main] c.e.backend.EcommerceBackendApplication : Starting EcommerceBackendApplication
2024-08-20 INFO --- [main] o.hibernate.dialect.Dialect            : HHH000400: Using dialect: org.hibernate.dialect.OracleDialect
2024-08-20 INFO --- [main] o.h.e.t.j.p.i.JtaPlatformInitiator     : HHH000490: Using JtaPlatform implementation: [org.hibernate.engine.transaction.jta.platform.internal.NoJtaPlatform]
2024-08-20 INFO --- [main] j.LocalContainerEntityManagerFactoryBean : Initialized JPA EntityManagerFactory
2024-08-20 INFO --- [main] o.s.b.w.embedded.tomcat.TomcatWebServer  : Tomcat started on port(s): 8080 (http)
2024-08-20 INFO --- [main] c.e.backend.EcommerceBackendApplication : Started EcommerceBackendApplication in 3.456 seconds
```

### **2.6 Verify Database Tables Creation**

The application will automatically create tables. Check in SQL*Plus:

```sql
-- Connect as ecommerce user
CONNECT ecommerce/root123@localhost:1521/XE

-- List all tables
SELECT table_name FROM user_tables;

-- Should show: PRODUCTS

-- Describe the products table
DESC products;
```

**Expected Table Structure:**
```
Name                 Null?    Type
-------------------- -------- -------------
ID                   NOT NULL NUMBER(19)
NAME                 NOT NULL VARCHAR2(255)
DESCRIPTION                   CLOB
PRICE                NOT NULL NUMBER(10,2)
STOCK_QUANTITY       NOT NULL NUMBER(10)
CATEGORY                      VARCHAR2(100)
BRAND                         VARCHAR2(100)
IMAGE_URL                     VARCHAR2(500)
THUMBNAIL_URL                 VARCHAR2(500)
RATING                        NUMBER(3,2)
RATING_COUNT                  NUMBER(10)
SKU                           VARCHAR2(50)
WEIGHT                        NUMBER(8,3)
DIMENSIONS                    VARCHAR2(20)
IS_ACTIVE                     NUMBER(1)
IS_FEATURED                   NUMBER(1)
CREATED_AT                    TIMESTAMP(6)
UPDATED_AT                    TIMESTAMP(6)
CREATED_BY                    VARCHAR2(100)
UPDATED_BY                    VARCHAR2(100)
```

### **2.7 Test API Endpoints**

**Option A: Using Browser**
```
http://localhost:8080/api/v1/products
```

**Option B: Using PowerShell**
```powershell
# Test get all products
Invoke-RestMethod -Uri "http://localhost:8080/api/v1/products" -Method GET

# Test health endpoint
Invoke-RestMethod -Uri "http://localhost:8080/api/actuator/health" -Method GET
```

### **2.8 Add Sample Data (Optional)**

```sql
-- Connect as ecommerce user
CONNECT ecommerce/root123@localhost:1521/XE

-- Insert sample products
INSERT INTO products (id, name, description, price, stock_quantity, category, brand, image_url, thumbnail_url, rating, rating_count, sku, is_active, is_featured, created_by) VALUES
(PRODUCT_SEQ.NEXTVAL, 'MacBook Pro 16"', 'Apple MacBook Pro 16-inch with M2 Pro chip, 16GB RAM, 512GB SSD', 2499.00, 15, 'Laptops', 'Apple', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300', 4.8, 150, 'MBP-16-M2-512', 1, 1, 'SYSTEM');

INSERT INTO products (id, name, description, price, stock_quantity, category, brand, image_url, thumbnail_url, rating, rating_count, sku, is_active, is_featured, created_by) VALUES
(PRODUCT_SEQ.NEXTVAL, 'Dell XPS 13', 'Dell XPS 13 with Intel Core i7, 16GB RAM, 1TB SSD', 1899.00, 25, 'Laptops', 'Dell', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300', 4.6, 89, 'XPS-13-I7-1TB', 1, 0, 'SYSTEM');

INSERT INTO products (id, name, description, price, stock_quantity, category, brand, image_url, thumbnail_url, rating, rating_count, sku, is_active, is_featured, created_by) VALUES
(PRODUCT_SEQ.NEXTVAL, 'iPhone 15 Pro', 'Apple iPhone 15 Pro with A17 Pro chip, 256GB storage', 1199.00, 50, 'Smartphones', 'Apple', 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800', 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300', 4.9, 320, 'IP15P-256-TBL', 1, 1, 'SYSTEM');

INSERT INTO products (id, name, description, price, stock_quantity, category, brand, image_url, thumbnail_url, rating, rating_count, sku, is_active, is_featured, created_by) VALUES
(PRODUCT_SEQ.NEXTVAL, 'Samsung Galaxy S24', 'Samsung Galaxy S24 with Snapdragon 8 Gen 3, 128GB storage', 899.00, 35, 'Smartphones', 'Samsung', 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800', 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300', 4.7, 256, 'SGS24-128-BLK', 1, 0, 'SYSTEM');

INSERT INTO products (id, name, description, price, stock_quantity, category, brand, image_url, thumbnail_url, rating, rating_count, sku, is_active, is_featured, created_by) VALUES
(PRODUCT_SEQ.NEXTVAL, 'Sony WH-1000XM5', 'Sony WH-1000XM5 Wireless Noise Canceling Headphones', 399.00, 60, 'Audio', 'Sony', 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800', 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300', 4.8, 445, 'WH1000XM5-BLK', 1, 1, 'SYSTEM');

COMMIT;
```

Verify data:
```sql
SELECT id, name, price, category, stock_quantity FROM products;
```

---

## 🅰️ **STEP 3: Angular Frontend Setup**

### **3.1 Navigate to Frontend Directory**

```cmd
cd d:\devlopment\ecommerce\ecommerce-admin
```

### **3.2 Install Dependencies**

```cmd
# Install Node.js dependencies
npm install

# Verify Angular CLI
ng version
```

### **3.3 Verify Configuration**

Your `app.config.ts` should have:
```typescript
import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient()
  ]
};
```

### **3.4 Start Angular Development Server**

```cmd
# Start the Angular app
ng serve

# Or if port 4200 is busy
ng serve --port 4201
```

**Expected Output:**
```
** Angular Live Development Server is listening on localhost:4200, open your browser on http://localhost:4200/ **

✔ Compiled successfully.
```

---

## 🚀 **STEP 4: Running the Complete Application**

### **4.1 Start Backend (Terminal 1)**

```cmd
cd d:\devlopment\ecommerce\ecommerce-backend
.\mvnw.cmd spring-boot:run
```

Wait for: `Started EcommerceBackendApplication`

### **4.2 Start Frontend (Terminal 2)**

```cmd
cd d:\devlopment\ecommerce\ecommerce-admin
ng serve
```

Wait for: `Compiled successfully`

### **4.3 Access the Application**

Open your browser and go to:
```
http://localhost:4200
```

You should see:
- **Dashboard** with product statistics
- **Products page** showing real data from Oracle database
- **Users page** with mock user data
- **Orders page** with mock order data

---

## 🧪 **STEP 5: Testing the Integration**

### **5.1 Test Product Listing**

1. Navigate to Products page
2. Verify products are loading from backend
3. Check browser Network tab (F12) to see API calls

### **5.2 Test API Endpoints**

**Get All Products:**
```powershell
Invoke-RestMethod -Uri "http://localhost:8080/api/v1/products" -Method GET
```

**Search Products:**
```powershell
Invoke-RestMethod -Uri "http://localhost:8080/api/v1/products/search?keyword=apple" -Method GET
```

**Get Categories:**
```powershell
Invoke-RestMethod -Uri "http://localhost:8080/api/v1/products/categories" -Method GET
```

**Create Product:**
```powershell
$body = @{
    name = "Test Product"
    description = "A test product"
    price = 99.99
    stock_quantity = 10
    category = "Electronics"
    brand = "TestBrand"
    sku = "TEST-001"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8080/api/v1/products" -Method POST -Body $body -ContentType "application/json"
```

---

## 🛠️ **STEP 6: Troubleshooting Common Issues**

### **6.1 Oracle Connection Issues**

**Problem:** `TNS: could not resolve the connect identifier`
**Solution:**
```cmd
# Check Oracle services
net start | findstr Oracle

# Start Oracle if needed
net start OracleServiceXE
net start OracleXETNSListener

# Check listener status
lsnrctl status
```

**Problem:** `ORA-01017: invalid username/password`
**Solution:**
1. Try connecting as `sys as sysdba` with password `root`
2. Reset system password if needed

### **6.2 Spring Boot Issues**

**Problem:** `Cannot create PoolableConnectionFactory`
**Solution:**
1. Verify Oracle is running
2. Check connection string in `application.properties`
3. Verify user `ecommerce` exists

**Problem:** `Port 8080 already in use`
**Solution:**
```cmd
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Or use different port
.\mvnw.cmd spring-boot:run -Dserver.port=8081
```

### **6.3 Angular Issues**

**Problem:** `CORS error when calling API`
**Solution:**
1. Verify backend CORS configuration
2. Check if backend is running on correct port

**Problem:** `Cannot GET /` error`
**Solution:**
```cmd
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Start with specific host
ng serve --host 0.0.0.0
```

### **6.4 Database Table Issues**

**Problem:** Table not created automatically
**Solution:**
```sql
-- Create table manually
CREATE TABLE products (
    id NUMBER(19) PRIMARY KEY,
    name VARCHAR2(255) NOT NULL,
    description CLOB,
    price NUMBER(10,2) NOT NULL,
    stock_quantity NUMBER(10) NOT NULL,
    category VARCHAR2(100),
    brand VARCHAR2(100),
    image_url VARCHAR2(500),
    thumbnail_url VARCHAR2(500),
    rating NUMBER(3,2),
    rating_count NUMBER(10),
    sku VARCHAR2(50),
    weight NUMBER(8,3),
    dimensions VARCHAR2(20),
    is_active NUMBER(1) DEFAULT 1,
    is_featured NUMBER(1) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by VARCHAR2(100),
    updated_by VARCHAR2(100)
);
```

---

## 📋 **STEP 7: Verification Checklist**

### **Backend Verification:**
- [ ] Oracle Database running
- [ ] User `ecommerce` created with proper privileges
- [ ] Backend starts without errors
- [ ] API endpoints respond correctly
- [ ] Products table created
- [ ] Sample data inserted

### **Frontend Verification:**
- [ ] Angular app starts successfully
- [ ] No console errors in browser
- [ ] Products page loads data from backend
- [ ] Network tab shows successful API calls
- [ ] Images display correctly

### **Integration Verification:**
- [ ] Frontend calls backend API
- [ ] CORS working correctly
- [ ] Data flows from Oracle → Spring Boot → Angular
- [ ] CRUD operations work (Create, Read, Update, Delete)

---

## 🎯 **STEP 8: Next Steps for Your Colleagues**

Once everything is running, your colleagues can:

1. **Access the application** at `http://localhost:4200`
2. **View real product data** on the Products page
3. **Use the API directly** at `http://localhost:8080/api/v1/products`
4. **Add new products** through the API or frontend
5. **Search and filter** products using the provided functionality

### **For Development:**
- Backend code: `d:\devlopment\ecommerce\ecommerce-backend`
- Frontend code: `d:\devlopment\ecommerce\ecommerce-admin`
- Database: Oracle XE with user `ecommerce`

This complete setup gives you a fully functional e-commerce admin system with real database integration!

# 🔧 TROUBLESHOOTING GUIDE

## 🗄️ **Oracle Database Issues**

### **Issue 1: Oracle Services Not Running**
**Symptoms:** Can't connect to database
**Solution:**
```cmd
# Check services
net start | findstr Oracle

# Start services
net start OracleServiceXE
net start OracleXETNSListener

# Check listener
lsnrctl status
```

### **Issue 2: TNS Could Not Resolve Connect Identifier**
**Symptoms:** `ORA-12154: TNS:could not resolve the connect identifier specified`
**Solutions:**
1. Check if service name is correct: `XE` vs `ORCL`
2. Try different connection string:
   ```
   jdbc:oracle:thin:@localhost:1521:ORCL
   ```
3. Check tnsnames.ora file location

### **Issue 3: Invalid Username/Password**
**Symptoms:** `ORA-01017: invalid username/password`
**Solutions:**
1. Connect as SYS first:
   ```sql
   sqlplus sys/root@localhost:1521/XE as sysdba
   ```
2. Reset system password:
   ```sql
   ALTER USER system IDENTIFIED BY root;
   ```
3. Recreate ecommerce user:
   ```sql
   DROP USER ecommerce CASCADE;
   CREATE USER ecommerce IDENTIFIED BY root123;
   GRANT CONNECT, RESOURCE, DBA TO ecommerce;
   ```

### **Issue 4: User Does Not Exist**
**Symptoms:** User ecommerce does not exist
**Solution:**
```sql
-- Connect as system
sqlplus system/root@localhost:1521/XE

-- Create user
CREATE USER ecommerce IDENTIFIED BY root123;
GRANT CONNECT, RESOURCE, DBA TO ecommerce;
GRANT UNLIMITED TABLESPACE TO ecommerce;
```

---

## 🔧 **Spring Boot Backend Issues**

### **Issue 1: Port Already in Use**
**Symptoms:** `Port 8080 was already in use`
**Solutions:**
```cmd
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process (replace PID)
taskkill /PID <PID> /F

# Or use different port
.\mvnw.cmd spring-boot:run -Dserver.port=8081
```

### **Issue 2: Cannot Create Database Connection**
**Symptoms:** `Cannot create PoolableConnectionFactory`
**Solutions:**
1. Verify Oracle is running
2. Test connection manually:
   ```sql
   sqlplus ecommerce/root123@localhost:1521/XE
   ```
3. Check application.properties:
   ```properties
   spring.datasource.url=jdbc:oracle:thin:@localhost:1521:XE
   spring.datasource.username=ecommerce
   spring.datasource.password=root123
   ```

### **Issue 3: Table Not Created**
**Symptoms:** Application starts but no tables in database
**Solutions:**
1. Check Hibernate setting:
   ```properties
   spring.jpa.hibernate.ddl-auto=update
   ```
2. Create table manually:
   ```sql
   -- See database-setup.sql for complete table creation script
   ```
3. Check user privileges:
   ```sql
   SELECT privilege FROM user_sys_privs WHERE privilege LIKE '%TABLE%';
   ```

### **Issue 4: Maven Not Found**
**Symptoms:** `mvn is not recognized as an internal or external command`
**Solutions:**
1. Use Maven wrapper:
   ```cmd
   .\mvnw.cmd spring-boot:run
   ```
2. Install Maven:
   - Download from https://maven.apache.org/download.cgi
   - Add to PATH

### **Issue 5: Java Version Issues**
**Symptoms:** Compilation errors or unsupported Java version
**Solutions:**
```cmd
# Check Java version
java -version

# Should be Java 17 or higher for Spring Boot 3.x
# Set JAVA_HOME if needed
set JAVA_HOME=C:\Program Files\Java\jdk-21
```

---

## 🅰️ **Angular Frontend Issues**

### **Issue 1: CORS Errors**
**Symptoms:** `Access to XMLHttpRequest blocked by CORS policy`
**Solutions:**
1. Verify backend CORS configuration in `CorsConfig.java`
2. Start Angular with proxy:
   ```cmd
   ng serve --proxy-config proxy.conf.json
   ```
3. Create `proxy.conf.json`:
   ```json
   {
     "/api/*": {
       "target": "http://localhost:8080",
       "secure": true,
       "changeOrigin": true
     }
   }
   ```

### **Issue 2: Cannot GET /**
**Symptoms:** Blank page or routing errors
**Solutions:**
```cmd
# Clear cache
npm cache clean --force

# Delete node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install

# Start with specific host
ng serve --host 0.0.0.0
```

### **Issue 3: HttpClient Not Provided**
**Symptoms:** `NullInjectorError: No provider for HttpClient`
**Solution:**
Check `app.config.ts`:
```typescript
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    // ...other providers
    provideHttpClient()
  ]
};
```

### **Issue 4: Port Already in Use**
**Symptoms:** `Port 4200 is already in use`
**Solution:**
```cmd
# Use different port
ng serve --port 4201

# Or kill process using port
netstat -ano | findstr :4200
taskkill /PID <PID> /F
```

### **Issue 5: API Calls Returning Empty**
**Symptoms:** Products page shows no data
**Solutions:**
1. Check browser Network tab (F12)
2. Verify backend is running on port 8080
3. Test API directly:
   ```
   http://localhost:8080/api/v1/products
   ```
4. Check service mapping in `product.service.ts`

---

## 🌐 **Network and Connectivity Issues**

### **Issue 1: Localhost Not Accessible**
**Symptoms:** Cannot access http://localhost:4200
**Solutions:**
1. Try `127.0.0.1:4200` instead
2. Check Windows Firewall
3. Try different browser
4. Use `ng serve --host 0.0.0.0`

### **Issue 2: API Calls Timing Out**
**Symptoms:** Requests to backend timeout
**Solutions:**
1. Check if backend is actually running
2. Verify port numbers
3. Check antivirus/firewall blocking connections
4. Test with Postman or curl

---

## 💾 **Data Issues**

### **Issue 1: No Sample Data**
**Symptoms:** Empty products list
**Solution:**
```sql
-- Connect as ecommerce user
CONNECT ecommerce/root123@localhost:1521/XE

-- Insert sample data (see COMPLETE_SETUP_GUIDE.md for full script)
INSERT INTO products (id, name, description, price, stock_quantity, category, brand, image_url, sku, is_active, created_by) VALUES
(PRODUCT_SEQ.NEXTVAL, 'Test Product', 'Test Description', 99.99, 10, 'Electronics', 'TestBrand', 'https://via.placeholder.com/300', 'TEST-001', 1, 'SYSTEM');

COMMIT;
```

### **Issue 2: Sequence Not Working**
**Symptoms:** Error inserting products
**Solution:**
```sql
-- Create sequence
CREATE SEQUENCE PRODUCT_SEQ START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

-- Or reset existing sequence
DROP SEQUENCE PRODUCT_SEQ;
CREATE SEQUENCE PRODUCT_SEQ START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;
```

---

## 🚀 **Quick Fixes**

### **Complete Reset (Nuclear Option)**
If everything is broken:

1. **Stop all services:**
   ```cmd
   # Stop Spring Boot (Ctrl+C in terminal)
   # Stop Angular (Ctrl+C in terminal)
   ```

2. **Reset database:**
   ```sql
   CONNECT system/root@localhost:1521/XE
   DROP USER ecommerce CASCADE;
   CREATE USER ecommerce IDENTIFIED BY root123;
   GRANT CONNECT, RESOURCE, DBA TO ecommerce;
   ```

3. **Clean backend:**
   ```cmd
   cd ecommerce-backend
   .\mvnw.cmd clean
   ```

4. **Clean frontend:**
   ```cmd
   cd ecommerce-admin
   rm -rf node_modules package-lock.json
   npm install
   ```

5. **Restart everything:**
   ```cmd
   # Terminal 1: Backend
   cd ecommerce-backend
   .\mvnw.cmd spring-boot:run

   # Terminal 2: Frontend
   cd ecommerce-admin
   ng serve
   ```

### **Verification Commands**
Run these to verify everything is working:

```cmd
# Check Oracle
net start | findstr Oracle

# Check Java
java -version

# Check Node/npm
node -v
npm -v

# Check Angular CLI
ng version

# Test API
curl http://localhost:8080/api/v1/products

# Test frontend
curl http://localhost:4200
```

### **Log Files to Check**
- **Spring Boot logs:** Console output when running `mvnw spring-boot:run`
- **Angular logs:** Console output when running `ng serve`
- **Browser console:** F12 > Console tab
- **Oracle logs:** Check Oracle installation directory

Remember: Most issues are due to services not running or incorrect configuration. Always verify the basics first!

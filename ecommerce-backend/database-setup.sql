-- =====================================================
-- E-COMMERCE DATABASE SETUP SCRIPT
-- Run this script as SYSTEM user (password: root)
-- =====================================================

-- Step 1: Create ecommerce user
CREATE USER ecommerce IDENTIFIED BY root123;

-- Step 2: Grant privileges
GRANT CONNECT, RESOURCE, DBA TO ecommerce;
GRANT UNLIMITED TABLESPACE TO ecommerce;
GRANT CREATE SESSION TO ecommerce;
GRANT CREATE TABLE TO ecommerce;
GRANT CREATE SEQUENCE TO ecommerce;
GRANT CREATE VIEW TO ecommerce;

-- Step 3: Verify user creation
SELECT 'User created successfully: ' || username as status FROM dba_users WHERE username = 'ECOMMERCE';

-- =====================================================
-- Connect as ecommerce user now:
-- CONNECT ecommerce/root123@localhost:1521/XE
-- =====================================================

-- Step 4: Create sequence (run after connecting as ecommerce)
-- CREATE SEQUENCE PRODUCT_SEQ START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

-- Step 5: Sample data will be inserted by Spring Boot application
-- Or you can manually insert using the queries in COMPLETE_SETUP_GUIDE.md

-- =====================================================
-- VERIFICATION QUERIES (run as ecommerce user):
-- =====================================================
-- SELECT USER FROM DUAL;                    -- Should return: ECOMMERCE
-- SELECT table_name FROM user_tables;       -- Should show: PRODUCTS (after Spring Boot starts)
-- SELECT COUNT(*) FROM products;            -- Check number of products
-- =====================================================

-- Database Setup Script for Oracle
-- Run this script as the SYSTEM user with password 'root'

-- Create the ecommerce user and schema
CREATE USER ecommerce IDENTIFIED BY root123;
GRANT CONNECT, RESOURCE, DBA TO ecommerce;
GRANT UNLIMITED TABLESPACE TO ecommerce;

-- Connect as ecommerce user for table creation
-- You can run the following commands after connecting as the ecommerce user

-- Create sequence for product IDs
CREATE SEQUENCE PRODUCT_SEQ
START WITH 1
INCREMENT BY 1
NOCACHE
NOCYCLE;

-- Create products table (This will be auto-created by Hibernate, but here's the manual version)
/*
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
*/

-- Insert sample data (Run this after the application creates the table)
/*
INSERT INTO products (id, name, description, price, stock_quantity, category, brand, image_url, thumbnail_url, rating, rating_count, sku, weight, dimensions, is_active, is_featured, created_by) VALUES
(PRODUCT_SEQ.NEXTVAL, 'MacBook Pro 16"', 'Apple MacBook Pro 16-inch with M2 Pro chip, 16GB RAM, 512GB SSD', 2499.00, 15, 'Laptops', 'Apple', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300', 4.8, 150, 'MBP-16-M2-512', 2.15, '35.57x24.59x1.68', 1, 1, 'SYSTEM');

INSERT INTO products (id, name, description, price, stock_quantity, category, brand, image_url, thumbnail_url, rating, rating_count, sku, weight, dimensions, is_active, is_featured, created_by) VALUES
(PRODUCT_SEQ.NEXTVAL, 'Dell XPS 13', 'Dell XPS 13 with Intel Core i7, 16GB RAM, 1TB SSD', 1899.00, 25, 'Laptops', 'Dell', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300', 4.6, 89, 'XPS-13-I7-1TB', 1.27, '29.59x19.85x1.48', 1, 0, 'SYSTEM');

INSERT INTO products (id, name, description, price, stock_quantity, category, brand, image_url, thumbnail_url, rating, rating_count, sku, weight, dimensions, is_active, is_featured, created_by) VALUES
(PRODUCT_SEQ.NEXTVAL, 'iPhone 15 Pro', 'Apple iPhone 15 Pro with A17 Pro chip, 256GB storage', 1199.00, 50, 'Smartphones', 'Apple', 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800', 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300', 4.9, 320, 'IP15P-256-TBL', 0.187, '14.67x7.07x0.83', 1, 1, 'SYSTEM');

INSERT INTO products (id, name, description, price, stock_quantity, category, brand, image_url, thumbnail_url, rating, rating_count, sku, weight, dimensions, is_active, is_featured, created_by) VALUES
(PRODUCT_SEQ.NEXTVAL, 'Samsung Galaxy S24', 'Samsung Galaxy S24 with Snapdragon 8 Gen 3, 128GB storage', 899.00, 35, 'Smartphones', 'Samsung', 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800', 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300', 4.7, 256, 'SGS24-128-BLK', 0.167, '14.7x7.06x0.76', 1, 0, 'SYSTEM');

INSERT INTO products (id, name, description, price, stock_quantity, category, brand, image_url, thumbnail_url, rating, rating_count, sku, weight, dimensions, is_active, is_featured, created_by) VALUES
(PRODUCT_SEQ.NEXTVAL, 'Sony WH-1000XM5', 'Sony WH-1000XM5 Wireless Noise Canceling Headphones', 399.00, 60, 'Audio', 'Sony', 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800', 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300', 4.8, 445, 'WH1000XM5-BLK', 0.25, '26.4x21.0x8.1', 1, 1, 'SYSTEM');

COMMIT;
*/

package com.ecommerce.backend.product.repository;

import com.ecommerce.backend.product.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    // Find active products
    List<Product> findByIsActiveTrue();
    
    // Find products by category
    List<Product> findByCategoryAndIsActiveTrue(String category);
    
    // Find products by brand
    List<Product> findByBrandAndIsActiveTrue(String brand);
    
    // Find featured products
    List<Product> findByIsFeaturedTrueAndIsActiveTrue();
    
    // Find products by price range
    List<Product> findByPriceBetweenAndIsActiveTrue(BigDecimal minPrice, BigDecimal maxPrice);
    
    // Search products by name or description
    @Query("SELECT p FROM Product p WHERE " +
           "(LOWER(p.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(p.description) LIKE LOWER(CONCAT('%', :keyword, '%'))) AND " +
           "p.isActive = true")
    List<Product> searchByKeyword(@Param("keyword") String keyword);
    
    // Find products with pagination
    Page<Product> findByIsActiveTrue(Pageable pageable);
    
    // Find products by category with pagination
    Page<Product> findByCategoryAndIsActiveTrue(String category, Pageable pageable);
    
    // Find products by brand with pagination
    Page<Product> findByBrandAndIsActiveTrue(String brand, Pageable pageable);
    
    // Search products with pagination
    @Query("SELECT p FROM Product p WHERE " +
           "(LOWER(p.name) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(p.description) LIKE LOWER(CONCAT('%', :keyword, '%'))) AND " +
           "p.isActive = true")
    Page<Product> searchByKeyword(@Param("keyword") String keyword, Pageable pageable);
    
    // Find by SKU
    Optional<Product> findBySkuAndIsActiveTrue(String sku);
    
    // Check if SKU exists
    boolean existsBySkuAndIsActiveTrue(String sku);
    
    // Find products with low stock
    @Query("SELECT p FROM Product p WHERE p.stockQuantity <= :threshold AND p.isActive = true")
    List<Product> findLowStockProducts(@Param("threshold") Integer threshold);
    
    // Get distinct categories
    @Query("SELECT DISTINCT p.category FROM Product p WHERE p.isActive = true AND p.category IS NOT NULL")
    List<String> findDistinctCategories();
    
    // Get distinct brands
    @Query("SELECT DISTINCT p.brand FROM Product p WHERE p.isActive = true AND p.brand IS NOT NULL")
    List<String> findDistinctBrands();
}

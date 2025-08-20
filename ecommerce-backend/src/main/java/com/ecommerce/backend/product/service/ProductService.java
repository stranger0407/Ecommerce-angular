package com.ecommerce.backend.product.service;

import com.ecommerce.backend.product.dto.ProductRequestDTO;
import com.ecommerce.backend.product.dto.ProductResponseDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.math.BigDecimal;
import java.util.List;

public interface ProductService {
    
    // CRUD Operations
    ProductResponseDTO createProduct(ProductRequestDTO productRequestDTO);
    ProductResponseDTO getProductById(Long id);
    ProductResponseDTO updateProduct(Long id, ProductRequestDTO productRequestDTO);
    void deleteProduct(Long id);
    
    // List Operations
    List<ProductResponseDTO> getAllProducts();
    Page<ProductResponseDTO> getAllProductsPaginated(Pageable pageable);
    
    // Search and Filter Operations
    List<ProductResponseDTO> getProductsByCategory(String category);
    List<ProductResponseDTO> getProductsByBrand(String brand);
    List<ProductResponseDTO> getFeaturedProducts();
    List<ProductResponseDTO> getProductsByPriceRange(BigDecimal minPrice, BigDecimal maxPrice);
    List<ProductResponseDTO> searchProducts(String keyword);
    Page<ProductResponseDTO> searchProductsPaginated(String keyword, Pageable pageable);
    
    // Business Operations
    ProductResponseDTO getProductBySku(String sku);
    List<ProductResponseDTO> getLowStockProducts(Integer threshold);
    List<String> getCategories();
    List<String> getBrands();
    
    // Stock Management
    ProductResponseDTO updateStock(Long id, Integer quantity);
    boolean isInStock(Long id, Integer requiredQuantity);
}

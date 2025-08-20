package com.ecommerce.backend.product.controller;

import com.ecommerce.backend.product.dto.ProductRequestDTO;
import com.ecommerce.backend.product.dto.ProductResponseDTO;
import com.ecommerce.backend.product.service.ProductService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/v1/products")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"http://localhost:4200", "http://localhost:4201"})
public class ProductController {
    
    private final ProductService productService;
    
    // Create Product
    @PostMapping
    public ResponseEntity<Map<String, Object>> createProduct(@Valid @RequestBody ProductRequestDTO productRequestDTO) {
        log.info("REST request to create product: {}", productRequestDTO.getName());
        
        try {
            ProductResponseDTO createdProduct = productService.createProduct(productRequestDTO);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Product created successfully");
            response.put("data", createdProduct);
            
            return new ResponseEntity<>(response, HttpStatus.CREATED);
        } catch (Exception e) {
            log.error("Error creating product: {}", e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
        }
    }
    
    // Get Product by ID
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getProductById(@PathVariable Long id) {
        log.info("REST request to get product by ID: {}", id);
        
        try {
            ProductResponseDTO product = productService.getProductById(id);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", product);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error fetching product by ID {}: {}", id, e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
        }
    }
    
    // Update Product
    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateProduct(
            @PathVariable Long id,
            @Valid @RequestBody ProductRequestDTO productRequestDTO) {
        log.info("REST request to update product with ID: {}", id);
        
        try {
            ProductResponseDTO updatedProduct = productService.updateProduct(id, productRequestDTO);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Product updated successfully");
            response.put("data", updatedProduct);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error updating product with ID {}: {}", id, e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
        }
    }
    
    // Delete Product
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteProduct(@PathVariable Long id) {
        log.info("REST request to delete product with ID: {}", id);
        
        try {
            productService.deleteProduct(id);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Product deleted successfully");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error deleting product with ID {}: {}", id, e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
        }
    }
    
    // Get All Products (with optional pagination)
    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(defaultValue = "ASC") String sortDirection,
            @RequestParam(defaultValue = "false") boolean paginated) {
        
        log.info("REST request to get all products - page: {}, size: {}, sort: {} {}", 
                page, size, sortBy, sortDirection);
        
        try {
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            
            if (paginated) {
                Sort sort = Sort.by(Sort.Direction.fromString(sortDirection), sortBy);
                Pageable pageable = PageRequest.of(page, size, sort);
                Page<ProductResponseDTO> productPage = productService.getAllProductsPaginated(pageable);
                
                response.put("data", productPage.getContent());
                response.put("pagination", Map.of(
                    "page", productPage.getNumber(),
                    "size", productPage.getSize(),
                    "total_elements", productPage.getTotalElements(),
                    "total_pages", productPage.getTotalPages(),
                    "first", productPage.isFirst(),
                    "last", productPage.isLast()
                ));
            } else {
                List<ProductResponseDTO> products = productService.getAllProducts();
                response.put("data", products);
                response.put("total", products.size());
            }
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error fetching products: {}", e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Search Products
    @GetMapping("/search")
    public ResponseEntity<Map<String, Object>> searchProducts(
            @RequestParam String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "false") boolean paginated) {
        
        log.info("REST request to search products with keyword: {}", keyword);
        
        try {
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            
            if (paginated) {
                Pageable pageable = PageRequest.of(page, size);
                Page<ProductResponseDTO> productPage = productService.searchProductsPaginated(keyword, pageable);
                
                response.put("data", productPage.getContent());
                response.put("pagination", Map.of(
                    "page", productPage.getNumber(),
                    "size", productPage.getSize(),
                    "total_elements", productPage.getTotalElements(),
                    "total_pages", productPage.getTotalPages()
                ));
            } else {
                List<ProductResponseDTO> products = productService.searchProducts(keyword);
                response.put("data", products);
                response.put("total", products.size());
            }
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error searching products: {}", e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Get Products by Category
    @GetMapping("/category/{category}")
    public ResponseEntity<Map<String, Object>> getProductsByCategory(@PathVariable String category) {
        log.info("REST request to get products by category: {}", category);
        
        try {
            List<ProductResponseDTO> products = productService.getProductsByCategory(category);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", products);
            response.put("total", products.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error fetching products by category: {}", e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Get Products by Brand
    @GetMapping("/brand/{brand}")
    public ResponseEntity<Map<String, Object>> getProductsByBrand(@PathVariable String brand) {
        log.info("REST request to get products by brand: {}", brand);
        
        try {
            List<ProductResponseDTO> products = productService.getProductsByBrand(brand);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", products);
            response.put("total", products.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error fetching products by brand: {}", e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Get Featured Products
    @GetMapping("/featured")
    public ResponseEntity<Map<String, Object>> getFeaturedProducts() {
        log.info("REST request to get featured products");
        
        try {
            List<ProductResponseDTO> products = productService.getFeaturedProducts();
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", products);
            response.put("total", products.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error fetching featured products: {}", e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Get Products by Price Range
    @GetMapping("/price-range")
    public ResponseEntity<Map<String, Object>> getProductsByPriceRange(
            @RequestParam BigDecimal minPrice,
            @RequestParam BigDecimal maxPrice) {
        
        log.info("REST request to get products by price range: {} - {}", minPrice, maxPrice);
        
        try {
            List<ProductResponseDTO> products = productService.getProductsByPriceRange(minPrice, maxPrice);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", products);
            response.put("total", products.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error fetching products by price range: {}", e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Get Product by SKU
    @GetMapping("/sku/{sku}")
    public ResponseEntity<Map<String, Object>> getProductBySku(@PathVariable String sku) {
        log.info("REST request to get product by SKU: {}", sku);
        
        try {
            ProductResponseDTO product = productService.getProductBySku(sku);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", product);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error fetching product by SKU {}: {}", sku, e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
        }
    }
    
    // Get Low Stock Products
    @GetMapping("/low-stock")
    public ResponseEntity<Map<String, Object>> getLowStockProducts(
            @RequestParam(defaultValue = "10") Integer threshold) {
        
        log.info("REST request to get low stock products with threshold: {}", threshold);
        
        try {
            List<ProductResponseDTO> products = productService.getLowStockProducts(threshold);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", products);
            response.put("total", products.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error fetching low stock products: {}", e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Get Categories
    @GetMapping("/categories")
    public ResponseEntity<Map<String, Object>> getCategories() {
        log.info("REST request to get all categories");
        
        try {
            List<String> categories = productService.getCategories();
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", categories);
            response.put("total", categories.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error fetching categories: {}", e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Get Brands
    @GetMapping("/brands")
    public ResponseEntity<Map<String, Object>> getBrands() {
        log.info("REST request to get all brands");
        
        try {
            List<String> brands = productService.getBrands();
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("data", brands);
            response.put("total", brands.size());
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error fetching brands: {}", e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
    // Update Stock
    @PatchMapping("/{id}/stock")
    public ResponseEntity<Map<String, Object>> updateStock(
            @PathVariable Long id,
            @RequestParam Integer quantity) {
        
        log.info("REST request to update stock for product ID: {} to quantity: {}", id, quantity);
        
        try {
            ProductResponseDTO product = productService.updateStock(id, quantity);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Stock updated successfully");
            response.put("data", product);
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error updating stock for product ID {}: {}", id, e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.BAD_REQUEST);
        }
    }
    
    // Check Stock Availability
    @GetMapping("/{id}/stock-check")
    public ResponseEntity<Map<String, Object>> checkStock(
            @PathVariable Long id,
            @RequestParam Integer quantity) {
        
        log.info("REST request to check stock for product ID: {} with required quantity: {}", id, quantity);
        
        try {
            boolean inStock = productService.isInStock(id, quantity);
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("in_stock", inStock);
            response.put("message", inStock ? "Product is in stock" : "Insufficient stock");
            
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Error checking stock for product ID {}: {}", id, e.getMessage());
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", e.getMessage());
            
            return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
        }
    }
}

package com.ecommerce.backend.product.service;

import com.ecommerce.backend.product.dto.ProductRequestDTO;
import com.ecommerce.backend.product.dto.ProductResponseDTO;
import com.ecommerce.backend.product.entity.Product;
import com.ecommerce.backend.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class ProductServiceImpl implements ProductService {
    
    private final ProductRepository productRepository;
    
    @Override
    public ProductResponseDTO createProduct(ProductRequestDTO productRequestDTO) {
        log.info("Creating new product: {}", productRequestDTO.getName());
        
        // Check if SKU already exists
        if (productRequestDTO.getSku() != null && 
            productRepository.existsBySkuAndIsActiveTrue(productRequestDTO.getSku())) {
            throw new RuntimeException("Product with SKU " + productRequestDTO.getSku() + " already exists");
        }
        
        Product product = mapToEntity(productRequestDTO);
        product.setCreatedBy("SYSTEM"); // In real application, get from security context
        
        Product savedProduct = productRepository.save(product);
        log.info("Product created successfully with ID: {}", savedProduct.getId());
        
        return mapToDTO(savedProduct);
    }
    
    @Override
    @Transactional(readOnly = true)
    public ProductResponseDTO getProductById(Long id) {
        log.info("Fetching product with ID: {}", id);
        
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with ID: " + id));
        
        if (!product.getIsActive()) {
            throw new RuntimeException("Product is not active");
        }
        
        return mapToDTO(product);
    }
    
    @Override
    public ProductResponseDTO updateProduct(Long id, ProductRequestDTO productRequestDTO) {
        log.info("Updating product with ID: {}", id);
        
        Product existingProduct = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with ID: " + id));
        
        // Check SKU uniqueness if SKU is being updated
        if (productRequestDTO.getSku() != null && 
            !productRequestDTO.getSku().equals(existingProduct.getSku()) &&
            productRepository.existsBySkuAndIsActiveTrue(productRequestDTO.getSku())) {
            throw new RuntimeException("Product with SKU " + productRequestDTO.getSku() + " already exists");
        }
        
        updateEntityFromDTO(existingProduct, productRequestDTO);
        existingProduct.setUpdatedBy("SYSTEM"); // In real application, get from security context
        
        Product updatedProduct = productRepository.save(existingProduct);
        log.info("Product updated successfully with ID: {}", updatedProduct.getId());
        
        return mapToDTO(updatedProduct);
    }
    
    @Override
    public void deleteProduct(Long id) {
        log.info("Deleting product with ID: {}", id);
        
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with ID: " + id));
        
        // Soft delete
        product.setIsActive(false);
        product.setUpdatedBy("SYSTEM");
        productRepository.save(product);
        
        log.info("Product soft deleted successfully with ID: {}", id);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProductResponseDTO> getAllProducts() {
        log.info("Fetching all active products");
        
        List<Product> products = productRepository.findByIsActiveTrue();
        return products.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public Page<ProductResponseDTO> getAllProductsPaginated(Pageable pageable) {
        log.info("Fetching paginated products: page {}, size {}", pageable.getPageNumber(), pageable.getPageSize());
        
        Page<Product> productPage = productRepository.findByIsActiveTrue(pageable);
        return productPage.map(this::mapToDTO);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProductResponseDTO> getProductsByCategory(String category) {
        log.info("Fetching products by category: {}", category);
        
        List<Product> products = productRepository.findByCategoryAndIsActiveTrue(category);
        return products.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProductResponseDTO> getProductsByBrand(String brand) {
        log.info("Fetching products by brand: {}", brand);
        
        List<Product> products = productRepository.findByBrandAndIsActiveTrue(brand);
        return products.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProductResponseDTO> getFeaturedProducts() {
        log.info("Fetching featured products");
        
        List<Product> products = productRepository.findByIsFeaturedTrueAndIsActiveTrue();
        return products.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProductResponseDTO> getProductsByPriceRange(BigDecimal minPrice, BigDecimal maxPrice) {
        log.info("Fetching products by price range: {} - {}", minPrice, maxPrice);
        
        List<Product> products = productRepository.findByPriceBetweenAndIsActiveTrue(minPrice, maxPrice);
        return products.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProductResponseDTO> searchProducts(String keyword) {
        log.info("Searching products with keyword: {}", keyword);
        
        List<Product> products = productRepository.searchByKeyword(keyword);
        return products.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public Page<ProductResponseDTO> searchProductsPaginated(String keyword, Pageable pageable) {
        log.info("Searching products with keyword: {} (paginated)", keyword);
        
        Page<Product> productPage = productRepository.searchByKeyword(keyword, pageable);
        return productPage.map(this::mapToDTO);
    }
    
    @Override
    @Transactional(readOnly = true)
    public ProductResponseDTO getProductBySku(String sku) {
        log.info("Fetching product by SKU: {}", sku);
        
        Product product = productRepository.findBySkuAndIsActiveTrue(sku)
                .orElseThrow(() -> new RuntimeException("Product not found with SKU: " + sku));
        
        return mapToDTO(product);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<ProductResponseDTO> getLowStockProducts(Integer threshold) {
        log.info("Fetching low stock products with threshold: {}", threshold);
        
        List<Product> products = productRepository.findLowStockProducts(threshold);
        return products.stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<String> getCategories() {
        log.info("Fetching all product categories");
        return productRepository.findDistinctCategories();
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<String> getBrands() {
        log.info("Fetching all product brands");
        return productRepository.findDistinctBrands();
    }
    
    @Override
    public ProductResponseDTO updateStock(Long id, Integer quantity) {
        log.info("Updating stock for product ID: {} to quantity: {}", id, quantity);
        
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with ID: " + id));
        
        product.setStockQuantity(quantity);
        product.setUpdatedBy("SYSTEM");
        
        Product updatedProduct = productRepository.save(product);
        log.info("Stock updated successfully for product ID: {}", id);
        
        return mapToDTO(updatedProduct);
    }
    
    @Override
    @Transactional(readOnly = true)
    public boolean isInStock(Long id, Integer requiredQuantity) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with ID: " + id));
        
        return product.getIsActive() && product.getStockQuantity() >= requiredQuantity;
    }
    
    // Helper methods for mapping
    private Product mapToEntity(ProductRequestDTO dto) {
        Product product = new Product();
        updateEntityFromDTO(product, dto);
        return product;
    }
    
    private void updateEntityFromDTO(Product product, ProductRequestDTO dto) {
        product.setName(dto.getName());
        product.setDescription(dto.getDescription());
        product.setPrice(dto.getPrice());
        product.setStockQuantity(dto.getStockQuantity());
        product.setCategory(dto.getCategory());
        product.setBrand(dto.getBrand());
        product.setImageUrl(dto.getImageUrl());
        product.setThumbnailUrl(dto.getThumbnailUrl());
        product.setRating(dto.getRating());
        product.setRatingCount(dto.getRatingCount());
        product.setSku(dto.getSku());
        product.setWeight(dto.getWeight());
        product.setDimensions(dto.getDimensions());
        product.setIsActive(dto.getIsActive() != null ? dto.getIsActive() : true);
        product.setIsFeatured(dto.getIsFeatured() != null ? dto.getIsFeatured() : false);
    }
    
    private ProductResponseDTO mapToDTO(Product product) {
        return new ProductResponseDTO(
                product.getId(),
                product.getName(),
                product.getDescription(),
                product.getPrice(),
                product.getStockQuantity(),
                product.getCategory(),
                product.getBrand(),
                product.getImageUrl(),
                product.getThumbnailUrl(),
                product.getRating(),
                product.getRatingCount(),
                product.getSku(),
                product.getWeight(),
                product.getDimensions(),
                product.getIsActive(),
                product.getIsFeatured(),
                product.getCreatedAt(),
                product.getUpdatedAt()
        );
    }
}

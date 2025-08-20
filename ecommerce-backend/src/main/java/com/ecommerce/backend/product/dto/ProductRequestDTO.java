package com.ecommerce.backend.product.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductRequestDTO {
    
    @NotBlank(message = "Product name is required")
    @Size(max = 255, message = "Product name must not exceed 255 characters")
    private String name;
    
    private String description;
    
    @NotNull(message = "Price is required")
    @DecimalMin(value = "0.01", message = "Price must be greater than 0")
    @Digits(integer = 8, fraction = 2, message = "Price format is invalid")
    private BigDecimal price;
    
    @NotNull(message = "Stock quantity is required")
    @Min(value = 0, message = "Stock quantity must be non-negative")
    @JsonProperty("stock_quantity")
    private Integer stockQuantity;
    
    @Size(max = 100, message = "Category must not exceed 100 characters")
    private String category;
    
    @Size(max = 100, message = "Brand must not exceed 100 characters")
    private String brand;
    
    @Size(max = 500, message = "Image URL must not exceed 500 characters")
    @JsonProperty("image_url")
    private String imageUrl;
    
    @Size(max = 500, message = "Thumbnail URL must not exceed 500 characters")
    @JsonProperty("thumbnail_url")
    private String thumbnailUrl;
    
    @DecimalMin(value = "0.0", message = "Rating must be non-negative")
    @DecimalMax(value = "5.0", message = "Rating must not exceed 5.0")
    private BigDecimal rating;
    
    @Min(value = 0, message = "Rating count must be non-negative")
    @JsonProperty("rating_count")
    private Integer ratingCount;
    
    @Size(max = 50, message = "SKU must not exceed 50 characters")
    private String sku;
    
    @DecimalMin(value = "0.0", message = "Weight must be non-negative")
    private BigDecimal weight;
    
    @Size(max = 20, message = "Dimensions must not exceed 20 characters")
    private String dimensions;
    
    @JsonProperty("is_active")
    private Boolean isActive = true;
    
    @JsonProperty("is_featured")
    private Boolean isFeatured = false;
}

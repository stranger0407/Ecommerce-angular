package com.ecommerce.backend.product.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductResponseDTO {
    
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    
    @JsonProperty("stock_quantity")
    private Integer stockQuantity;
    
    private String category;
    private String brand;
    
    @JsonProperty("image_url")
    private String imageUrl;
    
    @JsonProperty("thumbnail_url")
    private String thumbnailUrl;
    
    private BigDecimal rating;
    
    @JsonProperty("rating_count")
    private Integer ratingCount;
    
    private String sku;
    private BigDecimal weight;
    private String dimensions;
    
    @JsonProperty("is_active")
    private Boolean isActive;
    
    @JsonProperty("is_featured")
    private Boolean isFeatured;
    
    @JsonProperty("created_at")
    private LocalDateTime createdAt;
    
    @JsonProperty("updated_at")
    private LocalDateTime updatedAt;
}

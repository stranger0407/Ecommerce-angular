export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  imageUrls?: string[]; // Additional images for product gallery
  stock: number;
  status: 'active' | 'inactive';
  rating?: number; // Product rating out of 5
  reviewCount?: number; // Number of reviews
  tags?: string[]; // Product tags for better categorization
  createdAt: Date;
  updatedAt: Date;
}

export interface ProductFilters {
  category?: string;
  status?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
}

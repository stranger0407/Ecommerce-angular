import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';
import { Product, ProductFilters } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: '1',
      name: 'Wireless Bluetooth Headphones',
      description: 'High-quality wireless headphones with noise cancellation',
      price: 299.99,
      category: 'Electronics',
      imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop&crop=center',
      imageUrls: [
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=300&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=300&fit=crop&crop=center'
      ],
      stock: 50,
      status: 'active',
      rating: 4.5,
      reviewCount: 128,
      tags: ['wireless', 'bluetooth', 'noise-cancelling', 'premium'],
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-08-01')
    },
    {
      id: '2',
      name: 'Smart Fitness Watch',
      description: 'Advanced fitness tracking with heart rate monitor',
      price: 199.99,
      category: 'Electronics',
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop&crop=center',
      imageUrls: [
        'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=300&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=300&h=300&fit=crop&crop=center'
      ],
      stock: 25,
      status: 'active',
      rating: 4.2,
      reviewCount: 89,
      tags: ['fitness', 'smart', 'health', 'tracking'],
      createdAt: new Date('2024-02-10'),
      updatedAt: new Date('2024-07-15')
    },
    {
      id: '3',
      name: 'Organic Cotton T-Shirt',
      description: 'Comfortable organic cotton t-shirt in various colors',
      price: 29.99,
      category: 'Clothing',
      imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop&crop=center',
      imageUrls: [
        'https://images.unsplash.com/photo-1583743814966-8936f37f829c?w=300&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=300&fit=crop&crop=center'
      ],
      stock: 100,
      status: 'active',
      rating: 4.7,
      reviewCount: 245,
      tags: ['organic', 'cotton', 'comfortable', 'eco-friendly'],
      createdAt: new Date('2024-03-01'),
      updatedAt: new Date('2024-08-10')
    },
    {
      id: '4',
      name: 'Premium Coffee Beans',
      description: 'Single-origin arabica coffee beans, medium roast',
      price: 24.99,
      category: 'Food & Beverage',
      imageUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop&crop=center',
      imageUrls: [
        'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1587734195503-904fca47e0e9?w=300&h=300&fit=crop&crop=center'
      ],
      stock: 75,
      status: 'active',
      rating: 4.8,
      reviewCount: 156,
      tags: ['coffee', 'arabica', 'premium', 'medium-roast'],
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date('2024-08-05')
    },
    {
      id: '5',
      name: 'Eco-Friendly Water Bottle',
      description: 'Stainless steel water bottle with temperature retention',
      price: 34.99,
      category: 'Home & Garden',
      imageUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop&crop=center',
      imageUrls: [
        'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=300&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop&crop=center'
      ],
      stock: 0,
      status: 'inactive',
      rating: 4.3,
      reviewCount: 67,
      tags: ['eco-friendly', 'stainless-steel', 'insulated', 'sustainable'],
      createdAt: new Date('2024-04-01'),
      updatedAt: new Date('2024-08-01')
    },
    {
      id: '6',
      name: 'Wireless Gaming Mouse',
      description: 'Professional gaming mouse with RGB lighting and precision tracking',
      price: 89.99,
      category: 'Electronics',
      imageUrl: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop&crop=center',
      imageUrls: [
        'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1563297007-0686b7003af7?w=300&h=300&fit=crop&crop=center'
      ],
      stock: 35,
      status: 'active',
      rating: 4.6,
      reviewCount: 94,
      tags: ['gaming', 'wireless', 'rgb', 'precision'],
      createdAt: new Date('2024-05-01'),
      updatedAt: new Date('2024-08-15')
    },
    {
      id: '7',
      name: 'Designer Sunglasses',
      description: 'UV protection designer sunglasses with polarized lenses',
      price: 149.99,
      category: 'Fashion',
      imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop&crop=center',
      imageUrls: [
        'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=300&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=300&h=300&fit=crop&crop=center'
      ],
      stock: 60,
      status: 'active',
      rating: 4.4,
      reviewCount: 78,
      tags: ['sunglasses', 'designer', 'uv-protection', 'polarized'],
      createdAt: new Date('2024-06-01'),
      updatedAt: new Date('2024-08-12')
    },
    {
      id: '8',
      name: 'Leather Wallet',
      description: 'Genuine leather wallet with RFID blocking technology',
      price: 79.99,
      category: 'Fashion',
      imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&crop=center',
      imageUrls: [
        'https://images.unsplash.com/photo-1627123424574-724758594e93?w=300&h=300&fit=crop&crop=center',
        'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&h=300&fit=crop&crop=center'
      ],
      stock: 45,
      status: 'active',
      rating: 4.5,
      reviewCount: 112,
      tags: ['leather', 'wallet', 'rfid-blocking', 'genuine'],
      createdAt: new Date('2024-07-01'),
      updatedAt: new Date('2024-08-18')
    }
  ];

  getProducts(filters?: ProductFilters): Observable<Product[]> {
    let filteredProducts = [...this.products];

    if (filters) {
      if (filters.category) {
        filteredProducts = filteredProducts.filter(p => 
          p.category.toLowerCase().includes(filters.category!.toLowerCase())
        );
      }
      if (filters.status) {
        filteredProducts = filteredProducts.filter(p => p.status === filters.status);
      }
      if (filters.search) {
        const search = filters.search.toLowerCase();
        filteredProducts = filteredProducts.filter(p => 
          p.name.toLowerCase().includes(search) || 
          p.description.toLowerCase().includes(search)
        );
      }
      if (filters.minPrice !== undefined) {
        filteredProducts = filteredProducts.filter(p => p.price >= filters.minPrice!);
      }
      if (filters.maxPrice !== undefined) {
        filteredProducts = filteredProducts.filter(p => p.price <= filters.maxPrice!);
      }
    }

    return of(filteredProducts).pipe(delay(500));
  }

  getProduct(id: string): Observable<Product | undefined> {
    const product = this.products.find(p => p.id === id);
    return of(product).pipe(delay(300));
  }

  createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Observable<Product> {
    const newProduct: Product = {
      ...product,
      id: (this.products.length + 1).toString(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.products.push(newProduct);
    return of(newProduct).pipe(delay(800));
  }

  updateProduct(id: string, product: Partial<Product>): Observable<Product> {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) {
      return throwError(() => new Error('Product not found'));
    }
    
    this.products[index] = {
      ...this.products[index],
      ...product,
      id,
      updatedAt: new Date()
    };
    
    return of(this.products[index]).pipe(delay(800));
  }

  deleteProduct(id: string): Observable<boolean> {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) {
      return throwError(() => new Error('Product not found'));
    }
    
    this.products.splice(index, 1);
    return of(true).pipe(delay(500));
  }

  getCategories(): Observable<string[]> {
    const categories = [...new Set(this.products.map(p => p.category))];
    return of(categories).pipe(delay(200));
  }
}

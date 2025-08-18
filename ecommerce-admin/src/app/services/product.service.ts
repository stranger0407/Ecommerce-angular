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
      imageUrl: 'https://via.placeholder.com/300x300?text=Headphones',
      stock: 50,
      status: 'active',
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-08-01')
    },
    {
      id: '2',
      name: 'Smart Fitness Watch',
      description: 'Advanced fitness tracking with heart rate monitor',
      price: 199.99,
      category: 'Electronics',
      imageUrl: 'https://via.placeholder.com/300x300?text=Watch',
      stock: 25,
      status: 'active',
      createdAt: new Date('2024-02-10'),
      updatedAt: new Date('2024-07-15')
    },
    {
      id: '3',
      name: 'Organic Cotton T-Shirt',
      description: 'Comfortable organic cotton t-shirt in various colors',
      price: 29.99,
      category: 'Clothing',
      imageUrl: 'https://via.placeholder.com/300x300?text=T-Shirt',
      stock: 100,
      status: 'active',
      createdAt: new Date('2024-03-01'),
      updatedAt: new Date('2024-08-10')
    },
    {
      id: '4',
      name: 'Premium Coffee Beans',
      description: 'Single-origin arabica coffee beans, medium roast',
      price: 24.99,
      category: 'Food & Beverage',
      imageUrl: 'https://via.placeholder.com/300x300?text=Coffee',
      stock: 75,
      status: 'active',
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date('2024-08-05')
    },
    {
      id: '5',
      name: 'Eco-Friendly Water Bottle',
      description: 'Stainless steel water bottle with temperature retention',
      price: 34.99,
      category: 'Home & Garden',
      imageUrl: 'https://via.placeholder.com/300x300?text=Bottle',
      stock: 0,
      status: 'inactive',
      createdAt: new Date('2024-04-01'),
      updatedAt: new Date('2024-08-01')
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

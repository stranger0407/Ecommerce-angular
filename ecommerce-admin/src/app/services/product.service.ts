import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product, ProductFilters } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'http://localhost:8080/api/v1/products';

  constructor(private http: HttpClient) {}

  getProducts(filters?: ProductFilters): Observable<Product[]> {
    let params = new HttpParams();
    if (filters) {
      if (filters.category) params = params.set('category', filters.category);
      if (filters.status) params = params.set('status', filters.status);
      if (filters.search) params = params.set('keyword', filters.search);
      if (filters.minPrice !== undefined) params = params.set('minPrice', filters.minPrice.toString());
      if (filters.maxPrice !== undefined) params = params.set('maxPrice', filters.maxPrice.toString());
    }
    // Use /search endpoint if searching, otherwise get all
    const url = filters && filters.search ? `${this.apiUrl}/search` : this.apiUrl;
    return this.http.get<any>(url, { params }).pipe(
      map(res => {
        // API returns { success, data, ... }
        return res.data.map((p: any) => this.mapApiProduct(p));
      })
    );
  }

  getProduct(id: string): Observable<Product | undefined> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(res => this.mapApiProduct(res.data))
    );
  }

  createProduct(product: Partial<Product>): Observable<Product> {
    return this.http.post<any>(this.apiUrl, product).pipe(
      map(res => this.mapApiProduct(res.data))
    );
  }

  updateProduct(id: string, product: Partial<Product>): Observable<Product> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, product).pipe(
      map(res => this.mapApiProduct(res.data))
    );
  }

  deleteProduct(id: string): Observable<boolean> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`).pipe(
      map(res => res.success)
    );
  }

  getCategories(): Observable<string[]> {
    return this.http.get<any>(`${this.apiUrl}/categories`).pipe(
      map(res => res.data)
    );
  }

  // Helper to map API product to frontend Product model
  private mapApiProduct(api: any): Product {
    return {
      id: api.id?.toString() ?? '',
      name: api.name,
      description: api.description,
      price: api.price,
      category: api.category,
      imageUrl: api.imageUrl || api.image_url || '',
      imageUrls: api.imageUrls || api.image_urls || [],
      stock: api.stockQuantity ?? api.stock_quantity ?? 0,
      status: api.isActive === false ? 'inactive' : 'active',
      rating: api.rating,
      reviewCount: api.ratingCount ?? api.rating_count,
      tags: api.tags || [],
      createdAt: api.createdAt ? new Date(api.createdAt) : new Date(),
      updatedAt: api.updatedAt ? new Date(api.updatedAt) : new Date(),
    };
  }
}

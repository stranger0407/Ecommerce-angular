import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product, ProductFilters } from '../../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];
  loading = true;
  
  filters: ProductFilters = {};
  showDeleteModal = false;
  productToDelete?: Product;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getProducts(this.filters).subscribe({
      next: (products) => {
        this.products = products;
        this.filteredProducts = products;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.loading = false;
      }
    });
  }

  loadCategories(): void {
    this.productService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      }
    });
  }

  applyFilters(): void {
    this.loadProducts();
  }

  clearFilters(): void {
    this.filters = {};
    this.loadProducts();
  }

  openDeleteModal(product: Product): void {
    this.productToDelete = product;
    this.showDeleteModal = true;
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.productToDelete = undefined;
  }

  confirmDelete(): void {
    if (this.productToDelete) {
      this.productService.deleteProduct(this.productToDelete.id).subscribe({
        next: () => {
          this.loadProducts();
          this.closeDeleteModal();
        },
        error: (error) => {
          console.error('Error deleting product:', error);
          this.closeDeleteModal();
        }
      });
    }
  }

  getStatusColor(status: string): string {
    return status === 'active' ? '#22c55e' : '#ef4444';
  }

  getStockStatus(stock: number): { text: string; color: string } {
    if (stock === 0) {
      return { text: 'Out of Stock', color: '#ef4444' };
    } else if (stock < 10) {
      return { text: 'Low Stock', color: '#f59e0b' };
    } else {
      return { text: 'In Stock', color: '#22c55e' };
    }
  }

  onImageError(event: any): void {
    // Replace with a fallback image when the original fails to load
    event.target.src = 'https://via.placeholder.com/300x300/e5e7eb/6b7280?text=No+Image';
  }

  onImageLoad(event: any): void {
    // Add loaded class for animation
    event.target.classList.add('loaded');
  }
}

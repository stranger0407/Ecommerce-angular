import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { SalesReport, SalesFilters } from '../models/sales.model';

@Injectable({
  providedIn: 'root'
})
export class SalesService {
  private salesData: SalesReport = {
    totalRevenue: 15847.92,
    totalOrders: 47,
    averageOrderValue: 337.18,
    topProducts: [
      {
        productId: '1',
        productName: 'Wireless Bluetooth Headphones',
        totalSales: 4499.85,
        unitsSold: 15
      },
      {
        productId: '2',
        productName: 'Smart Fitness Watch',
        totalSales: 3999.80,
        unitsSold: 20
      },
      {
        productId: '3',
        productName: 'Organic Cotton T-Shirt',
        totalSales: 2999.00,
        unitsSold: 100
      },
      {
        productId: '4',
        productName: 'Premium Coffee Beans',
        totalSales: 2249.10,
        unitsSold: 90
      },
      {
        productId: '5',
        productName: 'Eco-Friendly Water Bottle',
        totalSales: 1049.75,
        unitsSold: 30
      }
    ],
    revenueByMonth: [
      { month: 'Jan', revenue: 2450.00, orders: 8 },
      { month: 'Feb', revenue: 2890.50, orders: 12 },
      { month: 'Mar', revenue: 1950.75, orders: 6 },
      { month: 'Apr', revenue: 3200.25, orders: 10 },
      { month: 'May', revenue: 2750.00, orders: 9 },
      { month: 'Jun', revenue: 1850.42, orders: 5 },
      { month: 'Jul', revenue: 3950.80, orders: 15 },
      { month: 'Aug', revenue: 4805.20, orders: 18 }
    ],
    ordersByStatus: [
      { status: 'delivered', count: 28, percentage: 59.6 },
      { status: 'shipped', count: 12, percentage: 25.5 },
      { status: 'processing', count: 5, percentage: 10.6 },
      { status: 'pending', count: 2, percentage: 4.3 }
    ]
  };

  getSalesReport(filters?: SalesFilters): Observable<SalesReport> {
    // In a real app, you would filter the data based on the filters
    // For now, we'll return the same data regardless of filters
    return of(this.salesData).pipe(delay(800));
  }

  getRevenueData(filters?: SalesFilters): Observable<any[]> {
    const revenueData = this.salesData.revenueByMonth.map(item => ({
      name: item.month,
      value: item.revenue
    }));
    return of(revenueData).pipe(delay(500));
  }

  getOrderStatusData(): Observable<any[]> {
    const statusData = this.salesData.ordersByStatus.map(item => ({
      name: item.status,
      value: item.count
    }));
    return of(statusData).pipe(delay(500));
  }

  getTopProductsData(): Observable<any[]> {
    const topProducts = this.salesData.topProducts.slice(0, 5).map(item => ({
      name: item.productName,
      value: item.totalSales
    }));
    return of(topProducts).pipe(delay(500));
  }
}

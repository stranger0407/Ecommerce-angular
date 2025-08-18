import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SalesService } from '../../services/sales.service';
import { SalesReport } from '../../models/sales.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  salesReport?: SalesReport;
  loading = true;

  constructor(private salesService: SalesService) {}

  ngOnInit(): void {
    this.loadSalesReport();
  }

  loadSalesReport(): void {
    this.loading = true;
    this.salesService.getSalesReport().subscribe({
      next: (report) => {
        this.salesReport = report;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading sales report:', error);
        this.loading = false;
      }
    });
  }

  getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      delivered: '#22c55e',
      shipped: '#3b82f6',
      processing: '#f59e0b',
      pending: '#ef4444'
    };
    return colors[status] || '#6b7280';
  }
}

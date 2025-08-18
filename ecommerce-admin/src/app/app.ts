import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './app-template.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ecommerce-admin');
  
  navigationItems = [
    { path: '/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/products', icon: '📦', label: 'Products' },
    { path: '/users', icon: '👥', label: 'Users' },
    { path: '/orders', icon: '📋', label: 'Orders' }
  ];
}

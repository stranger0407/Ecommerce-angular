import { Routes } from '@angular/router';
import { 
  DashboardComponent, 
  ProductsComponent, 
  ProductFormComponent, 
  UsersComponent, 
  OrdersComponent 
} from './components';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { 
    path: 'dashboard', 
    component: DashboardComponent
  },
  { 
    path: 'products', 
    component: ProductsComponent
  },
  { 
    path: 'products/new', 
    component: ProductFormComponent
  },
  { 
    path: 'products/edit/:id', 
    component: ProductFormComponent
  },
  { 
    path: 'users', 
    component: UsersComponent
  },
  { 
    path: 'orders', 
    component: OrdersComponent
  },
  { path: '**', redirectTo: '/dashboard' }
];

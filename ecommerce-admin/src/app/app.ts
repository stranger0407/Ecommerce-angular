import { Component, signal, computed, HostListener, ElementRef, ViewChild } from '@angular/core';
import { RouterOutlet, RouterModule, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter, map } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './app-template.html',
  styleUrl: './app.scss'
})
export class App {
  @ViewChild('sidebar') sidebar!: ElementRef;
  
  protected readonly title = signal('ecommerce-admin');
  
  // Sidebar state
  sidebarOpen = signal(true);
  
  // Current page tracking
  currentPageTitle = signal('Dashboard');
  
  navigationItems = [
    { path: '/dashboard', icon: '📊', label: 'Dashboard', badge: null },
    { path: '/products', icon: '📦', label: 'Products', badge: null },
    { path: '/users', icon: '👥', label: 'Users', badge: '5' },
    { path: '/orders', icon: '📋', label: 'Orders', badge: '12' }
  ];

  constructor(private router: Router) {
    // Track current route for breadcrumb
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map((event: NavigationEnd) => event.urlAfterRedirects)
    ).subscribe(url => {
      this.updatePageTitle(url);
    });

    // Handle initial screen size
    this.checkScreenSize();
  }

  toggleSidebar() {
    this.sidebarOpen.set(!this.sidebarOpen());
  }

  closeSidebar() {
    this.sidebarOpen.set(false);
  }

  closeSidebarOnMobile() {
    if (window.innerWidth <= 1024) {
      this.closeSidebar();
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.checkScreenSize();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    // Close sidebar when clicking outside on mobile/tablet
    const isMobile = window.innerWidth <= 1024;
    if (isMobile && this.sidebarOpen()) {
      const target = event.target as HTMLElement;
      const sidebar = this.sidebar?.nativeElement;
      const menuToggle = document.querySelector('.menu-toggle');
      const overlay = document.querySelector('.sidebar-overlay');
      
      // Don't close if clicking on sidebar, menu toggle, or their children
      if (sidebar && !sidebar.contains(target) && 
          !menuToggle?.contains(target) && 
          (overlay?.contains(target) || !sidebar.contains(target))) {
        this.closeSidebar();
      }
    }
  }

  private checkScreenSize() {
    const isMobile = window.innerWidth <= 1024;
    if (isMobile) {
      this.sidebarOpen.set(false);
    } else {
      this.sidebarOpen.set(true);
    }
  }

  private updatePageTitle(url: string) {
    const titleMap: { [key: string]: string } = {
      '/dashboard': 'Dashboard',
      '/products': 'Products',
      '/users': 'Users',
      '/orders': 'Orders'
    };

    const basePath = '/' + url.split('/')[1];
    this.currentPageTitle.set(titleMap[basePath] || 'Dashboard');
  }
}

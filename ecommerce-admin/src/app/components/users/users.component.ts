import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { User, UserFilters } from '../../models/user.model';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  loading = true;
  
  filters: UserFilters = {};
  showDeleteModal = false;
  userToDelete?: User;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.userService.getUsers(this.filters).subscribe({
      next: (users) => {
        this.users = users;
        this.filteredUsers = users;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    this.loadUsers();
  }

  clearFilters(): void {
    this.filters = {};
    this.loadUsers();
  }

  blockUser(user: User): void {
    this.userService.blockUser(user.id).subscribe({
      next: () => {
        this.loadUsers();
      },
      error: (error) => {
        console.error('Error blocking user:', error);
      }
    });
  }

  unblockUser(user: User): void {
    this.userService.unblockUser(user.id).subscribe({
      next: () => {
        this.loadUsers();
      },
      error: (error) => {
        console.error('Error unblocking user:', error);
      }
    });
  }

  openDeleteModal(user: User): void {
    this.userToDelete = user;
    this.showDeleteModal = true;
  }

  closeDeleteModal(): void {
    this.showDeleteModal = false;
    this.userToDelete = undefined;
  }

  confirmDelete(): void {
    if (this.userToDelete) {
      this.userService.deleteUser(this.userToDelete.id).subscribe({
        next: () => {
          this.loadUsers();
          this.closeDeleteModal();
        },
        error: (error) => {
          console.error('Error deleting user:', error);
          this.closeDeleteModal();
        }
      });
    }
  }

  getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      active: '#22c55e',
      blocked: '#ef4444',
      inactive: '#6b7280'
    };
    return colors[status] || '#6b7280';
  }

  getRoleColor(role: string): string {
    return role === 'admin' ? '#8b5cf6' : '#3b82f6';
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  onImageError(event: any, user: User): void {
    // Fallback to a default avatar with user initials
    const initials = `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`;
    event.target.src = `https://ui-avatars.com/api/?name=${initials}&background=3b82f6&color=ffffff&size=100`;
  }

  getFullName(user: User): string {
    return `${user.firstName} ${user.lastName}`;
  }
}

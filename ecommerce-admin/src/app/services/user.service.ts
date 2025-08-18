import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';
import { User, UserFilters } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: User[] = [
    {
      id: '1',
      username: 'john_doe',
      email: 'john.doe@example.com',
      firstName: 'John',
      lastName: 'Doe',
      role: 'customer',
      status: 'active',
      createdAt: new Date('2024-01-15'),
      lastLogin: new Date('2024-08-17'),
      avatar: 'https://via.placeholder.com/50x50?text=JD'
    },
    {
      id: '2',
      username: 'jane_smith',
      email: 'jane.smith@example.com',
      firstName: 'Jane',
      lastName: 'Smith',
      role: 'customer',
      status: 'active',
      createdAt: new Date('2024-02-10'),
      lastLogin: new Date('2024-08-16'),
      avatar: 'https://via.placeholder.com/50x50?text=JS'
    },
    {
      id: '3',
      username: 'admin_user',
      email: 'admin@example.com',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin',
      status: 'active',
      createdAt: new Date('2024-01-01'),
      lastLogin: new Date('2024-08-18'),
      avatar: 'https://via.placeholder.com/50x50?text=AU'
    },
    {
      id: '4',
      username: 'mike_wilson',
      email: 'mike.wilson@example.com',
      firstName: 'Mike',
      lastName: 'Wilson',
      role: 'customer',
      status: 'blocked',
      createdAt: new Date('2024-03-01'),
      lastLogin: new Date('2024-07-30'),
      avatar: 'https://via.placeholder.com/50x50?text=MW'
    },
    {
      id: '5',
      username: 'sarah_jones',
      email: 'sarah.jones@example.com',
      firstName: 'Sarah',
      lastName: 'Jones',
      role: 'customer',
      status: 'inactive',
      createdAt: new Date('2024-04-15'),
      lastLogin: new Date('2024-06-01'),
      avatar: 'https://via.placeholder.com/50x50?text=SJ'
    }
  ];

  getUsers(filters?: UserFilters): Observable<User[]> {
    let filteredUsers = [...this.users];

    if (filters) {
      if (filters.role) {
        filteredUsers = filteredUsers.filter(u => u.role === filters.role);
      }
      if (filters.status) {
        filteredUsers = filteredUsers.filter(u => u.status === filters.status);
      }
      if (filters.search) {
        const search = filters.search.toLowerCase();
        filteredUsers = filteredUsers.filter(u => 
          u.username.toLowerCase().includes(search) ||
          u.email.toLowerCase().includes(search) ||
          u.firstName.toLowerCase().includes(search) ||
          u.lastName.toLowerCase().includes(search)
        );
      }
    }

    return of(filteredUsers).pipe(delay(500));
  }

  getUser(id: string): Observable<User | undefined> {
    const user = this.users.find(u => u.id === id);
    return of(user).pipe(delay(300));
  }

  updateUser(id: string, user: Partial<User>): Observable<User> {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) {
      return throwError(() => new Error('User not found'));
    }
    
    this.users[index] = {
      ...this.users[index],
      ...user,
      id
    };
    
    return of(this.users[index]).pipe(delay(800));
  }

  blockUser(id: string): Observable<User> {
    return this.updateUser(id, { status: 'blocked' });
  }

  unblockUser(id: string): Observable<User> {
    return this.updateUser(id, { status: 'active' });
  }

  deleteUser(id: string): Observable<boolean> {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) {
      return throwError(() => new Error('User not found'));
    }
    
    this.users.splice(index, 1);
    return of(true).pipe(delay(500));
  }
}

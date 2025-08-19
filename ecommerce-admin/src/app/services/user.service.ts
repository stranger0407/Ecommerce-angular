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
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face&auto=format'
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
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b1e7?w=100&h=100&fit=crop&crop=face&auto=format'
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
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face&auto=format'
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
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face&auto=format'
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
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face&auto=format'
    },
    {
      id: '6',
      username: 'alex_chen',
      email: 'alex.chen@example.com',
      firstName: 'Alex',
      lastName: 'Chen',
      role: 'customer',
      status: 'active',
      createdAt: new Date('2024-05-20'),
      lastLogin: new Date('2024-08-15'),
      avatar: 'https://images.unsplash.com/photo-1507101105822-7472b28e22ac?w=100&h=100&fit=crop&crop=face&auto=format'
    },
    {
      id: '7',
      username: 'emma_davis',
      email: 'emma.davis@example.com',
      firstName: 'Emma',
      lastName: 'Davis',
      role: 'admin',
      status: 'active',
      createdAt: new Date('2024-06-10'),
      lastLogin: new Date('2024-08-18'),
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face&auto=format'
    },
    {
      id: '8',
      username: 'david_brown',
      email: 'david.brown@example.com',
      firstName: 'David',
      lastName: 'Brown',
      role: 'customer',
      status: 'active',
      createdAt: new Date('2024-07-05'),
      lastLogin: new Date('2024-08-10'),
      avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop&crop=face&auto=format'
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

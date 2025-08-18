export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'customer';
  status: 'active' | 'blocked' | 'inactive';
  createdAt: Date;
  lastLogin?: Date;
  avatar?: string;
}

export interface UserFilters {
  role?: string;
  status?: string;
  search?: string;
}

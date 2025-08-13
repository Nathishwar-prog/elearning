import { User, LoginCredentials, RegisterData } from '@/types';

// Simulated authentication functions using localStorage
export class AuthService {
  private static readonly STORAGE_KEY = 'elearning_auth';
  private static readonly USERS_KEY = 'elearning_users';

  static getStoredAuth(): { user: User | null; token: string | null } {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error parsing stored auth:', error);
    }
    return { user: null, token: null };
  }

  static setStoredAuth(user: User, token: string): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify({ user, token }));
  }

  static clearStoredAuth(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  static getUsers(): User[] {
    try {
      const users = localStorage.getItem(this.USERS_KEY);
      return users ? JSON.parse(users) : [];
    } catch {
      return [];
    }
  }

  static saveUsers(users: User[]): void {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  static async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = this.getUsers();
        const user = users.find(u => u.email === credentials.email);
        
        if (!user) {
          reject(new Error('User not found'));
          return;
        }

        // In a real app, you'd verify the password hash
        if (credentials.password === 'password123') {
          const token = `jwt_token_${user.id}_${Date.now()}`;
          this.setStoredAuth(user, token);
          resolve({ user, token });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
  }

  static async register(data: RegisterData): Promise<{ user: User; token: string }> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = this.getUsers();
        
        if (users.find(u => u.email === data.email)) {
          reject(new Error('User already exists'));
          return;
        }

        const newUser: User = {
          id: `user_${Date.now()}`,
          email: data.email,
          firstName: data.firstName,
          lastName: data.lastName,
          role: 'user',
          createdAt: new Date().toISOString(),
          isActive: true,
          emailVerified: true,
        };

        users.push(newUser);
        this.saveUsers(users);

        const token = `jwt_token_${newUser.id}_${Date.now()}`;
        this.setStoredAuth(newUser, token);
        resolve({ user: newUser, token });
      }, 1000);
    });
  }

  static async logout(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.clearStoredAuth();
        resolve();
      }, 500);
    });
  }

  static initializeDefaultUsers(): void {
    const existingUsers = this.getUsers();
    if (existingUsers.length === 0) {
      const defaultUsers: User[] = [
        {
          id: 'admin_1',
          email: 'admin@smartlearning.com',
          firstName: 'Admin',
          lastName: 'User',
          role: 'admin',
          createdAt: new Date().toISOString(),
          isActive: true,
          emailVerified: true,
        },
        {
          id: 'instructor_1',
          email: 'instructor@smartlearning.com',
          firstName: 'Jane',
          lastName: 'Smith',
          role: 'instructor',
          createdAt: new Date().toISOString(),
          isActive: true,
          emailVerified: true,
        },
        {
          id: 'user_demo',
          email: 'demo@smartlearning.com',
          firstName: 'Demo',
          lastName: 'User',
          role: 'user',
          createdAt: new Date().toISOString(),
          isActive: true,
          emailVerified: true,
        },
      ];
      this.saveUsers(defaultUsers);
    }
  }
}

// Initialize default users on module load
if (typeof window !== 'undefined') {
  AuthService.initializeDefaultUsers();
}
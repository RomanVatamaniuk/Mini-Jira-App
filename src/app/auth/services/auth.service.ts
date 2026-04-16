import { Injectable, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../interfaces/user.interface';
import { LoginCredentials } from '../interfaces/login-credentials.type';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private router = inject(Router);
  
  currentUser = signal<User | null>(this.getUserFromStorage());

  register(userData: User): boolean {
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (users.some(u => u.email === userData.email)) {
      return false;
    }

    users.push(userData);
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }

  login(credentials: LoginCredentials): boolean {
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(
      (u) => u.email === credentials.email && u.password === credentials.password
    );
    
    if (user) {
      const { password, ...userWithoutPassword } = user;
      
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      this.currentUser.set(userWithoutPassword);
      this.router.navigate(['/dashboard']);
      return true;
    }
    return false;
  }

  logout(navigateToLogin: boolean = true): void {
    localStorage.removeItem('user');
    this.currentUser.set(null);
    
    if (navigateToLogin) {
      this.router.navigate(['/login']);
    }
  }

  private getUserFromStorage(): User | null {
    const storedUser = localStorage.getItem('user');
    return storedUser ? (JSON.parse(storedUser) as User) : null;
  }

  getAllUsers(): User[] {
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    return users.map(({ password, ...user }) => user);
  }

  deleteUser(email: string): void {
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.filter(u => u.email !== email);
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    this.logout();
  }
}
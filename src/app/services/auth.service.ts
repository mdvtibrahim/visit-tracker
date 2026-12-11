import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { LoggedInUser, User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private usersKey = 'users';
  private loggedInKey = 'loggedInUser';

  constructor(private router: Router) {
    this.addDefaultUsers();
  }
  private addDefaultUsers() {
    if (localStorage.getItem(this.usersKey)) {
      return;
    }
    const users: User[] = [
      { username: 'user1@localhost', password: 'user1@12345678', role: 'member' },
      { username: 'user2@localhost', password: 'user2@12345678', role: 'member' },
      { username: 'admin1@localhost', password: 'admin1@87651234', role: 'admin' }
    ];

    localStorage.setItem(this.usersKey, JSON.stringify(users));
  }
  getUsers(): User[] {
    return JSON.parse(localStorage.getItem(this.usersKey) || '[]');
  }

      login(username: string, password: string): boolean {
        const user = this.getUsers().find(u => u.username === username.trim().toLowerCase() && u.password === password);
        if (!user) return false;

        localStorage.setItem(this.loggedInKey, JSON.stringify({ username: user.username, role: user.role }));
        return true;
      }

  logout() {
    localStorage.removeItem(this.loggedInKey);
    this.router.navigate(['/login']);
  }

  getLoggedInUser(): LoggedInUser | null {
    const data = localStorage.getItem(this.loggedInKey);
    return data ? JSON.parse(data) : null;
  }

  isLoggedIn(): boolean {
    return this.getLoggedInUser() !== null;
  }

  hasRole(role: string): boolean {
    const user = this.getLoggedInUser();
    return !!user && user.role === role;
  }
}

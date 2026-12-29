import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { LoginRequest } from '../models/login.model';
import { LoginResponse, LoginUser } from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:7143/api/Users';

  // Login
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials);
  }

  // Save Token
  saveToken(token: string): void {
    sessionStorage.setItem('access_token', token);
  }

  // Get Token
  getToken(): string | null {
    return sessionStorage.getItem('access_token');
  }

  // Save User Information
  saveUser(user: LoginUser): void {
    sessionStorage.setItem('current_user', JSON.stringify(user));
  }

  // Get User Information
  getUser(): LoginUser | null {
    const user = sessionStorage.getItem('current_user');

    if (!user) {
      return null;
    }

    try {
      return JSON.parse(user) as LoginUser;
    } catch {
      return null;
    }
  }

  // Get Current User Role
  getUserRole(): string | null {
    return this.getUser()?.roleName ?? null;
  }

  // Check Authentication
  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  // Logout
  logout(): void {
    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('current_user');
  }
}

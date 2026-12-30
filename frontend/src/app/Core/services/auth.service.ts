import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ForgotPasswordRequest,
  MessageResponse,
  RegisterRequest,
  RegisterResponse,
  ResetPasswordRequest,
} from '../../models/auth-requests.model';

export interface BackendUserDto {
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  photoUrl?: string | null;
  roleName?: string;
  role?: string;
  licenceNumber?: string | null;
}

export interface LoginResponse {
  token?: string;
  Token?: string;
  user?: BackendUserDto;
  User?: BackendUserDto;
  mustChangePassword?: boolean;
  MustChangePassword?: boolean;
}

export interface AuthUser {
  id?: number;
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  photoUrl?: string | null;
  role?: string;
  licenceNumber?: string | null;
}

const TOKEN_KEY = 'safedrive_token';
const USER_KEY = 'safedrive_user';
const MUST_CHANGE_PWD_KEY = 'safedrive_must_change_password';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly baseUrl = `${environment.apiUrl}/api/auth`;

  private readonly tokenSignal = signal<string | null>(localStorage.getItem(TOKEN_KEY));
  private readonly userSignal = signal<AuthUser | null>(this.loadUser());
  private readonly mustChangePasswordSignal = signal<boolean>(
    localStorage.getItem(MUST_CHANGE_PWD_KEY) === 'true',
  );

  readonly token = this.tokenSignal.asReadonly();
  readonly user = this.userSignal.asReadonly();
  readonly mustChangePassword = this.mustChangePasswordSignal.asReadonly();
  readonly isAuthenticated = computed(() => !!this.tokenSignal());

  login(email: string, password: string) {
    return this.http
      .post<LoginResponse>(`${environment.apiUrl}/api/Users/login`, { email, password })
      .pipe(
        tap((res) => {
          const token = res.token ?? res.Token ?? null;
          const rawUser = res.user ?? res.User ?? null;
          const mustChange = Boolean(res.mustChangePassword ?? res.MustChangePassword ?? false);

          if (token) {
            localStorage.setItem(TOKEN_KEY, token);
            this.tokenSignal.set(token);
          }

          if (rawUser) {
            const normalizedUser: AuthUser = {
              fullName: rawUser.fullName,
              email: rawUser.email,
              phoneNumber: rawUser.phoneNumber,
              photoUrl: rawUser.photoUrl,
              role: rawUser.roleName ?? rawUser.role,
              licenceNumber: rawUser.licenceNumber,
            };
            localStorage.setItem(USER_KEY, JSON.stringify(normalizedUser));
            this.userSignal.set(normalizedUser);
          }

          localStorage.setItem(MUST_CHANGE_PWD_KEY, String(mustChange));
          this.mustChangePasswordSignal.set(mustChange);
        }),
      );
  }

  register(payload: RegisterRequest) {
    return this.http.post<RegisterResponse>(`${this.baseUrl}/register`, payload);
  }

  forgotPassword(payload: ForgotPasswordRequest) {
    return this.http.post<MessageResponse>(`${this.baseUrl}/forgot-password`, payload);
  }

  resetPassword(payload: ResetPasswordRequest) {
    return this.http.post<MessageResponse>(`${this.baseUrl}/reset-password`, payload);
  }

  logout(redirectToLogin = true) {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(MUST_CHANGE_PWD_KEY);
    this.tokenSignal.set(null);
    this.userSignal.set(null);
    this.mustChangePasswordSignal.set(false);
    if (redirectToLogin) {
      this.router.navigate(['/login']);
    }
  }

  private loadUser(): AuthUser | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  }
}

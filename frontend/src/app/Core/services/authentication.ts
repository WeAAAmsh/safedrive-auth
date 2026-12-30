import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ChangePasswordRequest, LoginResponse, LoginRequest } from '../../models/LoginDto';
import { UserResponseDto } from '../../models/UserDto';

const ROLE_CLAIM = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';

@Service()
export class Authentication {
  private http = inject(HttpClient);
  private router = inject(Router);
  private readonly baseUrl = `${environment.apiUrl}/Users`;

  private session = signal<LoginResponse | null>(Authentication.loadSavedSession());

  readonly currentSession = this.session.asReadonly();

  private static loadSavedSession(): LoginResponse | null {
    try {
      return JSON.parse(localStorage.getItem('session') ?? 'null');
    } catch {
      localStorage.removeItem('session');
      return null;
    }
  }

  private tokenData = computed(() => {
    const token = this.session()?.token;
    if (!token) return null;
    try {
      return jwtDecode<Record<string, unknown>>(token);
    } catch {
      return null;
    }
  });

  role = computed(() => this.tokenData()?.[ROLE_CLAIM]);
  isAdmin = computed(() => this.role() === 'Admin');

  login(body: LoginRequest) {
    return this.http
      .post<LoginResponse>(`${this.baseUrl}/login`, body)
      .pipe(tap(response => this.saveSession(response)));
  }

  changePassword(body: ChangePasswordRequest) {
    return this.http
      .post<LoginResponse>(`${this.baseUrl}/ChangePassword`, body)
      .pipe(tap(response => this.saveSession(response)));
  }

  isLoggedIn(): boolean {
    const exp = this.tokenData()?.['exp'] as number | undefined;
    return !!exp && exp * 1000 > Date.now();
  }

  getToken(): string | null {
    return this.isLoggedIn() ? this.session()!.token : null;
  }

  logout(): void {
    this.session.set(null);
    localStorage.removeItem('session');
    this.router.navigateByUrl('/login');
  }

  private saveSession(response: LoginResponse): void {
    this.session.set(response);
    localStorage.setItem('session', JSON.stringify(response));
  }

  updateUser(user: UserResponseDto): void {
    const session = this.session();
    if (session) this.saveSession({ ...session, user });
  }
}

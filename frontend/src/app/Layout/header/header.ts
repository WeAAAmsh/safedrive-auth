import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../Core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="navbar">
      <a routerLink="/" class="brand">SafeDrive</a>

      <nav class="nav-links">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
          Home
        </a>

        @if (auth.isAuthenticated()) {
          <a routerLink="/admin" routerLinkActive="active">Dashboard</a>
          <span class="user-badge">{{ auth.user()?.fullName || auth.user()?.email }}</span>
          <button type="button" class="btn-logout" (click)="onLogout()">Logout</button>
        } @else {
          <a routerLink="/login" routerLinkActive="active">Login</a>
          <a routerLink="/register" routerLinkActive="active">Register</a>
        }
      </nav>
    </header>
  `,
  styles: [
    `
      .navbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.75rem 1.5rem;
        border-bottom: 1px solid #e5e7eb;
      }
      .nav-links {
        display: flex;
        align-items: center;
        gap: 1rem;
      }
      .active {
        font-weight: 600;
        text-decoration: underline;
      }
      .user-badge {
        font-size: 0.9rem;
        opacity: 0.85;
      }
      .btn-logout {
        padding: 0.4rem 0.9rem;
        border: 1px solid #dc2626;
        background: transparent;
        color: #dc2626;
        border-radius: 6px;
        cursor: pointer;
      }
      .btn-logout:hover {
        background: #dc2626;
        color: #fff;
      }
    `,
  ],
})
export class Header {
  protected readonly auth = inject(AuthService);

  onLogout(): void {
    this.auth.logout(true);
  }
}

export { Header as HeaderComponent };

import { Component, inject } from '@angular/core';
import { AuthService } from '../../Core/services/auth.service';

@Component({
  selector: 'app-my-home',
  template: `
    <div class="auth-card">
      <h2>Welcome, {{ auth.user()?.fullName }}</h2>
      <p>{{ auth.user()?.email }}</p>
      <button type="button" (click)="auth.logout()">Logout</button>
    </div>
  `,
  styleUrl: '../auth.css',
})
export class MyHome {
  readonly auth = inject(AuthService);
}
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../Core/services/auth.service';

@Component({
  selector: 'app-register',
  styleUrl: '../auth.css',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-card">
      <h2>Create Account</h2>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <label>
          Full Name
          <input type="text" formControlName="fullName" />
        </label>

        <label>
          Email
          <input type="email" formControlName="email" />
        </label>

        <label>
          Phone Number
          <input type="tel" formControlName="phoneNumber" />
        </label>

        <label>
          Password
          <input type="password" formControlName="password" />
        </label>

        <label>
          Confirm Password
          <input type="password" formControlName="confirmPassword" />
        </label>

        @if (errorMsg()) {
          <p class="error">{{ errorMsg() }}</p>
        }
        @if (successMsg()) {
          <p class="success">{{ successMsg() }}</p>
        }

        <button type="submit" [disabled]="form.invalid || loading()">
          {{ loading() ? 'Creating...' : 'Register' }}
        </button>
      </form>

      <p>Already have an account? <a routerLink="/login">Login</a></p>
    </div>
  `,
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly loading = signal(false);
  readonly errorMsg = signal<string | null>(null);
  readonly successMsg = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.maxLength(150)]],
    email: ['', [Validators.required, Validators.email]],
    phoneNumber: ['', [Validators.required, Validators.maxLength(30)]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirmPassword: ['', [Validators.required]],
  });

  onSubmit(): void {
    this.errorMsg.set(null);
    this.successMsg.set(null);

    const raw = this.form.getRawValue();
    if (raw.password !== raw.confirmPassword) {
      this.errorMsg.set('Passwords do not match.');
      return;
    }

    this.loading.set(true);
    this.auth.register(raw).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.successMsg.set(res.message || 'Account created successfully.');
        setTimeout(() => this.router.navigate(['/login']), 900);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(err?.error?.message ?? err?.error?.detail ?? 'Registration failed.');
      },
    });
  }
}

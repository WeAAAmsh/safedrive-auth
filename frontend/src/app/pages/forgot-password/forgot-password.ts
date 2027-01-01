import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../Core/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  styleUrl: '../auth.css',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-card">
      <h2>Forgot Password</h2>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <label>
          Email
          <input type="email" formControlName="email" />
@if (form.controls.email.touched && form.controls.email.invalid) { <small class="error" style="display:block;color:#d92d20">{{ form.controls.email.hasError('required') ? 'This field is required.' : form.controls.email.hasError('email') ? 'Enter a valid email.' : 'At least 8 characters.' }}</small> }
        </label>

        @if (errorMsg()) {
          <p class="error">{{ errorMsg() }}</p>
        }
        @if (message()) {
          <p class="success">{{ message() }}</p>
        }

        <button type="submit" [disabled]="loading()">
          {{ loading() ? 'Sending...' : 'Send Reset Link' }}
        </button>
      </form>

      <p><a routerLink="/login">Back to Login</a></p>
    </div>
  `,
})
export class ForgotPasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);

  readonly loading = signal(false);
  readonly errorMsg = signal<string | null>(null);
  readonly message = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  onSubmit(): void { if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.errorMsg.set(null);
    this.message.set(null);
    this.loading.set(true);

    this.auth.forgotPassword(this.form.getRawValue()).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.message.set(res.message || 'If that email is registered, a reset link has been sent.');
      },
      error: () => {
        this.loading.set(false);
        this.errorMsg.set('Could not process your request. Please try again.');
      },
    });
  }
}

import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../Core/services/auth.service';

@Component({
  selector: 'app-reset-password',
  styleUrl: '../auth.css',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-card">
      <h2>Reset Password</h2>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        

        <label>
          New Password
          <input type="password" formControlName="newPassword" />
@if (form.controls.newPassword.touched && form.controls.newPassword.invalid) { <small class="error" style="display:block;color:#d92d20">{{ form.controls.newPassword.hasError('required') ? 'This field is required.' : form.controls.newPassword.hasError('email') ? 'Enter a valid email.' : 'At least 8 characters.' }}</small> }
        </label>

        <label>
          Confirm New Password
          <input type="password" formControlName="confirmNewPassword" />
@if (form.controls.confirmNewPassword.touched && form.controls.confirmNewPassword.invalid) { <small class="error" style="display:block;color:#d92d20">{{ form.controls.confirmNewPassword.hasError('required') ? 'This field is required.' : form.controls.confirmNewPassword.hasError('email') ? 'Enter a valid email.' : 'At least 8 characters.' }}</small> }
@if (form.controls.confirmNewPassword.touched && form.controls.confirmNewPassword.value && form.controls.confirmNewPassword.value !== form.controls.newPassword.value) { <small class="error" style="display:block;color:#d92d20">Passwords do not match.</small> }
        </label>

        @if (errorMsg()) {
          <p class="error">{{ errorMsg() }}</p>
        }
        @if (successMsg()) {
          <p class="success">{{ successMsg() }}</p>
        }

        <button type="submit" [disabled]="loading()">
          {{ loading() ? 'Updating...' : 'Reset Password' }}
        </button>
      </form>

      <p><a routerLink="/login">Back to Login</a></p>
    </div>
  `,
})
export class ResetPasswordComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly auth = inject(AuthService);

  readonly loading = signal(false);
  readonly errorMsg = signal<string | null>(null);
  readonly successMsg = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    token: ['', [Validators.required]],
    newPassword: ['', [Validators.required, Validators.minLength(8)]],
    confirmNewPassword: ['', [Validators.required]],
  });

  ngOnInit(): void {
    const tokenFromUrl = this.route.snapshot.queryParamMap.get('token');
    if (tokenFromUrl) {
      this.form.patchValue({ token: tokenFromUrl });
    } else {
      this.errorMsg.set('Reset link is invalid or expired.');
    }
  }

  onSubmit(): void { if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.errorMsg.set(null);
    this.successMsg.set(null);

    const raw = this.form.getRawValue();
    if (raw.newPassword !== raw.confirmNewPassword) {
      this.errorMsg.set('Passwords do not match.');
      return;
    }

    this.loading.set(true);
    this.auth.resetPassword(raw).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.successMsg.set(res.message || 'Password has been reset successfully.');
        setTimeout(() => this.router.navigate(['/login'], { queryParams: { reset: 1 } }), 900);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(err?.error?.detail ?? 'Reset link is invalid or expired.');
      },
    });
  }
}

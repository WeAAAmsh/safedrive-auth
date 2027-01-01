import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../Core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly loading = signal(false);
  readonly errorMsg = signal<string | null>(null); readonly done = this.route.snapshot.queryParamMap.has('registered') ? 'Account created. Please log in.' : this.route.snapshot.queryParamMap.has('reset') ? 'Password updated. Please log in.' : '';

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  onSubmit(): void { if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    if (this.form.invalid) return;

    this.errorMsg.set(null);
    this.loading.set(true);

    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).subscribe({
      next: () => {
        this.loading.set(false);
        const role = (this.auth.user()?.role ?? '').toLowerCase();
        const defaultRoute = role === 'admin' || role === 'safetymanager' ? '/admin' : '/my-home';

        const rawReturnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        const safeReturnUrl =
          rawReturnUrl && rawReturnUrl.startsWith('/') && !rawReturnUrl.startsWith('//')
            ? rawReturnUrl
            : defaultRoute;

        this.router.navigateByUrl(safeReturnUrl);
      },
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(
          err?.error?.message ?? err?.error?.detail ?? 'Invalid email or password.',
        );
      },
    });
  }
}

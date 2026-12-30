import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Authentication } from '../../Core/services/authentication';
import { TemplateStyleService } from '../../Core/services/template-style';
import { ToastService } from '../../Core/services/toast-service';
import { EnglishOnly } from '../../Shared/Directive/english-only';

@Component({
  imports: [ReactiveFormsModule, RouterLink, EnglishOnly],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(Authentication);
  private router = inject(Router);
  private toast = inject(ToastService);

  hidePassword = signal(true);
  serverError = signal('');
  saving = signal(false);

  loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  constructor() {
    inject(TemplateStyleService).useTemplate('public');
  }

  submit() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.serverError.set('');
    this.saving.set(true);

    this.auth.login(this.loginForm.getRawValue()).subscribe({
      next: response => {
        if (response.mustChangePassword) {
          this.router.navigateByUrl('/change-password');
        } else if (this.auth.isAdmin()) {
          window.location.assign('/admin');
        } else {
          this.toast.success('Welcome back!', 'Logged in');
          this.router.navigateByUrl('/');
        }
      },
      error: (error: HttpErrorResponse) => {
        this.saving.set(false);
        if (error.status === 401) {
          this.serverError.set('Invalid email or password');
        } else if (error.status === 429) {
          this.serverError.set('Too many attempts, please wait a minute');
        } else if (error.status === 0) {
          this.serverError.set('Cannot reach the server');
        } else {
          this.serverError.set('Something went wrong, please try again');
        }
      },
    });
  }
}
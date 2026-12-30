import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Authentication } from '../../Core/services/authentication';
import { TemplateStyleService } from '../../Core/services/template-style';
import { ToastService } from '../../Core/services/toast-service';
import { strongPassword } from '../../Core/validators/password';

function passwordsMatch(group: AbstractControl) {
  const { newPassword, confirmNewPassword } = group.value;
  return newPassword === confirmNewPassword ? null : { mismatch: true };
}

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-change-password',
  styleUrl: '../login/login.css',
  templateUrl: './change-password.html',
})
export class ChangePassword {
  private fb = inject(FormBuilder);
  private auth = inject(Authentication);
  private router = inject(Router);
  private toast = inject(ToastService);

  serverError = signal('');
  saving = signal(false);

  mustChange = computed(() => !!this.auth.currentSession()?.mustChangePassword);

  backUrl = computed(() => (this.auth.isAdmin() ? '/admin/profile' : '/profile'));

  form = this.fb.nonNullable.group(
    {
      currentPassword: ['', [Validators.required]],
      newPassword: ['', [Validators.required, strongPassword]],
      confirmNewPassword: ['', [Validators.required]],
    },
    { validators: passwordsMatch },
  );

  constructor() {
    inject(TemplateStyleService).useTemplate('public');
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.serverError.set('');
    this.saving.set(true);

    this.auth.changePassword(this.form.getRawValue()).subscribe({
      next: () => {
        if (this.auth.isAdmin()) {
          window.location.assign('/admin');
        } else {
          this.toast.success('Your password was changed');
          this.router.navigateByUrl('/');
        }
      },
      error: (error: HttpErrorResponse) => {
        this.saving.set(false);
        this.serverError.set(error.error?.detail ?? 'Something went wrong, please try again');
      },
    });
  }

  logout() {
    this.auth.logout();
  }
}
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Users } from '../../../Core/services/users';
import { ToastService } from '../../../Core/services/toast-service';
import { strongPassword } from '../../../Core/validators/password';
import { EnglishOnly } from '../../../Shared/Directive/english-only';

@Component({
  imports: [ReactiveFormsModule, EnglishOnly],
  selector: 'app-create-user',
  templateUrl: './create-user.html',
})
export class CreateUser {
  private fb = inject(FormBuilder);
  private users = inject(Users);
  private toast = inject(ToastService);

  readonly roles = [
    { id: 1, name: 'Admin' },
    { id: 2, name: 'Safety Manager' },
    { id: 3, name: 'Driver' },
  ];
  readonly driverRoleId = 3;
  saving = signal(false);

  form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.maxLength(150)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
    phoneNumber: ['', [Validators.required, Validators.maxLength(30)]],
    roleId: [3, [Validators.required]],
    password: ['', [Validators.required, strongPassword]],
    licenceNumber: ['', [Validators.maxLength(50)]],
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const body = {
      ...value,
      licenceNumber: value.roleId === this.driverRoleId ? value.licenceNumber || null : null,
    };

    this.saving.set(true);
    this.users.createAccount(body).subscribe({
      next: () => {
        this.saving.set(false);
        this.toast.success(`Account created for ${body.email}`, 'Account created');
        this.form.reset();
      },
      error: (error: HttpErrorResponse) => {
        this.saving.set(false);
        if (error.status < 500 && error.status !== 0) {
          this.toast.error(error.error?.detail ?? 'Could not create the account');
        }
      },
    });
  }
}
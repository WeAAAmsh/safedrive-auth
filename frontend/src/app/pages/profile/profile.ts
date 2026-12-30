import { DatePipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Authentication } from '../../Core/services/authentication';
import { TemplateStyleService } from '../../Core/services/template-style';
import { Users } from '../../Core/services/users';
import { ToastService } from '../../Core/services/toast-service';
import { UserResponseDto } from '../../models/UserDto';

@Component({
  imports: [ReactiveFormsModule, RouterLink, DatePipe],
  selector: 'app-profile',
  templateUrl: './profile.html',
})
export class Profile implements OnInit {
  private fb = inject(FormBuilder);
  private auth = inject(Authentication);
  private templates = inject(TemplateStyleService);
  private toast = inject(ToastService);
  users = inject(Users);

  readonly standalone = !!inject(ActivatedRoute).snapshot.data['standalone'];

  profile = signal<UserResponseDto | null>(null);
  saving = signal(false);
  loading = signal(true);

  form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.maxLength(150)]],
    phoneNumber: ['', [Validators.required, Validators.maxLength(30)]],
  });

  ngOnInit(): void {
    if (this.standalone) this.templates.useTemplate('admin');

    this.users.getMyProfile().subscribe({
      next: profile => {
        this.loading.set(false);
        this.profile.set(profile);
        this.form.patchValue(profile);
      },
      error: error => {
        this.loading.set(false);
        this.showError(error);
      },
    });
  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.saving.set(true);
    this.users.updateMyProfile(this.form.getRawValue()).subscribe({
      next: profile => this.done(profile, 'Profile updated'),
      error: error => this.showError(error),
    });
  }

  upload(input: HTMLInputElement) {
    const file = input.files?.[0];
    if (!file) return;

    this.users.uploadPhoto(file).subscribe({
      next: profile => this.done(profile, 'Photo updated'),
      error: error => this.showError(error),
    });
    input.value = '';
  }

  private done(profile: UserResponseDto, message: string) {
    this.saving.set(false);
    this.profile.set(profile);
    this.auth.updateUser(profile);
    this.toast.success(message);
  }

  private showError(error: HttpErrorResponse) {
    this.saving.set(false);
    if (error.status < 500 && error.status !== 0) {
      this.toast.error(error.error?.detail ?? 'Something went wrong, please try again');
    }
  }
}
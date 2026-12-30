import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Authentication } from '../../../Core/services/authentication';
import { Users } from '../../../Core/services/users';

@Component({
  imports: [RouterLink],
  selector: 'app-admin-header',
  styleUrl: './admin-header.css',
  templateUrl: './admin-header.html',
})
export class AdminHeader {
  private auth = inject(Authentication);
  users = inject(Users);
  menuOpen = signal(false);

  user = computed(() => this.auth.currentSession()?.user);

  logout() {
    this.auth.logout();
  }
}
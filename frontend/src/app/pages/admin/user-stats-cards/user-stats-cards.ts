import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Users } from '../../../Core/services/users';
import { UserListItem } from '../../../Models/UserDto';

@Component({
  selector: 'app-user-stats-cards',
  templateUrl: './user-stats-cards.html',
})
export class UserStatsCards implements OnInit {
  private usersService = inject(Users);

  users = signal<UserListItem[]>([]);
  loading = signal(true);
  failed = signal(false);

  total = computed(() => this.users().length);
  deactivated = computed(() => this.users().filter(u => !u.isActive).length);

  ngOnInit(): void {
    this.usersService.getUsers().subscribe({
      next: users => {
        this.users.set(users);
        this.loading.set(false);
      },
      error: () => {
        this.failed.set(true);
        this.loading.set(false);
      },
    });
  }
}

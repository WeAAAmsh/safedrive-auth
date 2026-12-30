import { DatePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal, TemplateRef, viewChild } from '@angular/core';
import { Overlay } from '@angular/cdk/overlay';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogActions, MatDialogClose, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { RouterLink } from '@angular/router';
import { Users } from '../../../Core/services/users';
import { ToastService } from '../../../Core/services/toast-service';
import { UserListItem } from '../../../models/UserDto';

@Component({
  imports: [DatePipe, RouterLink, MatButtonModule, MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose],
  selector: 'app-user-list',
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class UserList implements OnInit {
  private usersService = inject(Users);
  private toast = inject(ToastService);
  private dialog = inject(MatDialog);
  private overlay = inject(Overlay);

  private confirmDialog = viewChild.required<TemplateRef<unknown>>('confirmDialog');
  confirmTitle = signal('');
  confirmMessage = signal('');

  private confirm(title: string, message: string, onResult: (ok: boolean) => void) {
    this.confirmTitle.set(title);
    this.confirmMessage.set(message);
    this.dialog
      .open(this.confirmDialog(), {
        width: '400px',

        scrollStrategy: this.overlay.scrollStrategies.noop(),
      })
      .afterClosed()
      .subscribe(result => onResult(result === true));
  }

  users = signal<UserListItem[]>([]);
  loading = signal(true);
  serverError = signal('');

  page = signal(1);

  readonly perPage = 10;
  showAll = signal(false);

  private size = computed(() => (this.showAll() ? Math.max(1, this.users().length) : this.perPage));

  totalPages = computed(() => Math.max(1, Math.ceil(this.users().length / this.size())));

  pageNumbers = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  pagedUsers = computed(() => {
    const start = (this.page() - 1) * this.size();
    return this.users().slice(start, start + this.size());
  });

  goToPage(n: number) {
    this.page.set(Math.min(Math.max(1, n), this.totalPages()));
  }

  changePageSize(select: HTMLSelectElement) {
    this.showAll.set(select.value === 'all');
    this.page.set(1);
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(search = '') {
  this.loading.set(true);
  this.serverError.set('');

  this.usersService.getUsers(search.trim()).subscribe({
    next: users => {
      this.users.set(users);
      this.page.set(1);
      this.loading.set(false);
    },
    error: () => {
      this.serverError.set('Could not load users');
      this.loading.set(false);
    },
  });
}

deactivate(user: UserListItem) {
  this.confirm(
    'Deactivate account',
    `Are you sure you want to deactivate the "${user.fullName}" account?`,
    ok => {
      if (ok) this.doDeactivate(user);
    },
  );
}

private doDeactivate(user: UserListItem) {
  this.serverError.set('');

  this.usersService.deactivate(user.id).subscribe({
    next: updated => {

      this.users.update(list => list.map(u => (u.id === updated.id ? updated : u)));
      this.toast.success(`${updated.fullName} was deactivated`);
    },
    error: error => {
      this.toast.error(error.error?.detail ?? 'Could not deactivate user');
    },
  });
}

readonly roles = [
  { id: 1, name: 'Admin' },
  { id: 2, name: 'SafetyManager' },
  { id: 3, name: 'Driver' },
];

changeRole(user: UserListItem, select: HTMLSelectElement) {
  const roleId = Number(select.value);
  const oldValue = String(this.roles.find(r => r.name === user.roleName)?.id);

  this.confirm('Change role', `Change the role of ${user.fullName}?`, ok => {
    if (ok) {
      this.doChangeRole(user, roleId, select, oldValue);
    } else {
      select.value = oldValue;
    }
  });
}

private doChangeRole(user: UserListItem, roleId: number, select: HTMLSelectElement, oldValue: string) {
  this.serverError.set('');

  this.usersService.changeRole(user.id, roleId).subscribe({
    next: updated => {
      this.users.update(list => list.map(u => (u.id === updated.id ? updated : u)));
      this.toast.success(`${updated.fullName} is now ${updated.roleName}`);
    },
    error: error => {
      select.value = oldValue;
      this.toast.error(error.error?.detail ?? 'Could not change role');
    },
  });
}
}
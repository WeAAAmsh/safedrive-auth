import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./admin-dashboard/admin-dashboard').then(m => m.AdminDashboard)
  },
  {
    path: 'users/create',
    loadComponent: () => import('./create-user/create-user').then(m => m.CreateUser)
  },
  {
    path: 'users',
    loadComponent: () => import('./users/users').then(m => m.UserList)
  },
  {
    path: 'profile',
    loadComponent: () => import('../profile/profile').then(m => m.Profile)
  }
];

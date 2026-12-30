import { Routes } from '@angular/router';
import { NotFound } from './pages/not-found/not-found';
import { authGuard, roleGuard } from './Core/services/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./Layout/public-layout/public-layout').then(m => m.PublicLayout),
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/home/home').then(m => m.Home)
      }
    ]
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.Login)
  },
  {
    path: 'change-password',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/change-password/change-password').then(m => m.ChangePassword)
  },
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['Admin'] },
    loadComponent: () => import('./pages/admin/admin-layout/admin-layout').then(m => m.AdminLayout),
    loadChildren: () => import('./pages/admin/admin.routes').then(m => m.ADMIN_ROUTES)
  },

  {
    path: 'profile',
    canActivate: [authGuard],
    data: { standalone: true },
    loadComponent: () => import('./pages/profile/profile').then(m => m.Profile)
  },
  { path: '**', component: NotFound }
];
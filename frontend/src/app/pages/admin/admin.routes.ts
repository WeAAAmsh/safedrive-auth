import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
<<<<<<< HEAD
    loadComponent: () => import('./admin-dashboard/admin-dashboard').then((m) => m.AdminDashboard),
  },
  {
    path: 'live-monitoring',
    loadComponent: () => import('../live-monitoring/live-monitoring').then((m) => m.LiveMonitoring),
  },
  {
    path: 'reports',
    loadComponent: () => import('../reports/reports').then((m) => m.Reports),
  },
  {
    path: 'trips/:id',
    loadComponent: () => import('../trip-details/trip-details').then((m) => m.TripDetailsComponent),
  },
  {
    path: 'coaching-sessions/:id',
    loadComponent: () =>
      import('../coaching-session-details/coaching-session-details').then(
        (m) => m.CoachingSessionDetailsComponent,
      ),
  },
=======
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
>>>>>>> main
];

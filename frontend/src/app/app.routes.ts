import { Routes } from '@angular/router';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { Vehicles } from './pages/vehicles/vehicles';
import { Login } from './pages/login/login';
import { TripDetailsComponent } from './pages/trip-details/trip-details';
import { CoachingSessionDetailsComponent } from './pages/coaching-session-details/coaching-session-details';
import { LiveMonitoring } from './pages/live-monitoring/live-monitoring';

export const routes: Routes = [
  {
    path: '',
    component: AdminLayout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'vehicles', component: Vehicles },
      { path: 'trips/:id', component: TripDetailsComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'coaching-sessions/:id', component: CoachingSessionDetailsComponent },
      { path: 'live-monitoring', component: LiveMonitoring },
    ],
  },
  {
    path: 'login',
    component: Login,
  },
];

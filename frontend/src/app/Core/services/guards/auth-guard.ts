import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Authentication } from '../authentication';
import { ToastService } from '../toast-service';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(Authentication);
  const router = inject(Router);

  if (!auth.isLoggedIn()) {

    if (auth.currentSession()) {
      inject(ToastService).warning('Your session has expired. Please log in again.');
      auth.logout();
      return false;
    }
    return router.createUrlTree(['/login']);
  }

  if (auth.currentSession()?.mustChangePassword && state.url !== '/change-password') {
    return router.createUrlTree(['/change-password']);
  }

  return true;
};

export const roleGuard: CanActivateFn = route => {
  const auth = inject(Authentication);
  const router = inject(Router);
  const allowed: string[] = route.data['roles'];

  return allowed.includes(String(auth.role())) ? true : router.createUrlTree(['/']);
};
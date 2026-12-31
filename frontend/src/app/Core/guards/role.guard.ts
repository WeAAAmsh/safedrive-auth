import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const allowedRoles = (route.data?.['roles'] as string[] | undefined) ?? [];
  const currentRole = (auth.user()?.role ?? '').toLowerCase();

  if (!auth.isAuthenticated()) {
    return router.createUrlTree(['/login']);
  }

  if (allowedRoles.length === 0) {
    return true;
  }

  const isAllowed = allowedRoles.some((r) => r.toLowerCase() === currentRole);
  if (isAllowed) {
    return true;
  }

  // توجيه آمن حسب الدور الحالي بدل تركه على شاشة بيضاء أو /admin
  return router.createUrlTree([currentRole === 'driver' ? '/my-home' : '/']);
};

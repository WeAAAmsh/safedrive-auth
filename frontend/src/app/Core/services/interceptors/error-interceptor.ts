import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { Authentication } from '../authentication';
import { ToastService } from '../toast-service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Authentication);
  const toast = inject(ToastService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 0) {
        toast.error('Cannot reach the server.');
      } else if (error.status === 401 && !req.url.endsWith('/Users/login')) {

        toast.warning('Your session has expired. Please log in again.');
        auth.logout();
      } else if (error.status === 403) {
        toast.error('You do not have permission to do this.');
      } else if (error.status >= 500) {
        toast.error('Something went wrong on the server. Please try again.');
      }
      return throwError(() => error);
    })
  );
};

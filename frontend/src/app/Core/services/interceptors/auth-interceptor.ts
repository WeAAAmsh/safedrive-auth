import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { Authentication } from '../authentication';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(Authentication).getToken();

  if (token && req.url.startsWith(environment.apiUrl + '/')) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  }

  return next(req);
};
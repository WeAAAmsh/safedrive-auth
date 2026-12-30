import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
<<<<<<< HEAD
import { authInterceptor } from './interceptors/auth.interceptor';

=======
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './Core/services/interceptors/auth-interceptor';
import { errorInterceptor } from './Core/services/interceptors/error-interceptor';
>>>>>>> main
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
<<<<<<< HEAD
    provideHttpClient(withInterceptors([authInterceptor])),
  ],
=======
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),

  ]
>>>>>>> main
};

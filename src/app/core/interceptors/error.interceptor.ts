import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, of, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { Route } from '../config/route.constants';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      /*     console.error('[HTTP Error]', error); */
      switch (error.status) {
        /*case 401:
          authService.logout();
          router.navigate(['/auth']);
          return of(); // ← Importante para evitar flujo roto */
        case 403:
          router.navigate([Route.LOG.ERROR], {
            queryParams: {
              code: 403,
              message: 'No tienes permisos para acceder a esta sección.',
            },
          }); 
          return of();
 
        case 500:
          router.navigate([Route.LOG.ERROR], {
            queryParams: {
              code: 500,
              message: 'Error interno del servidor.',
            },
          });
          return of();

        case 404:
          router.navigate([Route.LOG.ERROR, 404]);
          return of();
      }

      return throwError(() => error);
    })
  );
};

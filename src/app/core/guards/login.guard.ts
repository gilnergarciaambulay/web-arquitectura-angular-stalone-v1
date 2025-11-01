import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { map, tap } from 'rxjs';
import { Route } from '../config/route.constants';

export const loginGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.validateToken().pipe(
    tap((isValid) => {
      if (isValid) {
        router.navigate([Route.LOGIN.AUTH]); // Redirige si ya está logeado
      }
    }),
    map((isValid) => !isValid) // solo deja pasar si NO está logeado
  );
}; 

import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { catchError, map, of, tap } from 'rxjs';
import { Route } from '../config/route.constants';

export const authGuard: CanActivateFn =  () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  /*
  if (!authService.isLoggedIn()) {
    //router.navigate(['/auth']);
    authService.logout();
    return false;
  }
  return true;
  */  

  return authService.validateToken().pipe(
    tap((isValid) => {
      if (!isValid) {
        authService.destroyToken();
        router.navigate([Route.LOGIN.AUTH]);
        console.info('[authGuard] Usuario autenticado')
      }
    }),
    map((isValid) => isValid) // asegura retorno booleano
  );
};

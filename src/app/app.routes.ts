import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { loginGuard } from './core/guards/login.guard';
import { Route } from './core/config/route.constants';

export const routes: Routes = [
  {
    path: Route.BACKOFFICE.ADMIN_PATH,
   /*  canActivate: [authGuard], */
    loadChildren: () =>
      import('./features/backoffice/backoffice.routes').then(
        (m) => m.BACKOFFICE_ROUTES
      ),
  }, 

  {
    path: Route.STOREFRONT.CLIENT_PATH,
    loadChildren: () =>
      import('./features/storefront/storefront.routes').then(
        (m) => m.STOREFRONT_ROUTES
      ),
  },
  {
    path: Route.LOGIN.AUTH_PATH,
    /* canActivate: [loginGuard], */
    loadChildren:  () =>
      import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./shared/ui/error-page/error-page.component').then(
        (m) => m.ErrorPageComponent
      ),
  }
];

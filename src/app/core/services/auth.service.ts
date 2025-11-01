import { LoginResponseInterface } from './../interfaces/login-response.interface';
import { Injectable } from '@angular/core';
import { ApiConstants } from '../config/api.constants';
import {
  catchError,
  map,
  Observable,
  of,
  retry
} from 'rxjs';
import { LoginRequestInterface } from '../interfaces/login-request.interface';
import { ApiService } from './api.service';
import { AUTH_TOKEN_KEY, AUTH_USER } from '../config/auth.config';
import { Router } from '@angular/router';
import { StorageService } from './storage.service';
import { Route } from '../config/route.constants';
 
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private user: string | null = null;

  constructor(
    private api: ApiService,
    private router: Router,
    private storage: StorageService
  ) {}

  login(data: LoginRequestInterface): Observable<LoginResponseInterface> {
    return this.api.post<LoginResponseInterface>(
      ApiConstants.USUARIO.POST_LOGIN,
      data
    );
  }

  validateToken(): Observable<boolean> {
    const token = this.getToken();
    if (!token) return of(false);

    return this.api
      .get<{ confirmacion: boolean }>(ApiConstants.USUARIO.GET_VALIDAR_TOKEN)
      .pipe(
        retry(1), //Si tu API ocasionalmente falla por red
        map((res) => !!res?.confirmacion),
        catchError((error) => {
          console.warn('[AuthService] Token inválido o error', error);
          return of(false);
        })
      );
  }

  setToken(token: string): void {
    this.storage.set(AUTH_TOKEN_KEY, token);
  }

  getToken(): string | null {
    return this.storage.get(AUTH_TOKEN_KEY);
  }

  destroyToken(): void {
    this.storage.remove(AUTH_TOKEN_KEY);
    this.storage.remove(AUTH_USER);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    this.destroyToken();
    this.router.navigate([Route.LOGIN.AUTH]);
    /*     this.router.navigate(['/auth']).then(() => location.reload()); */
  }

  setUser(codigo: string): void {
    this.user = codigo;
    localStorage.setItem(AUTH_USER, codigo);
  }

  getUser(): string | null {
    if (!this.user) {
      this.user = localStorage.getItem(AUTH_USER);
    }
    return this.user;
  }
}

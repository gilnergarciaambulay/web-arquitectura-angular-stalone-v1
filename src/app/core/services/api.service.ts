import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { API_BASE_URL } from '../config/environment.config';
import { catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private http: HttpClient) {}

  private buildHeaders(extraHeaders?: Record<string, string>): HttpHeaders {
    let headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    if (extraHeaders) {
      Object.entries(extraHeaders).forEach(([key, value]) => {
        headers = headers.set(key, value);
      });
    }

    return headers;
  }
  
  private handleError(error: any): Observable<never> {
/*     if (error.status === 401) {
      // lógica para cerrar sesión global si quieres
    } */
    console.error('[API Error]', error);
    return throwError(() => error);
  }

  get<T>(endpoint: string, params?: Record<string, any>): Observable<T> {
    return this.http
      .get<T>(`${API_BASE_URL}${endpoint}`, {
        headers: this.buildHeaders(),
        params: new HttpParams({ fromObject: params || {} }),
      })
      .pipe(catchError(this.handleError));
  }

  post<T>(endpoint: string, body: unknown): Observable<T> {
    return this.http
      .post<T>(`${API_BASE_URL}${endpoint}`, body, {
        headers: this.buildHeaders(),
      })
      .pipe(catchError(this.handleError));
  }

  put<T>(endpoint: string, body: unknown): Observable<T> {
    return this.http
      .put<T>(`${API_BASE_URL}${endpoint}`, body, {
        headers: this.buildHeaders(),
      })
      .pipe(catchError(this.handleError));
  }

  delete<T>(endpoint: string): Observable<T> {
    return this.http
      .delete<T>(`${API_BASE_URL}${endpoint}`, {
        headers: this.buildHeaders(),
      })
      .pipe(catchError(this.handleError));
  }
}

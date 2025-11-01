import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-error-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './error-page.component.html',
  styleUrl: './error-page.component.css',
})
export class ErrorPageComponent {
  code: number = 0; 
  message: string = '';

  /*   constructor(private route: ActivatedRoute) {
    this.route.data.subscribe((data) => {
      this.code = data['code'] ?? 404;
      this.message = data['message'] ?? this.defaultMessage(this.code);
    });
  } */

  constructor(private route: ActivatedRoute) {
    this.route.queryParams.subscribe((params) => {
      this.code = +params['code'] || 404;
      this.message = params['message'] || this.defaultMessage(this.code);
    });
  }

  defaultMessage(code: number): string {
    switch (code) {
      case 401:
        return 'No autorizado. Inicia sesión.';
      case 403:
        return 'Acceso denegado.';
      case 404:
        return 'Página no encontrada.';
      case 500:
        return 'Error del servidor.';
      default:
        return 'Ocurrió un error inesperado.';
    }
  }
}

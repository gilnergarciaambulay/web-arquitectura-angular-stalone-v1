import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LoginRequestInterface } from '../../../core/interfaces/login-request.interface';
import { AuthService } from '../../../core/services/auth.service';
import { Route } from '../../../core/config/route.constants';

@Component({
  selector: 'app-login',
  standalone: true,

  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent implements OnInit {
  credentials: LoginRequestInterface = {
    usuario: '',
    contrasenia: '',
  };
 
  mensaje = '';
  cargando = false;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {}

  login(): void {
    this.router.navigate([Route.BACKOFFICE.ADMIN]);
    this.mensaje = '';
    const { usuario, contrasenia } = this.credentials;

    if (!usuario || !contrasenia) {
      this.mensaje = 'Debe ingresar usuario y contraseña';
      return;
    }

    this.cargando = true;

    this.authService.login(this.credentials).subscribe({
      next: (res) => {
        this.cargando = false;

        if (res.confirmacion) {
          this.authService.setToken(res.token);
          this.authService.setUser(res.resultado.usuario)
          this.router.navigate([Route.BACKOFFICE.ADMIN]);
        } else {
          this.mensaje = 'Credenciales inválidas';
        }
      },
      error: (err) => {
        this.cargando = false;
        if (err.status === 401) {
          this.mensaje = err.error?.message || 'Credenciales inválidas';
        } else {
          this.mensaje = 'Error al conectar con el servidor';
        }
      },
    });
  }

  validateToken(): void {
    this.mensaje = '';

    if (!this.authService.getToken()) {
      this.mensaje = 'No hay token disponible.';
      return;
    }

    this.authService.validateToken().subscribe({
      next: (valid) => {
        this.mensaje = valid
          ? 'Token válido. Usuario autenticado.'
          : 'Token inválido.';
      },
      error: () => {
        this.mensaje = 'Token inválido o expirado.';
      },
    });
  }

  destroyToken(): void {
    this.authService.logout();
    this.mensaje = 'Token eliminado.';
  }

  get token(): string | null {
    return this.authService.getToken();
  }

  prueba() {
    this.router.navigate([Route.LOG.ERROR, 404]);
  }
}

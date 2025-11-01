# 🧩 Angular 17 Web Application - System Architecture

Este documento describe la arquitectura del sistema representada en el archivo XML exportado desde **CodeViz (Draw.io)**.  
El sistema es una **aplicación web desarrollada en Angular 17**, organizada en módulos funcionales y un **Core Module** encargado de la comunicación con servicios externos, seguridad y autenticación.

---

## 🆕 Tecnologías principales

| Tecnología | Versión / Descripción |
|-------------|------------------------|
| **Angular** | 17 (Standalone Components, Signals, SSR-ready) |
| **TypeScript** | 5.x |
| **RxJS** | 7.x |
| **HTML / SCSS** | Estructura y estilos de componentes |
| **REST API** | Consumo mediante `HttpClient` |
| **Auth Guards / Interceptors** | Implementación de seguridad y control de rutas |

---

## 🏗️ Arquitectura General

```
User → Angular Web Application → Core Module → External API
```

La aplicación está compuesta por los siguientes módulos principales:

1. **Auth Module**  
2. **Backoffice Module**  
3. **Storefront Module**  
4. **Core Module**

---

## 🔐 Auth Module

Maneja la autenticación y registro de usuarios.

### Componentes:
- **Login Component** → Permite el inicio de sesión del usuario.  
  - Usa: `Auth Service`
- **Register Component** → Permite el registro de nuevos usuarios.  
  - Usa: `Auth Service`

### Relaciones:
- `User` **interacts with** `Login Component` y `Register Component`.
- `Login Component` y `Register Component` **usan** `Auth Service` (del Core Module).

---

## 🧮 Backoffice Module

Contiene las funcionalidades administrativas del sistema.

### Componentes:
- **Defectos Component** → Gestión de defectos o incidencias.
- **Medidas Component** → Administración de medidas o métricas.
- **Auditoria Component** → Seguimiento y control de auditorías.

### Relaciones:
- `User` **interacts with** todos los componentes del módulo.
- Cada componente **makes API calls via** `API Service` (Core Module).

---

## 🛍️ Storefront Module

Módulo orientado al usuario final o la parte pública del sistema.

### Componentes:
- **Reporte Component** → Muestra informes o resultados generados.

### Relaciones:
- `User` **interacts with** `Reporte Component`.
- `Reporte Component` **makes API calls via** `API Service` (Core Module).

---

## ⚙️ Core Module

Proporciona los servicios, interceptores y guardias de autenticación comunes a toda la aplicación.

### Elementos:
- **Auth Service** → Gestiona la autenticación del usuario.  
  - Se comunica con: `API Service`
- **API Service** → Realiza las llamadas HTTP hacia `External API`.
- **Auth Guard** → Restringe acceso a rutas según autenticación.
- **Login Guard** → Evita acceso a login si el usuario ya está autenticado.
- **Auth Interceptor** → Agrega el token de autenticación a las peticiones HTTP.
- **Error Interceptor** → Intercepta y maneja errores de las peticiones HTTP.

### Relaciones:
- `Auth Guard`, `Login Guard` **check authentication state with** `Auth Service`.
- `Auth Interceptor` **retrieves token from** `Auth Service` y **intercepts requests to** `API Service`.
- `Error Interceptor` **intercepts errors from** `API Service`.
- `API Service` **makes API calls to** `External API`.

---

## 🌐 External API

Servicio externo consumido por el `API Service`.  
Todas las operaciones de red del sistema (autenticación, gestión de datos, reportes, etc.) se canalizan a través de esta interfaz.

---

## 🧭 Flujo General de Interacción

1. El **usuario** interactúa con los **componentes** de los módulos Auth, Backoffice o Storefront.  
2. Los componentes se comunican con los **servicios del Core Module** (`Auth Service` o `API Service`).  
3. Los **interceptores y guardias** gestionan la autenticación y el flujo seguro de datos.  
4. Finalmente, las peticiones HTTP se envían al **External API** mediante el `API Service`.

---

## 🗂️ Estructura sugerida del proyecto (Angular 17)

```
src/
├── app/
│   ├── core/
│   │   ├── services/
│   │   │   ├── api.service.ts
│   │   │   ├── auth.service.ts
│   │   ├── guards/
│   │   │   ├── auth.guard.ts
│   │   │   ├── login.guard.ts
│   │   ├── interceptors/
│   │   │   ├── auth.interceptor.ts
│   │   │   ├── error.interceptor.ts
│   ├── auth/
│   │   ├── login/
│   │   │   ├── login.component.ts
│   │   ├── register/
│   │   │   ├── register.component.ts
│   ├── backoffice/
│   │   ├── defectos/
│   │   │   ├── defectos.component.ts
│   │   ├── medidas/
│   │   │   ├── medidas.component.ts
│   │   ├── auditoria/
│   │   │   ├── auditoria.component.ts
│   ├── storefront/
│   │   ├── reporte/
│   │   │   ├── reporte.component.ts
│   ├── app.routes.ts
│   ├── main.ts
```

> ⚙️ En Angular 17 se recomienda el uso de **standalone components** y configuración de rutas mediante `app.routes.ts` en lugar de `AppRoutingModule`.

---

## 📘 Resumen

| Módulo         | Elementos principales | Se comunica con |
|----------------|----------------------|-----------------|
| **Auth**       | Login, Register      | Auth Service (Core) |
| **Backoffice** | Defectos, Medidas, Auditoria | API Service (Core) |
| **Storefront** | Reporte              | API Service (Core) |
| **Core**       | Auth/Api Services, Guards, Interceptors | External API |

---

## 🧩 Diagrama visual (Mermaid)

```mermaid
graph TD

User([👤 User]) -->|Interacts| LoginComponent
User -->|Interacts| RegisterComponent
User -->|Interacts| DefectosComponent
User -->|Interacts| MedidasComponent
User -->|Interacts| AuditoriaComponent
User -->|Interacts| ReporteComponent

subgraph AuthModule [Auth Module]
  LoginComponent[Login Component]
  RegisterComponent[Register Component]
end

subgraph BackofficeModule [Backoffice Module]
  DefectosComponent[Defectos Component]
  MedidasComponent[Medidas Component]
  AuditoriaComponent[Auditoria Component]
end

subgraph StorefrontModule [Storefront Module]
  ReporteComponent[Reporte Component]
end

subgraph CoreModule [Core Module]
  AuthService[Auth Service]
  APIService[API Service]
  AuthGuard[Auth Guard]
  LoginGuard[Login Guard]
  AuthInterceptor[Auth Interceptor]
  ErrorInterceptor[Error Interceptor]
end

ExternalAPI[(🌐 External API)]

LoginComponent -->|uses| AuthService
RegisterComponent -->|uses| AuthService
DefectosComponent -->|calls| APIService
MedidasComponent -->|calls| APIService
AuditoriaComponent -->|calls| APIService
ReporteComponent -->|calls| APIService

AuthService -->|calls| APIService
APIService -->|connects to| ExternalAPI

AuthGuard -->|checks| AuthService
LoginGuard -->|checks| AuthService
AuthInterceptor -->|adds token| APIService
ErrorInterceptor -->|handles errors| APIService
```

---

## 📄 Fuente

Archivo original: `System Diagram` exportado desde **CodeViz.app**  
Versión: 14.6.5  
Modificado: `2025-11-01T09:27:59Z`

---

💡 **Nota:**  
Este README describe la arquitectura lógica del sistema en **Angular 17**, con buenas prácticas de modularidad, seguridad y separación de responsabilidades.  
No incluye configuraciones de entorno, scripts de compilación o despliegue.



# ERPWEBITP

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.2.20.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

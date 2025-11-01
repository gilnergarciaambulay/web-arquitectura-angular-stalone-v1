import { Routes } from "@angular/router";
import { BackofficeLayoutComponent } from "../../layout/backoffice-layout/backoffice-layout.component";
import { AuditoriaComponent } from "./Control de Calidad/Procesos/auditoria/auditoria.component";
import { MedidasComponent } from "./Control de Calidad/Mantenimientos/medidas/medidas.component";
import { DefectosComponent } from "./Control de Calidad/Mantenimientos/defectos/defectos.component";

export const BACKOFFICE_ROUTES: Routes = [
  {
    path: '', 
    component: BackofficeLayoutComponent,
    children: [
      { path: 'auditoria', component: AuditoriaComponent },
      { path: 'medidas', component: MedidasComponent },
      { path: 'defectos', component: DefectosComponent }
    ],
  },
]; 
import { Routes } from "@angular/router";
import { ReporteComponent } from "./reporte/reporte.component";

export const STOREFRONT_ROUTES: Routes = [
  {
    path: '', 
    component: ReporteComponent,
    children: [
      { path: 'client', component: ReporteComponent }
    ],
  },
];
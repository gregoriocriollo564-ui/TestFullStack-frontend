import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'personas',
    pathMatch: 'full',
  },
  {
    path: 'personas',
    loadComponent: () =>
      import('./persona/persona/persona.component').then(
        (m) => m.PersonaComponent
      ),
  }
];

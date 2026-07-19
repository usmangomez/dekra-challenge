import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./core/layout/main/main').then((c) => c.Main),
    children: [
      {
        path: 'users',
        loadChildren: () => import('users').then((r) => r.USERS_ROUTES),
      },
      {
        path: '**',
        redirectTo: 'users',
      },
    ],
  },
];

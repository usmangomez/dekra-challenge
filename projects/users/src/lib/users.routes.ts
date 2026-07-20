import { Routes } from '@angular/router';

export const USERS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./users').then((m) => m.Users),
    children: [
      {
        path: '',
        loadComponent: () => import('./modules/users-list/users-list').then((m) => m.UsersList),
      },
    ],
  },
];

import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    title: 'Dashboard | Task Dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'tasks',
    title: 'Tarefas | Task Dashboard',
    loadComponent: () => import('./pages/tasks/tasks').then((m) => m.Tasks),
  },
  { path: '**', redirectTo: 'dashboard' },
];

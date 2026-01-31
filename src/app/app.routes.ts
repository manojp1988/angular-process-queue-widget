import { Routes } from '@angular/router';
import { Task } from './task/task';

export const routes: Routes = [
  { path: '', component: Task },
  { path: 'history', loadComponent: () => import('./history/history').then((m) => m.History) },
];

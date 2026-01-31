import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/destinations',
    pathMatch: 'full'
  },

  // ================= AUTH =================
  {
    path: 'auth/login',
    loadComponent: () =>
      import('./features/auth/login/login.component')
        .then(m => m.LoginComponent)
  },
  {
    path: 'auth/register',
    loadComponent: () =>
      import('./features/auth/register/register.component')
        .then(m => m.RegisterComponent)
  },

  // ================= PUBLIC =================
  {
    path: 'destinations',
    loadComponent: () =>
      import('./features/destinations/destination-list/destination-list.component')
        .then(m => m.DestinationListComponent)
  },
  {
    path: 'destinations/:id',
    loadComponent: () =>
      import('./features/destinations/destination-detail/destination-detail.component')
        .then(m => m.DestinationDetailComponent)
  },

  // ================= ADMIN =================
  // ← /admin/destinations/new بيـ load الـ form (بيجي قبل :id عشان مش يـ match كـ id)
  {
    path: 'admin/destinations/new',
    loadComponent: () =>
      import('./features/destinations/destination-admin-form/destination-admin-form.component')
        .then(m => m.DestinationAdminFormComponent),
    canActivate: [authGuard, roleGuard],
    data: { roles: ['ROLE_ADMIN'] }
  },

  {
    path: '**',
    redirectTo: '/destinations'
  }
];
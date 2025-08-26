// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { AccountListComponent } from './components/account-list/account-list.component';
import { AccountFormComponent } from './components/account-form/account-form.component';
export const routes: Routes = [
  { path: '', redirectTo: '/accounts', pathMatch: 'full' }, // Default route
  { path: 'accounts', component: AccountListComponent },
  { path: 'add-account', component: AccountFormComponent }, // Route for adding
  { path: 'edit-account/:id', component: AccountFormComponent }, // Route for editing
];
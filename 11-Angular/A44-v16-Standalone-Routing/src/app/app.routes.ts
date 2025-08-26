import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component'; // Assuming you have a Home component
import { NotFoundComponent } from './not-found/not-found.component'; // Assuming you have a NotFound component

export const routes: Routes = [
  { path: '', component: HomeComponent, pathMatch: 'full' },
  {
    path: 'products',
    // Lazy load the feature's routes using loadComponent (for standalone components)
    loadChildren: () => import('./products/products.routes').then(m => m.PRODUCTS_ROUTES)
  },
  { path: '**', component: NotFoundComponent },
];
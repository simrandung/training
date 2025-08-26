import { Routes } from '@angular/router';
import { Products1Component } from './products1.component';
import { ProductDetailComponent } from '../product-detail/product-detail.component';

export const PRODUCTS_ROUTES: Routes = [
  {
    path: '', //Base path for this feature (e.g., /products)
    component: Products1Component,
  },
  {
    path: ':productId', // Dynamic parameter for product ID
    component: ProductDetailComponent,
  },
];
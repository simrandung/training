import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductListComponent } from './product-list/product-list.component';
import { AddProductsComponent } from './add-products/add-products.component';

const routes: Routes = [
  { path: 'app-product-list', component: ProductListComponent },
  { path: 'add',component:AddProductsComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

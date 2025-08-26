import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {
  products: Product[] = [
    {productname:"Laptop",productno:100},
    {productname:"Mobile",productno:101},

  ]

}
class Product{
  productname : string = "";
  productno : number = 0;
}

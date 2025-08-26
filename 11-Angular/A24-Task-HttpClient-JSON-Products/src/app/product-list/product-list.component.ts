import { Component,OnInit } from '@angular/core';
import { Product, ProductsService } from '../products.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  service: ProductsService;
  products: Product[]=[];
  constructor(service: ProductsService) {
    this.service = service;
}

ngOnInit(): void {
  this.service.fetchProducts();
  this.products = this.service.getProducts();
}
 delete(id:number){
    this.service.delete(id);
  this.products = this.service.getProducts();
  }
}

import { Component, OnInit } from '@angular/core';
import { Product, ProductsService } from '../products.service';

@Component({
  selector: 'app-add-products',
  templateUrl: './add-products.component.html',
  styleUrls: ['./add-products.component.css']
})
export class AddProductsComponent implements OnInit{
 createdProduct: Product | undefined;
  service:ProductsService;
  createdFlag:boolean =false;
  constructor(service:ProductsService){
    this.service = service;
  }
  ngOnInit(): void {
    
  }
  add(data:any){
    this.createdProduct = new Product(data.id,data.name,data.price);
    this.service.add(this.createdProduct);
  this.createdFlag = true; 
  }

}

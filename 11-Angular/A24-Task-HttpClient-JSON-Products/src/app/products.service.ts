import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  http: HttpClient;
  products: Product[]=[];

  constructor(http:HttpClient) {
    this.http=http;
   }
   fetched:boolean = false;

   fetchProducts(){
    this.http.get('./assets/products.json').subscribe(data=>{
      if(!this.fetched){
        this.myconvert(data);
        this.fetched=true;
      }
    })
   }

   myconvert(data:any){
    for(let o of data){
      let p = new Product(o.id,o.name,o.price);
      this.products.push(p);
    }
   }

   getProducts():Product[]{
    return this.products;
   }
   delete(pid: number) {
    let foundIndex: number = -1;
    for (let i = 0; i < this.products.length; i++) {
      let p = this.products[i];
      if (p.id == pid) {
        foundIndex = i;
        break;
      }
    }
    this.products.splice(foundIndex, 1);
  }
  add(p: Product) {
    this.products.push(p);
  }
}

export class Product{
  id:number;
  name:string;
  price:number;
  constructor(id:number,name:string,price:number){
    this.id = id;
    this.name = name;
    this.price = price;
  }
}

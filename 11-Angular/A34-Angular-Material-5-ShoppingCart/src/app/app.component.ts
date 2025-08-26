import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A34-Angular-Material-5-ShoppingCart';
  products = [
    {id:1,name: 'Laptop', price :50000},
    {id:2,name: 'SmartPhone', price:90000},
    {id:3,name:'Tv',price:80000}
  ];
  cart: any[]=[];
  constructor(private snackbar: MatSnackBar){
  }
  addToCart(product:any){
    this.cart.push(product);
    this.snackbar.open(`${product.name} added to cart`, 'Close',{duration:2000});
  }
  removeFromCart(product:any){
    const index = this.cart.indexOf(product);
    if(index > -1){
      this.cart.splice(index,1);
      this.snackbar.open(`${product.name} removed from cart`, 'Close',{duration:2000})
    }
  }
}

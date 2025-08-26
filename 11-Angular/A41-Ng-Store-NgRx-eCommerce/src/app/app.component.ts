// src/app/app.component.ts
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Product } from './models/product.model';
import { addToCart, removeFromCart } from './state/cart.actions';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  cart$: Observable<Product[]>;

  products: Product[] = [
    { id: 1, name: 'Laptop', price: 75000 },
    { id: 2, name: 'Phone', price: 30000 },
    { id: 3, name: 'Headphones', price: 5000 }
  ];

  constructor(private store: Store<{ cart: Product[] }>) {
    this.cart$ = store.select('cart');
  }

  add(product: Product) {
    this.store.dispatch(addToCart({ product }));
  }

  remove(productId: number) {
    this.store.dispatch(removeFromCart({ productId }));
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // <--- THIS IS CRUCIAL for *ngFor
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products1',
  standalone: true,
  imports: [
    CommonModule, // <--- ENSURE CommonModule IS HERE
    RouterLink
  ],
  template: `
    <h2>Products List</h2>
    <p>Welcome to the products section!</p>
    <ul>
      <li *ngFor="let product of products">
        <a [routerLink]="['/products', product.id]">
          {{ product.name }} - {{ product.price }}
        </a>
      </li>
    </ul>
    <button (click)="addProduct()">Add Product</button>
  `,
  styles: [`
    h2 { color: #007bff; }
    ul { list-style: none; padding: 0; }
    li { margin-bottom: 5px; }
    a { text-decoration: none; color: inherit; cursor: pointer; }
    a:hover { text-decoration: underline; }
  `]
})
export class Products1Component {
  products = [
    { id: 1, name: 'Laptop', price: 1200 },
    { id: 2, name: 'Mouse', price: 25 },
    { id: 3, name: 'Keyboard', price: 75 },
  ];

  addProduct() {
    const newId = this.products.length + 1;
    this.products.push({ id: newId, name: `New Product ${newId}`, price: Math.floor(Math.random() * 100) + 50 });
  }
}
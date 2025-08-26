import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router'; // For accessing route params

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>Product Details: {{ productId }}</h3>
    <p *ngIf="product">Name: {{ product.name }}</p>
    <p *ngIf="product">Price: {{ product.price }}</p>
    <p *ngIf="!product">Product not found.</p>
    <button routerLink="/products">Back to Products</button>
  `,
  styles: [`
    h3 { color: green; }
    button { margin-top: 10px; }
  `]
})
export class ProductDetailComponent implements OnInit {
  // Using @Input for route parameters (Angular 16+ feature)
  @Input() productId!: string; 
  
  product: { id: number, name: string, price: number } | undefined;

  // Dummy product data
  private allProducts = [
    { id: 1, name: 'Laptop', price: 1200 },
    { id: 2, name: 'Mouse', price: 25 },
    { id: 3, name: 'Keyboard', price: 75 },
    { id: 4, name: 'Monitor', price: 300 },
  ];

  ngOnInit() {
    // In a real application, you'd fetch product details from a service
    this.product = this.allProducts.find(p => p.id === +this.productId); 
  }
}
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // Import RouterLink for navigation

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink], // RouterLink must be imported in standalone components using it
  template: `
    <h1>Welcome to the Standalone App!</h1>
    <nav>
      <a routerLink="/products">Go to Products</a>
    </nav>
  `,
  styles: [`
    nav a { margin-left: 10px; }
  `]
})
export class HomeComponent { }
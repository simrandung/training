import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router'; // Import RouterOutlet and RouterLink

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink], // Make sure RouterOutlet and RouterLink are imported
  template: `
    <header>
      <nav>
        <a routerLink="/">Home</a> | 
        <a routerLink="/products">Products</a>
      </nav>
    </header>
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    header { background-color: #f0f0f0; padding: 10px; }
    nav a { margin: 0 10px; text-decoration: none; color: #333; }
    main { padding: 20px; }
  `]
})
export class AppComponent {
  title = 'my-standalone-app';
}
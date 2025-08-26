// app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
    <nav class="p-4 bg-purple-700 text-white shadow-md">
      <ul class="flex space-x-4">
        <li><a routerLink="/" class="hover:underline">Home</a></li>
        <li><a routerLink="/users" class="hover:underline">User List (Service Demo)</a></li>
      </ul>
    </nav>
    <div class="container mx-auto p-6">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: []
})
export class AppComponent {
  title = 'angular-standalone-services';
}

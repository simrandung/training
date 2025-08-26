// app/home/home.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="p-6 bg-green-100 rounded-lg shadow-md">
      <h2 class="text-3xl font-bold text-green-800 mb-4">Welcome to Services App!</h2>
      <p class="text-lg text-green-700">Navigate to "User List" to see the \`UserService\` in action.</p>
    </div>
  `,
  styles: []
})
export class HomeComponent { }

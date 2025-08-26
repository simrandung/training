import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [],
  template: `
    <h2>404 - Page Not Found</h2>
    <p>The page you are looking for does not exist.</p>
  `,
  styles: [`
    h2 { color: red; }
  `]
})
export class NotFoundComponent { }

/*

// app.component.ts (Standalone Component)
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true, // Key for Angular 16 standalone
  templateUrl: 'app.component.html', 
  styles: [] // Styles are usually inline or in a separate file
})
export class AppComponent {
  title = 'My Angular 16 App';
  greet() { alert('Hello from Angular 16!'); }
}
*/



import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router'; // If you're using routing

// Step 3: Import MyFeatureComponent
import { MyFeatureComponent } from './my-feature/my-feature.component'; // Adjust path if different

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet, // If you're using routing
    MyFeatureComponent // <-- Step 4: Add MyFeatureComponent to imports
  ],
  template: `
    <h1>My Main Application</h1>
    <p>This is the root component's content.</p>

    <hr>

    <app-my-feature></app-my-feature>

    <hr>
    <h1>{{ title }}</h1>
    <button (click)="greet()">Say Hello</button>
    <router-outlet></router-outlet>
  `,
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'my-angular-app';
   greet() { alert('Hello from Angular 16!'); }
}


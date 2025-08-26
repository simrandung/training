// src/app/app.component.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // If you have routing
import { GreetingComponent } from './greeting/greeting.component'; // Import the standalone component

@Component({
  selector: 'app-root',
  standalone: true, // AppComponent itself is typically standalone in new Angular 16+ projects
  imports: [RouterOutlet, GreetingComponent], // Import the standalone GreetingComponent
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Standalone Application with Greeting Component';
}
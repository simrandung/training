// src/app/greeting/greeting.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import CommonModule for ngIf, ngFor, etc.

@Component({
  selector: 'app-greeting',
  templateUrl: './greeting.component.html',
  styleUrls: ['./greeting.component.css'],
  standalone: true, // This is the key: declaring it as standalone
  imports: [CommonModule] // Import other standalone components, directives, or NgModules
})
export class GreetingComponent {
  // if you add @Input use name is Guest not updated
  @Input() name: string = 'Guest';
  //name: string = 'Guest';
}
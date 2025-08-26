import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // For *ngIf

@Component({
  selector: 'app-my-feature',
  standalone: true,
  imports: [CommonModule], // CommonModule is needed for *ngIf
  templateUrl: './my-feature.component.html',
  styleUrls: ['./my-feature.component.css']
})
export class MyFeatureComponent {
  featureName = 'Data Display';
  isActive = true; // Initial state

  toggleActive() {
    this.isActive = !this.isActive; // Toggles the boolean value
    console.log('isActive is now:', this.isActive);
  }
}
// src/app/app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

// Angular Material Imports for Toolbar
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule } from '@angular/material/snack-bar'; // Important for snackbars to work globally

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule // Include MatSnackBarModule
  ],
  template: `
    <mat-toolbar color="primary">
      <span>{{ title }}</span>
      <span class="spacer"></span>
      <button mat-button routerLink="/accounts">
        <mat-icon>home</mat-icon> Accounts List
      </button>
      <button mat-button routerLink="/add-account">
        <mat-icon>add_circle</mat-icon> Add Account
      </button>
    </mat-toolbar>

    <div class="container">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    @import '@angular/material/prebuilt-themes/indigo-pink.css';
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap');

    html, body { height: 100%; }
    body {
      margin: 0;
      font-family: 'Inter', sans-serif;
      background-color: #e0e0e0; /* Light gray background */
      color: #333;
    }

    .container {
      padding: 20px;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      min-height: calc(100vh - 64px); /* Adjust height to fill viewport */
    }

    .spacer {
      flex: 1 1 auto;
    }
  `]
})
export class AppComponent {
  title = 'Banking Management App';
}
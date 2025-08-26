// src/app/components/confirmation-dialog/confirmation-dialog.component.ts
import { Component, Inject } from '@angular/core';
// CORRECTED: Import MatDialogModule instead of individual components
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button'; // Keep MatButtonModule if buttons are used directly

@Component({
  selector: 'app-confirmation-dialog',
  standalone: true,
  imports: [
    MatDialogModule, // <--- Corrected: Import the module here
    MatButtonModule  // Still needed if mat-button is used directly, MatDialogModule re-exports it
  ],
  template: `
    <h2 mat-dialog-title>Confirm Action</h2>
    <mat-dialog-content>
      <p>{{ data.message }}</p>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close color="warn">Cancel</button>
      <button mat-raised-button color="primary" [mat-dialog-close]="true" cdkFocusInitial>Confirm</button>
    </mat-dialog-actions>
  `,
  styles: [`
    mat-dialog-title {
      font-weight: bold;
      color: #673ab7; /* Indigo */
    }
    mat-dialog-content {
      padding: 20px 24px;
    }
    mat-dialog-actions {
      padding: 0 24px 20px 24px;
    }
  `]
})
export class ConfirmationDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmationDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { message: string }
  ) {}
}
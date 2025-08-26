// src/app/components/account-form/account-form.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AccountService } from '../../services/account.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BankAccount } from '../../models/account.model';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-account-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    MatSelectModule
  ],
  template: `
    <mat-card class="account-form-card">
      <mat-card-header>
        <mat-card-title>{{ isEditMode ? 'Edit Bank Account' : 'Add New Bank Account' }}</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <form [formGroup]="accountForm" (ngSubmit)="onSubmit()">
          <mat-form-field appearance="fill" class="full-width">
            <mat-label>Account Holder Name</mat-label>
            <input matInput formControlName="accountHolderName" required>
            <mat-error *ngIf="accountForm.get('accountHolderName')?.hasError('required') && accountForm.get('accountHolderName')?.touched">
              Account Holder Name is required.
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="fill" class="full-width">
            <mat-label>Account Number</mat-label>
            <input matInput formControlName="accountNumber" required>
            <mat-error *ngIf="accountForm.get('accountNumber')?.hasError('required') && accountForm.get('accountNumber')?.touched">
              Account Number is required.
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="fill" class="full-width">
            <mat-label>Balance</mat-label>
            <input matInput formControlName="balance" type="number" required>
            <mat-error *ngIf="accountForm.get('balance')?.hasError('required') && accountForm.get('balance')?.touched">
              Balance is required.
            </mat-error>
            <mat-error *ngIf="accountForm.get('balance')?.hasError('min') && accountForm.get('balance')?.touched">
              Balance must be positive.
            </mat-error>
          </mat-form-field>

          <mat-form-field appearance="fill" class="full-width">
            <mat-label>Account Type</mat-label>
            <mat-select formControlName="accountType" required>
              <mat-option value="Savings">Savings</mat-option>
              <mat-option value="Checking">Checking</mat-option>
              <mat-option value="Credit">Credit</mat-option>
            </mat-select>
            <mat-error *ngIf="accountForm.get('accountType')?.hasError('required') && accountForm.get('accountType')?.touched">
              Account Type is required.
            </mat-error>
          </mat-form-field>

          <div class="form-actions">
            <button mat-raised-button color="primary" type="submit" [disabled]="accountForm.invalid">
              <mat-icon>{{ isEditMode ? 'save' : 'add' }}</mat-icon> {{ isEditMode ? 'Save Changes' : 'Add Account' }}
            </button>
            <button mat-button routerLink="/accounts" type="button">
              <mat-icon>cancel</mat-icon> Cancel
            </button>
          </div>
        </form>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .account-form-card {
      max-width: 500px;
      margin: 20px auto;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    .full-width {
      width: 100%;
    }
    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 20px;
    }
    .form-actions button {
      padding: 8px 16px;
      border-radius: 8px;
    }
  `]
})
export class AccountFormComponent implements OnInit {
  accountForm: FormGroup;
  isEditMode: boolean = false;
  accountId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private accountService: AccountService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.accountForm = this.fb.group({
      accountHolderName: ['', Validators.required],
      accountNumber: ['', Validators.required],
      balance: [0, [Validators.required, Validators.min(0)]],
      accountType: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe(params => {
      const id = params.get('id');
      console.log('AccountForm: Raw ID from route:', id); // Debug 1

      if (id) {
        this.isEditMode = true;
        this.accountId = +id; // Convert string to number

        console.log('AccountForm: Parsed accountId (number):', this.accountId, 'Type:', typeof this.accountId); // Debug 2

        if (isNaN(this.accountId)) {
          console.error('AccountForm: Invalid ID parsed, it is NaN. Redirecting to /accounts.');
          this.snackBar.open('Invalid account ID provided.', 'Close', { duration: 3000 });
          this.router.navigate(['/accounts']);
          return; // Stop execution if ID is invalid
        }
        this.loadAccount(this.accountId);
      } else {
        this.isEditMode = false;
        this.accountId = null;
        console.log('AccountForm: No ID in route, operating in Add mode.'); // Debug 3
      }
    });
  }

  loadAccount(id: number): void {
    console.log('AccountForm: Attempting to load account with ID:', id); // Debug 4
    this.accountService.getAccountById(id).subscribe({
      next: (account: BankAccount) => {
        console.log('AccountForm: Account loaded successfully:', account); // Debug 5
        this.accountForm.patchValue(account);
      },
      error: (error) => {
        console.error('AccountForm: Error loading account:', error); // This is the error you're seeing
        this.snackBar.open('Failed to load account for editing.', 'Close', { duration: 3000 });
        this.router.navigate(['/accounts']);
      }
    });
  }

  onSubmit(): void {
    if (this.accountForm.valid) {
      const accountToSave: BankAccount = { ...this.accountForm.value };

      if (this.isEditMode && this.accountId !== null) {
        accountToSave.id = this.accountId;
        console.log('AccountForm: Submitting for UPDATE:', accountToSave); // Debug 6
        this.accountService.updateAccount(accountToSave).subscribe({
          next: (response: BankAccount) => {
            console.log('AccountForm: Account updated successfully:', response);
            this.snackBar.open('Account updated successfully!', 'Close', { duration: 3000 });
            this.router.navigate(['/accounts']);
          },
          error: (error) => {
            console.error('AccountForm: Error updating account:', error);
            this.snackBar.open('Failed to update account.', 'Close', { duration: 3000 });
          }
        });
      } else {
        console.log('AccountForm: Submitting for ADD:', accountToSave); // Debug 7
        this.accountService.addAccount(accountToSave).subscribe({
          next: (response: BankAccount) => {
            console.log('AccountForm: Account added successfully:', response);
            this.snackBar.open('Account added successfully!', 'Close', { duration: 3000 });
            this.router.navigate(['/accounts']);
          },
          error: (error) => {
            console.error('AccountForm: Error adding account:', error);
            this.snackBar.open('Failed to add account.', 'Close', { duration: 3000 });
          }
        });
      }
    } else {
      this.accountForm.markAllAsTouched();
      this.snackBar.open('Please correct the form errors.', 'Close', { duration: 3000 });
      console.warn('AccountForm: Form is invalid on submission.');
    }
  }
}
// src/app/components/account-list/account-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common'; // Include CurrencyPipe
import { BankAccount } from '../../models/account.model';
import { AccountService } from '../../services/account.service';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component'; // Import dialog

@Component({
  selector: 'app-account-list',
  standalone: true,
  imports: [
    CommonModule,
    CurrencyPipe, // For formatting currency
    MatCardModule,
    MatListModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    MatSnackBarModule,
    MatDialogModule
  ],
  template: `
    <mat-card class="account-card">
      <mat-card-header>
        <mat-card-title>Bank Accounts</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <mat-list>
          <mat-list-item *ngFor="let account of accounts">
            <mat-icon matListItemIcon>account_balance</mat-icon>
            <div matListItemTitle>
              {{ account.accountHolderName }} ({{ account.accountType }})
            </div>
            <div matListItemLine>
              Account: {{ account.accountNumber }} | Balance: {{ account.balance | currency:'USD' }}
            </div>
            <div matListItemMeta>
              <button mat-icon-button color="accent" [routerLink]="['/edit-account', account.id]">
                <mat-icon>edit</mat-icon>
              </button>
              <button mat-icon-button color="warn" (click)="confirmDelete(account)">
                <mat-icon>delete</mat-icon>
              </button>
            </div>
            <mat-divider></mat-divider>
          </mat-list-item>
          <p *ngIf="accounts.length === 0" style="text-align: center; color: #555;">
            No accounts found. Add a new account!
          </p>
        </mat-list>
      </mat-card-content>
      <mat-card-actions class="account-actions">
        <button mat-raised-button color="primary" routerLink="/add-account">
          <mat-icon>add</mat-icon> Add New Account
        </button>
      </mat-card-actions>
    </mat-card>
  `,
  styles: [`
    .account-card {
      max-width: 800px;
      margin: 20px auto;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
    mat-list-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 0;
      width: 100%;
    }
    mat-list-item mat-icon[matListItemIcon] {
      margin-right: 15px;
      color: #673ab7;
    }
    mat-list-item div[matListItemTitle], mat-list-item div[matListItemLine] {
      flex-grow: 1;
      overflow: hidden; /* Prevent text overflow */
      text-overflow: ellipsis; /* Add ellipsis for overflow */
      white-space: nowrap; /* Keep text on one line */
    }
    mat-list-item div[matListItemMeta] {
      display: flex;
      gap: 5px;
      margin-left: 15px;
    }
    mat-divider {
      border-top-color: rgba(0, 0, 0, 0.1);
    }
    .account-actions {
      display: flex;
      justify-content: flex-end;
      padding-top: 15px;
    }
  `]
})
export class AccountListComponent implements OnInit {
  accounts: BankAccount[] = [];

  constructor(
    private accountService: AccountService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.getAccounts();
  }

  getAccounts(): void {
    this.accountService.getAccounts().subscribe({
      next: (data: BankAccount[]) => {
        this.accounts = data;
      },
      error: (error) => {
        console.error('Error fetching accounts:', error);
        this.snackBar.open('Failed to load bank accounts.', 'Close', { duration: 3000 });
      }
    });
  }

  confirmDelete(account: BankAccount): void {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '300px',
      data: { message: `Are you sure you want to delete account ${account.accountNumber} (${account.accountHolderName})?` }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && account.id !== undefined) {
        this.deleteAccount(account.id);
      }
    });
  }

  deleteAccount(id: number): void {
    this.accountService.deleteAccount(id).subscribe({
      next: () => {
        this.snackBar.open('Account deleted successfully!', 'Close', { duration: 3000 });
        this.getAccounts(); // Refresh the list
      },
      error: (error) => {
        console.error('Error deleting account:', error);
        this.snackBar.open('Failed to delete account.', 'Close', { duration: 3000 });
      }
    });
  }
}
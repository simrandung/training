import { Component, OnInit } from '@angular/core';
import { BankAccountService } from './bank-account.service';
import { BankAccount } from './bank-account.model';

@Component({
  selector: 'app-bank',
  templateUrl: './bank.component.html'
})
export class BankComponent implements OnInit {
  accounts: BankAccount[] = [];
  currentAccount: BankAccount = {
    holderName: '',
    accountNumber: '',
    balance: 0,
    branch: ''
  };
  isEdit = false;

  constructor(private bankService: BankAccountService) {}

  ngOnInit(): void {
    this.loadAccounts();
  }

  loadAccounts() {
    this.bankService.getAll().subscribe(data => this.accounts = data);
  }

  saveAccount() {
    if (this.isEdit) {
      this.bankService.update(this.currentAccount).subscribe(() => {
        this.loadAccounts();
        this.resetForm();
      });
    } else {
      this.bankService.add(this.currentAccount).subscribe(() => {
        this.loadAccounts();
        this.resetForm();
      });
    }
  }

  editAccount(account: BankAccount) {
    this.currentAccount = { ...account };
    this.isEdit = true;
  }

  deleteAccount(id: number) {
    this.bankService.delete(id).subscribe(() => this.loadAccounts());
  }

  resetForm() {
    this.currentAccount = {
      holderName: '',
      accountNumber: '',
      balance: 0,
      branch: ''
    };
    this.isEdit = false;
  }
}
